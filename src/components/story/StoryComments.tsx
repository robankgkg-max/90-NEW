import React, { useState, useEffect, useMemo, useRef } from "react";
import { Heart } from "lucide-react";

export type StoryThreadId = "story-1" | "story-2";

interface StoryComment {
  id: string;
  storyId: StoryThreadId;
  author: string;
  body: string;
  createdAt: string;
  likes: number;
}

type SortOption = "newest" | "oldest" | "likes";

interface StoryCommentsProps {
  storyId: StoryThreadId;
}

function formatRelativeTime(isoDate: string): string {
  const timestamp = new Date(isoDate).getTime();
  if (Number.isNaN(timestamp)) return "Just now";

  const diffSeconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSeconds < 45) return "Just now";

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) {
    return diffMinutes === 1 ? "1 minute ago" : `${diffMinutes} minutes ago`;
  }

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) {
    return diffHours === 1 ? "1 hour ago" : `${diffHours} hours ago`;
  }

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) {
    return diffDays === 1 ? "1 day ago" : `${diffDays} days ago`;
  }

  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) {
    return diffMonths === 1 ? "1 month ago" : `${diffMonths} months ago`;
  }

  const diffYears = Math.floor(diffDays / 365);
  return diffYears === 1 ? "A year ago" : `${diffYears} years ago`;
}

function GuestAvatar() {
  return (
    <div
      aria-hidden="true"
      className="w-8 h-8 shrink-0 bg-[#FFFFFF] border border-[#111111]/12 flex items-center justify-center overflow-hidden mt-0.5"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-6 h-6 text-[#C7C2BA]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          d="M16 4.5C11.8 4.5 9.2 7.4 9.2 12.2C9.2 17.4 11.9 22.8 16 24.4C20.1 22.8 22.8 17.4 22.8 12.2C22.8 7.4 20.2 4.5 16 4.5Z"
          fill="#EAE6DF"
          stroke="#B9B3A9"
        />
        <path
          d="M7 29.5C8.6 25.8 12 24.4 16 24.4C20 24.4 23.4 25.8 25 29.5"
          stroke="#B9B3A9"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

const LIKED_STORAGE_PREFIX = "90sframe_liked_comments_";
const COMMENTS_STORAGE_PREFIX = "90sframe_local_comments_";

function buildSeedComments(storyId: StoryThreadId): StoryComment[] {
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;

  if (storyId === "story-2") {
    return [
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
    ];
  }

  return [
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
  ];
}

function readLocalComments(storyId: StoryThreadId): StoryComment[] {
  try {
    const raw = window.localStorage.getItem(`${COMMENTS_STORAGE_PREFIX}${storyId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (c): c is StoryComment =>
            Boolean(
              c &&
                typeof c.id === "string" &&
                typeof c.author === "string" &&
                typeof c.body === "string" &&
                typeof c.createdAt === "string" &&
                typeof c.likes === "number"
            )
        );
      }
    }
  } catch {
    // Ignore storage access errors
  }
  const seeded = buildSeedComments(storyId);
  saveLocalComments(storyId, seeded);
  return seeded;
}

function saveLocalComments(storyId: StoryThreadId, list: StoryComment[]): void {
  try {
    window.localStorage.setItem(`${COMMENTS_STORAGE_PREFIX}${storyId}`, JSON.stringify(list));
  } catch {
    // Ignore storage quota or sandbox restrictions
  }
}

function isJsonResponse(res: Response): boolean {
  const contentType = res.headers.get("content-type") || "";
  return contentType.toLowerCase().includes("application/json");
}

function createLocalCommentId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `local-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function readLikedIds(storyId: StoryThreadId): Set<string> {
  try {
    const raw = window.localStorage.getItem(`${LIKED_STORAGE_PREFIX}${storyId}`);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((v): v is string => typeof v === "string")) : new Set();
  } catch {
    return new Set();
  }
}

function saveLikedIds(storyId: StoryThreadId, ids: Set<string>): void {
  try {
    window.localStorage.setItem(`${LIKED_STORAGE_PREFIX}${storyId}`, JSON.stringify(Array.from(ids)));
  } catch {
    // Ignore storage quota or sandbox restrictions
  }
}

export function StoryComments({ storyId }: StoryCommentsProps) {
  const [comments, setComments] = useState<StoryComment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  const [isPreview, setIsPreview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [postedNotice, setPostedNotice] = useState(false);

  const [likedIds, setLikedIds] = useState<Set<string>>(() =>
    typeof window !== "undefined" ? readLikedIds(storyId) : new Set()
  );
  const [likingId, setLikingId] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const useLocalFallbackRef = useRef(false);

  const fetchComments = async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const res = await fetch(`/api/comments/${encodeURIComponent(storyId)}`, {
        headers: { Accept: "application/json" },
      });
      if (!res.ok || !isJsonResponse(res)) {
        useLocalFallbackRef.current = true;
        setComments(readLocalComments(storyId));
        return;
      }
      const data = (await res.json()) as { comments?: StoryComment[] };
      useLocalFallbackRef.current = false;
      setComments(Array.isArray(data.comments) ? data.comments : []);
    } catch {
      useLocalFallbackRef.current = true;
      setComments(readLocalComments(storyId));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    useLocalFallbackRef.current = false;
    setLikedIds(typeof window !== "undefined" ? readLikedIds(storyId) : new Set());
    void fetchComments();
  }, [storyId]);

  const sortedComments = useMemo(() => {
    const copy = [...comments];
    if (sortBy === "oldest") {
      return copy.sort(
        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
    }
    if (sortBy === "likes") {
      return copy.sort((a, b) => {
        if (b.likes !== a.likes) return b.likes - a.likes;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
    }
    return copy.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [comments, sortBy]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setPostedNotice(false);

    const trimmedBody = body.replace(/\r\n/g, "\n").trim();
    const trimmedAuthor = author.replace(/\s+/g, " ").trim();

    if (!trimmedBody) {
      setFormError("Please write a comment before posting.");
      return;
    }
    if (trimmedBody.length > 1000) {
      setFormError("Please keep your comment under 1000 characters.");
      return;
    }
    if (!trimmedAuthor) {
      setFormError("Please enter your name before posting.");
      nameInputRef.current?.focus();
      return;
    }
    if (trimmedAuthor.length > 60) {
      setFormError("Please enter a name under 60 characters.");
      nameInputRef.current?.focus();
      return;
    }

    const saveCommentLocally = () => {
      const localComment: StoryComment = {
        id: createLocalCommentId(),
        storyId,
        author: trimmedAuthor,
        body: trimmedBody,
        createdAt: new Date().toISOString(),
        likes: 0,
      };
      setComments((prev) => {
        const nextList = [localComment, ...prev];
        saveLocalComments(storyId, nextList);
        return nextList;
      });
      setBody("");
      setIsPreview(false);
      setPostedNotice(true);
      window.setTimeout(() => setPostedNotice(false), 3200);
    };

    if (useLocalFallbackRef.current) {
      saveCommentLocally();
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/comments/${encodeURIComponent(storyId)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          author: trimmedAuthor,
          body: trimmedBody,
        }),
      });

      if (!isJsonResponse(res) || res.status === 404 || res.status === 405) {
        useLocalFallbackRef.current = true;
        saveCommentLocally();
        return;
      }

      const data = (await res.json().catch(() => ({}))) as {
        comment?: StoryComment;
        error?: string;
      };

      if (!res.ok || !data.comment) {
        setFormError(data.error || "Could not post your comment. Please try again.");
        return;
      }

      setComments((prev) => [data.comment!, ...prev]);
      setBody("");
      setIsPreview(false);
      setPostedNotice(true);
      window.setTimeout(() => setPostedNotice(false), 3200);
    } catch {
      useLocalFallbackRef.current = true;
      saveCommentLocally();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleLike = async (commentId: string) => {
    if (likingId === commentId) return;

    const alreadyLiked = likedIds.has(commentId);
    const action = alreadyLiked ? "unlike" : "like";
    const delta = alreadyLiked ? -1 : 1;

    setLikingId(commentId);

    // Optimistic update
    const nextLiked = new Set(likedIds);
    if (alreadyLiked) nextLiked.delete(commentId);
    else nextLiked.add(commentId);
    setLikedIds(nextLiked);
    saveLikedIds(storyId, nextLiked);

    const nextComments = comments.map((c) =>
      c.id === commentId ? { ...c, likes: Math.max(0, c.likes + delta) } : c
    );
    setComments(nextComments);

    if (useLocalFallbackRef.current) {
      saveLocalComments(storyId, nextComments);
      setLikingId(null);
      return;
    }

    try {
      const res = await fetch(
        `/api/comments/${encodeURIComponent(storyId)}/${encodeURIComponent(commentId)}/like`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ action }),
        }
      );

      if (!isJsonResponse(res) || res.status === 404 || res.status === 405) {
        useLocalFallbackRef.current = true;
        saveLocalComments(storyId, nextComments);
        return;
      }

      if (!res.ok) {
        throw new Error("Could not update like");
      }
      const data = (await res.json()) as { comment?: StoryComment };
      if (data.comment) {
        setComments((prev) =>
          prev.map((c) => (c.id === commentId ? data.comment! : c))
        );
      }
    } catch {
      // Revert optimistic update if live API request failed
      const reverted = new Set(likedIds);
      setLikedIds(reverted);
      saveLikedIds(storyId, reverted);
      setComments((prev) =>
        prev.map((c) =>
          c.id === commentId ? { ...c, likes: Math.max(0, c.likes - delta) } : c
        )
      );
    } finally {
      setLikingId(null);
    }
  };

  return (
    <section aria-label="Comments" className="mt-16 sm:mt-24 pt-2 text-[#111111]">
      {/* Header Row: Comments (N) on Left, Sort Control on Right */}
      <div className="flex items-baseline justify-between gap-4 mb-5">
        <h2 className="font-editorial font-light text-[24px] sm:text-[29px] leading-tight tracking-[0.02em] text-[#0E0E0E]/90 tabular-nums inline-flex items-baseline gap-1.5">
          <span>comments</span>
          <span className="text-[0.68em] tracking-[0.01em]">({comments.length})</span>
        </h2>

        <label className="inline-flex items-center gap-1.5 text-[12px] sm:text-[13px] font-display font-semibold text-[#111111] cursor-pointer whitespace-nowrap shrink-0">
          <span className="sr-only">Sort comments</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort comments"
            className="bg-transparent font-display font-semibold text-[12.5px] sm:text-[13px] text-[#111111] focus:outline-none focus-visible:underline cursor-pointer pr-1"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="likes">Most Liked</option>
          </select>
        </label>
      </div>

      {/* Crisp White Editorial Comment Composer */}
      <form
        onSubmit={handleSubmit}
        className="w-full bg-[#FFFFFF] border border-[#111111]/16 transition-colors focus-within:border-[#111111]/40"
      >
        {isPreview ? (
          <div className="min-h-[126px] sm:min-h-[146px] px-4 sm:px-5 pt-4 sm:pt-5 pb-3">
            <p className="font-sans text-[10px] tracking-[0.22em] uppercase text-[#111111]/45 mb-3">
              Comment Preview
            </p>
            <div className="flex items-start gap-3.5">
              <GuestAvatar />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="font-display font-semibold text-[15px] text-[#0E0E0E]">
                    {author.trim() || "Guest"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-display text-[11.5px] text-[#111111]/60">
                    <span>Just now</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Heart className="w-3 h-3 stroke-[1.6] text-[#111111]/55" />
                      <span>0 Likes</span>
                    </span>
                  </span>
                </div>
                <p className="mt-2.5 font-display text-[14.5px] leading-[1.6] text-[#1A1A1A] whitespace-pre-wrap break-words">
                  {body.trim() || "Write a message to preview how your comment will appear."}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <textarea
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              if (formError) setFormError(null);
            }}
            placeholder="Write a note for Shimnaz & Adhil..."
            maxLength={1000}
            rows={5}
            aria-label="Write a comment"
            className="w-full min-h-[126px] sm:min-h-[146px] px-4 sm:px-5 pt-4 sm:pt-5 pb-2 bg-transparent resize-y font-display text-[15px] sm:text-[15.5px] leading-[1.6] text-[#111111] placeholder:text-[#111111]/35 focus:outline-none"
          />
        )}

        {/* Composer Bottom Bar: Quiet Inline Name Input + Preview + Olive Post Button */}
        <div className="px-4 sm:px-5 pb-3.5 pt-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex-1 min-w-[160px] max-w-[260px]">
            <input
              ref={nameInputRef}
              type="text"
              value={author}
              onChange={(e) => {
                setAuthor(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder="Your name"
              maxLength={60}
              aria-label="Your name"
              className="w-full py-1.5 border-b border-[#111111]/15 focus:border-[#111111]/55 bg-transparent font-display text-[14px] text-[#111111] placeholder:text-[#111111]/40 focus:outline-none transition-colors"
            />
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <button
              type="button"
              onClick={() => setIsPreview((prev) => !prev)}
              className="font-display text-[12.5px] text-[#111111]/75 hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap shrink-0 py-1.5 px-1"
            >
              {isPreview ? "Edit" : "Preview"}
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 sm:px-5 py-2.5 bg-[#111111] hover:bg-[#262626] disabled:opacity-55 text-[#FFFFFF] font-display text-[12.5px] sm:text-[13px] tracking-[0.02em] rounded-[3px] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              {isSubmitting ? "Posting..." : "Post Comment..."}
            </button>
          </div>
        </div>
      </form>

      {/* Inline Validation / Status Feedback */}
      {formError && (
        <p role="alert" className="mt-2.5 font-display text-[13.5px] text-[#8A2C2C]">
          {formError}
        </p>
      )}
      {postedNotice && (
        <p role="status" className="mt-2.5 font-display text-[13.5px] text-[#4E5A3E]">
          Your comment has been posted.
        </p>
      )}

      {/* Comment Thread List */}
      <div className="mt-6">
        {isLoading ? (
          <div className="py-10 text-center font-display text-[15px] text-[#111111]/55">
            Loading comments...
          </div>
        ) : loadError ? (
          <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#111111]/10">
            <p className="font-display text-[14.5px] text-[#111111]/75">{loadError}</p>
            <button
              type="button"
              onClick={() => void fetchComments()}
              className="font-sans text-[10.5px] tracking-[0.22em] uppercase text-[#111111] border-b border-[#111111]/40 hover:border-[#111111] pb-0.5 cursor-pointer whitespace-nowrap"
            >
              Try Again
            </button>
          </div>
        ) : sortedComments.length === 0 ? (
          <div className="py-10 border-t border-[#111111]/10 text-center font-display italic text-[16px] text-[#111111]/60">
            Be the first to leave a note for Shimnaz and Adhil.
          </div>
        ) : (
          <ul className="divide-y divide-[#111111]/12 border-b border-[#111111]/12">
            {sortedComments.map((comment) => {
              const isLiked = likedIds.has(comment.id);
              const likesLabel = comment.likes === 1 ? "1 Like" : `${comment.likes} Likes`;

              return (
                <li key={comment.id} className="py-6 sm:py-7">
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <GuestAvatar />

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="font-display font-semibold text-[16px] sm:text-[17px] leading-snug text-[#0E0E0E]">
                          {comment.author}
                        </span>

                        <span className="inline-flex items-center font-display font-medium text-[11.5px] sm:text-[12px] text-[#111111]/70 tabular-nums">
                          <span>{formatRelativeTime(comment.createdAt)}</span>
                          <span aria-hidden="true" className="mx-1.5">
                            ·
                          </span>
                          <button
                            type="button"
                            onClick={() => void handleToggleLike(comment.id)}
                            disabled={likingId === comment.id}
                            aria-pressed={isLiked}
                            aria-label={isLiked ? `Unlike comment by ${comment.author}` : `Like comment by ${comment.author}`}
                            className={`group/like inline-flex items-center gap-1.5 py-1 -my-1 px-1 -mx-1 cursor-pointer transition-colors duration-150 ${
                              isLiked
                                ? "text-[#8F3D3D]"
                                : "text-[#111111]/70 hover:text-[#0E0E0E]"
                            }`}
                          >
                            <Heart
                              className={`w-[13px] h-[13px] transition-transform duration-150 group-active/like:scale-90 ${
                                isLiked
                                  ? "fill-[#8F3D3D] stroke-[#8F3D3D] stroke-[1.6]"
                                  : "fill-transparent stroke-current stroke-[1.55] group-hover/like:stroke-[#8F3D3D]"
                              }`}
                            />
                            <span>{likesLabel}</span>
                          </button>
                        </span>
                      </div>

                      <p className="mt-3.5 font-display font-medium text-[14.5px] sm:text-[15px] leading-[1.68] text-[#141414] whitespace-pre-wrap break-words">
                        {comment.body}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
