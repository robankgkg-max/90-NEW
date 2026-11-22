import express from "express";
import type { Request, Response, NextFunction } from "express";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type StoryId = "story-1" | "story-2";

interface StoryComment {
  id: string;
  storyId: StoryId;
  author: string;
  body: string;
  createdAt: string;
  likes: number;
}

type CommentStore = Record<StoryId, StoryComment[]>;

const ALLOWED_STORIES = new Set<string>(["story-1", "story-2"]);
const DATA_DIR = path.resolve(__dirname, "data");
const STORE_PATH = path.resolve(DATA_DIR, "comments.json");

function assertConfinedPath(targetPath: string, baseDir: string): string {
  const resolved = path.resolve(targetPath);
  if (!resolved.startsWith(baseDir + path.sep)) {
    throw new Error("Storage path escaped allowed data directory");
  }
  return resolved;
}

function buildSeedStore(): CommentStore {
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;

  return {
    "story-1": [
      {
        id: "seed-s1-1",
        storyId: "story-1",
        author: "Aisha Rahman",
        body: "Every single frame feels like a page from a timeless print magazine. The Dubai Downtown evening light on Shimnaz and Adhil is unforgettable.",
        createdAt: new Date(now - 14 * day).toISOString(),
        likes: 4,
      },
      {
        id: "seed-s1-2",
        storyId: "story-1",
        author: "Farhan & Nida",
        body: "Still not over how effortless and emotional this entire weekend was. You captured the exact warmth we felt in the room.",
        createdAt: new Date(now - 38 * day).toISOString(),
        likes: 2,
      },
      {
        id: "seed-s1-3",
        storyId: "story-1",
        author: "Meera Nair",
        body: "The quiet monochrome portraits and the couture details are pure poetry. Wishing Shimnaz and Adhil a lifetime of joy!",
        createdAt: new Date(now - 72 * day).toISOString(),
        likes: 3,
      },
      {
        id: "seed-s1-4",
        storyId: "story-1",
        author: "Rohan Verma",
        body: "Lovely storytelling from start to finish.",
        createdAt: new Date(now - 115 * day).toISOString(),
        likes: 1,
      },
    ],
    "story-2": [
      {
        id: "seed-s2-1",
        storyId: "story-2",
        author: "Sana Khalid",
        body: "I love the pacing of this gallery — the diptychs and the framed bridal portrait feel so intimate and cinematic.",
        createdAt: new Date(now - 9 * day).toISOString(),
        likes: 3,
      },
      {
        id: "seed-s2-2",
        storyId: "story-2",
        author: "Zaid & Hiba",
        body: "Being there in Dubai Downtown was magical, and scrolling through these frames brought every single moment right back.",
        createdAt: new Date(now - 29 * day).toISOString(),
        likes: 2,
      },
      {
        id: "seed-s2-3",
        storyId: "story-2",
        author: "Ananya Menon",
        body: "Stunning work as always by 90's Frame. Shimnaz looked breathtaking!",
        createdAt: new Date(now - 64 * day).toISOString(),
        likes: 1,
      },
    ],
  };
}

let cachedStore: CommentStore | null = null;
let writeQueue: Promise<void> = Promise.resolve();

async function loadStore(): Promise<CommentStore> {
  if (cachedStore) return cachedStore;

  const safePath = assertConfinedPath(STORE_PATH, DATA_DIR);
  try {
    const raw = await fs.readFile(safePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<CommentStore>;
    const seed = buildSeedStore();
    cachedStore = {
      "story-1": Array.isArray(parsed["story-1"]) ? parsed["story-1"] : seed["story-1"],
      "story-2": Array.isArray(parsed["story-2"]) ? parsed["story-2"] : seed["story-2"],
    };
    return cachedStore;
  } catch {
    cachedStore = buildSeedStore();
    await persistStore(cachedStore);
    return cachedStore;
  }
}

function persistStore(store: CommentStore): Promise<void> {
  const safePath = assertConfinedPath(STORE_PATH, DATA_DIR);
  const tmpPath = assertConfinedPath(
    path.resolve(DATA_DIR, `comments.${crypto.randomBytes(6).toString("hex")}.tmp`),
    DATA_DIR
  );

  writeQueue = writeQueue
    .then(async () => {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(tmpPath, JSON.stringify(store, null, 2), "utf8");
      await fs.rename(tmpPath, safePath);
    })
    .catch((err) => {
      console.error("Failed to persist comments store:", err);
    });

  return writeQueue;
}

// Lightweight per-IP rate limiter for write endpoints (25 writes / 60s)
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_WRITES = 25;

function writeRateLimiter(req: Request, res: Response, next: NextFunction): void {
  const ip =
    (typeof req.headers["x-forwarded-for"] === "string"
      ? req.headers["x-forwarded-for"].split(",")[0].trim()
      : req.socket.remoteAddress) || "unknown";
  const now = Date.now();
  const bucket = rateBuckets.get(ip);

  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    next();
    return;
  }

  if (bucket.count >= RATE_MAX_WRITES) {
    res.status(429).json({ error: "Too many requests. Please wait a moment and try again." });
    return;
  }

  bucket.count += 1;
  next();
}

function parseStoryId(raw: unknown): StoryId | null {
  if (typeof raw !== "string" || !ALLOWED_STORIES.has(raw)) {
    return null;
  }
  return raw as StoryId;
}

async function createServer(): Promise<void> {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === "production";

  app.disable("x-powered-by");
  app.use(express.json({ limit: "16kb" }));

  // Preload comments store at startup
  await loadStore();

  // GET /api/comments/:storyId
  app.get("/api/comments/:storyId", async (req: Request, res: Response) => {
    const storyId = parseStoryId(req.params.storyId);
    if (!storyId) {
      res.status(400).json({ error: "Invalid story identifier." });
      return;
    }

    try {
      const store = await loadStore();
      res.json({ comments: store[storyId] });
    } catch {
      res.status(500).json({ error: "Could not load comments." });
    }
  });

  // POST /api/comments/:storyId
  app.post("/api/comments/:storyId", writeRateLimiter, async (req: Request, res: Response) => {
    const storyId = parseStoryId(req.params.storyId);
    if (!storyId) {
      res.status(400).json({ error: "Invalid story identifier." });
      return;
    }

    const payload = req.body as Record<string, unknown> | undefined;
    if (!payload || typeof payload !== "object") {
      res.status(400).json({ error: "Invalid request payload." });
      return;
    }

    const rawAuthor = payload.author;
    const rawBody = payload.body;

    if (typeof rawAuthor !== "string" || typeof rawBody !== "string") {
      res.status(400).json({ error: "Name and comment must be text." });
      return;
    }

    const author = rawAuthor.replace(/\s+/g, " ").trim();
    const body = rawBody.replace(/\r\n/g, "\n").trim();

    if (author.length < 1 || author.length > 60) {
      res.status(400).json({ error: "Please enter a name between 1 and 60 characters." });
      return;
    }

    if (body.length < 1 || body.length > 1000) {
      res.status(400).json({ error: "Please enter a comment between 1 and 1000 characters." });
      return;
    }

    try {
      const store = await loadStore();
      const newComment: StoryComment = {
        id: crypto.randomUUID(),
        storyId,
        author,
        body,
        createdAt: new Date().toISOString(),
        likes: 0,
      };

      store[storyId] = [newComment, ...store[storyId]];
      await persistStore(store);

      res.status(201).json({ comment: newComment });
    } catch {
      res.status(500).json({ error: "Could not save comment." });
    }
  });

  // POST /api/comments/:storyId/:commentId/like
  app.post(
    "/api/comments/:storyId/:commentId/like",
    writeRateLimiter,
    async (req: Request, res: Response) => {
      const storyId = parseStoryId(req.params.storyId);
      const commentId = typeof req.params.commentId === "string" ? req.params.commentId.trim() : "";

      if (!storyId || commentId.length < 1 || commentId.length > 80) {
        res.status(400).json({ error: "Invalid comment reference." });
        return;
      }

      const payload = (req.body ?? {}) as Record<string, unknown>;
      const action = payload.action === "unlike" ? "unlike" : "like";

      try {
        const store = await loadStore();
        const target = store[storyId].find((c) => c.id === commentId);
        if (!target) {
          res.status(404).json({ error: "Comment not found." });
          return;
        }

        target.likes = action === "unlike" ? Math.max(0, target.likes - 1) : target.likes + 1;
        await persistStore(store);

        res.json({ comment: target });
      } catch {
        res.status(500).json({ error: "Could not update like." });
      }
    }
  );

  // Unknown API routes return clean JSON 404
  app.use("/api", (_req: Request, res: Response) => {
    res.status(404).json({ error: "API endpoint not found." });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
