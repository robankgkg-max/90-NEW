import React, { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, RotateCcw, Maximize2 } from "lucide-react";

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: any;
  }
}

export interface CinemaVideoPlayerProps {
  id: string;
  youtubeId: string;
  poster: string;
  title: string;
  isPlaying: boolean;
  onTogglePlay: () => void;
  variant?: "framed" | "editorial" | "theater";
  onExpand?: () => void;
}

export function CinemaVideoPlayer({
  id,
  youtubeId,
  poster,
  title,
  isPlaying,
  onTogglePlay,
  variant = "editorial",
  onExpand,
}: CinemaVideoPlayerProps) {
  const playerRef = useRef<any>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const hideControlsTimer = useRef<any>(null);

  const playerDomId = `yt-player-${variant}-${id}`;

  // Helper to start hide timer for controls (3 seconds fade after user stops touching/interacting)
  const startHideTimer = (delayMs: number = 3000) => {
    if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
    hideControlsTimer.current = setTimeout(() => {
      setShowControls(false);
    }, delayMs);
  };

  // Initialize YouTube IFrame Player API when isPlaying is triggered
  useEffect(() => {
    if (!isPlaying) {
      if (playerRef.current && typeof playerRef.current.destroy === "function") {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
      }
      setCurrentTime(0);
      setDuration(0);
      setIsVideoPlaying(true);
      setShowControls(true);
      return;
    }

    let isMounted = true;
    let pollTimer: any = null;

    const initPlayer = () => {
      if (typeof window !== "undefined" && window.YT && window.YT.Player) {
        try {
          const existingElement = document.getElementById(playerDomId);
          if (!existingElement) {
            pollTimer = setTimeout(initPlayer, 100);
            return;
          }

          new window.YT.Player(playerDomId, {
            events: {
              onReady: (event: any) => {
                if (!isMounted) return;
                playerRef.current = event.target;
                try {
                  event.target.playVideo();
                } catch {
                  // ignore
                }
                setIsVideoPlaying(true);
                setShowControls(true);
                startHideTimer(3000);
                const dur = event.target.getDuration();
                if (dur && dur > 0) setDuration(dur);
              },
              onStateChange: (event: any) => {
                if (!isMounted) return;
                // YT.PlayerState: 1 = PLAYING, 2 = PAUSED, 0 = ENDED
                if (event.data === 1) {
                  setIsVideoPlaying(true);
                  setShowControls(true);
                  startHideTimer(3000);
                  const dur = event.target.getDuration();
                  if (dur && dur > 0) setDuration(dur);
                } else if (event.data === 2) {
                  setIsVideoPlaying(false);
                  setShowControls(true);
                  if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
                } else if (event.data === 0) {
                  setIsVideoPlaying(false);
                  setShowControls(true);
                  setCurrentTime(0);
                  if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
                }
              },
            },
          });
        } catch {
          // ignore error
        }
      } else {
        pollTimer = setTimeout(initPlayer, 100);
      }
    };

    initPlayer();

    return () => {
      isMounted = false;
      if (pollTimer) clearTimeout(pollTimer);
      if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
      if (playerRef.current && typeof playerRef.current.destroy === "function") {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
      }
    };
  }, [isPlaying, playerDomId]);

  // Periodic interval to track current playback time
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      if (playerRef.current && typeof playerRef.current.getCurrentTime === "function") {
        const cur = playerRef.current.getCurrentTime() || 0;
        const dur = playerRef.current.getDuration() || 0;
        setCurrentTime(cur);
        if (dur > 0) setDuration(dur);
      }
    }, 250);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleTouchStart = () => {
    setShowControls(true);
    if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
  };

  const handleTouchEnd = () => {
    if (isVideoPlaying) {
      startHideTimer(3000);
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (isVideoPlaying) {
      startHideTimer(3000);
    }
  };

  const handleMouseLeave = () => {
    if (isVideoPlaying) {
      startHideTimer(3000);
    }
  };

  const handleTogglePlayback = (e?: React.MouseEvent | React.TouchEvent) => {
    if (e) e.stopPropagation();
    if (!playerRef.current) return;
    try {
      if (isVideoPlaying) {
        playerRef.current.pauseVideo();
        setIsVideoPlaying(false);
        setShowControls(true);
        if (hideControlsTimer.current) clearTimeout(hideControlsTimer.current);
      } else {
        playerRef.current.playVideo();
        setIsVideoPlaying(true);
        setShowControls(true);
        startHideTimer(3000);
      }
    } catch {
      // fallback
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    setShowControls(true);
    if (playerRef.current && typeof playerRef.current.seekTo === "function") {
      try {
        playerRef.current.seekTo(newTime, true);
      } catch {
        // ignore
      }
    }
    startHideTimer(3000);
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowControls(true);
    if (isVideoPlaying) startHideTimer(3000);
    if (!playerRef.current) return;
    try {
      if (isMuted) {
        playerRef.current.unMute();
        setIsMuted(false);
      } else {
        playerRef.current.mute();
        setIsMuted(true);
      }
    } catch {
      // ignore
    }
  };

  const handleRestart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowControls(true);
    if (!playerRef.current) return;
    try {
      playerRef.current.seekTo(0, true);
      playerRef.current.playVideo();
      setIsVideoPlaying(true);
      startHideTimer(3000);
    } catch {
      // ignore
    }
  };

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds) || timeInSeconds < 0) return "0:00";
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const isCompact = variant === "editorial";

  const renderPlayerContent = () => {
    if (isPlaying) {
      return (
        <div className="relative w-full h-full group/player">
          {/* YouTube Video Embed with Native Controls & Branding completely hidden */}
          <iframe
            id={playerDomId}
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?enablejsapi=1&autoplay=1&controls=0&modestbranding=1&rel=0&iv_load_policy=3&playsinline=1&fs=0&disablekb=1&showinfo=0`}
            title={title}
            className="w-full h-full object-cover border-0 pointer-events-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />

          {/* Clickable Overlay to reveal controls or toggle play/pause */}
          <div
            className="absolute inset-0 z-20 cursor-pointer"
            onClick={(e) => {
              if (!showControls && isVideoPlaying) {
                setShowControls(true);
                startHideTimer(3000);
              } else {
                handleTogglePlayback(e);
              }
            }}
          />

          {/* Big Center Glassmorphic Play Button on Pause */}
          {!isVideoPlaying && (
            <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
              <button
                type="button"
                onClick={handleTogglePlayback}
                aria-label="Resume video"
                className={`pointer-events-auto rounded-full bg-white/20 hover:bg-white/35 active:scale-95 backdrop-blur-md border border-white/50 text-white flex items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.45)] transition-all cursor-pointer hover:border-white ${
                  isCompact
                    ? "w-11 h-11 lg:w-10 lg:h-10"
                    : "w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16"
                }`}
              >
                <Play
                  className={`fill-white text-white translate-x-0.5 ${
                    isCompact
                      ? "w-4 h-4 lg:w-3.5 lg:h-3.5"
                      : "w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7"
                  }`}
                />
              </button>
            </div>
          )}

          {/* Custom Glassmorphism Video Control Bar on Bottom with 3-second auto-fade */}
          <div
            className={`absolute z-30 transition-all duration-500 ease-out pointer-events-auto ${
              isCompact
                ? "bottom-2 inset-x-2"
                : "bottom-2 sm:bottom-3 inset-x-2 sm:inset-x-3.5"
            } ${
              showControls || !isVideoPlaying
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-2 pointer-events-none"
            }`}
            onClick={(e) => {
              e.stopPropagation();
              if (isVideoPlaying) startHideTimer(3000);
            }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            <div
              className={`bg-black/45 backdrop-blur-md border border-white/25 hover:border-white/40 rounded-xl flex items-center shadow-[0_8px_24px_rgba(0,0,0,0.5)] ${
                isCompact
                  ? "px-2 py-1.5 gap-1.5 sm:px-2.5 sm:gap-2"
                  : "px-2.5 sm:px-3 py-1.5 sm:py-2 gap-2 sm:gap-3"
              }`}
            >
              {/* Glassmorphic Play/Pause Button */}
              <button
                type="button"
                onClick={handleTogglePlayback}
                aria-label={isVideoPlaying ? "Pause video" : "Play video"}
                className={`flex-shrink-0 rounded-full bg-white/20 hover:bg-white/35 active:scale-95 backdrop-blur-md border border-white/45 hover:border-white text-white flex items-center justify-center transition-all shadow-[0_2px_8px_rgba(0,0,0,0.3)] cursor-pointer ${
                  isCompact
                    ? "w-6 h-6 sm:w-7 sm:h-7 lg:w-6 lg:h-6"
                    : "w-7 h-7 sm:w-8 sm:h-8"
                }`}
              >
                {isVideoPlaying ? (
                  <Pause
                    className={`fill-white text-white ${
                      isCompact ? "w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-2.5 lg:h-2.5" : "w-3.5 h-3.5"
                    }`}
                  />
                ) : (
                  <Play
                    className={`fill-white text-white translate-x-0.5 ${
                      isCompact ? "w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-2.5 lg:h-2.5" : "w-3.5 h-3.5"
                    }`}
                  />
                )}
              </button>

              {/* Custom Duration Controller / Scrub Bar */}
              <div className="relative flex-1 min-w-[36px] flex items-center group/scrubber h-5">
                <div
                  className={`w-full bg-white/25 rounded-full overflow-hidden ${
                    isCompact ? "h-1" : "h-1 sm:h-1.5"
                  }`}
                >
                  <div
                    className="h-full bg-white rounded-full transition-all duration-100 ease-linear shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                    style={{
                      width: `${
                        duration > 0
                          ? Math.min(100, Math.max(0, (currentTime / duration) * 100))
                          : 0
                      }%`,
                    }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.25}
                  value={currentTime}
                  onChange={handleSeek}
                  aria-label="Video scrubber"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
              </div>

              {/* Duration Monospace Timestamp */}
              <div
                className={`font-mono tracking-wider text-white/90 whitespace-nowrap select-none ${
                  isCompact
                    ? "text-[8.5px] sm:text-[9.5px] lg:text-[8.5px]"
                    : "text-[9px] sm:text-[10px]"
                }`}
              >
                <span>{formatTime(currentTime)}</span>
                <span className="opacity-50 mx-0.5 sm:mx-1">/</span>
                <span className="opacity-75">{formatTime(duration)}</span>
              </div>

              {/* Glassmorphic Mute/Unmute Button */}
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                className={`flex-shrink-0 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 hover:border-white/50 text-white/90 hover:text-white transition-all cursor-pointer ${
                  isCompact ? "p-1" : "p-1 sm:p-1.5"
                }`}
              >
                {isMuted ? (
                  <VolumeX
                    className={isCompact ? "w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-2.5 lg:h-2.5" : "w-3 h-3 sm:w-3.5 sm:h-3.5"}
                  />
                ) : (
                  <Volume2
                    className={isCompact ? "w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-2.5 lg:h-2.5" : "w-3 h-3 sm:w-3.5 sm:h-3.5"}
                  />
                )}
              </button>

              {/* Glassmorphic Restart Button */}
              <button
                type="button"
                onClick={handleRestart}
                aria-label="Restart video"
                title="Restart"
                className={`flex-shrink-0 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 hover:border-white/50 text-white/90 hover:text-white transition-all cursor-pointer ${
                  isCompact ? "p-1" : "p-1 sm:p-1.5 hidden xs:flex"
                }`}
              >
                <RotateCcw
                  className={isCompact ? "w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-2.5 lg:h-2.5" : "w-3 h-3 sm:w-3.5 sm:h-3.5"}
                />
              </button>

              {/* Optional Theater Expand Trigger (for editorial 4-column grid cards) */}
              {onExpand && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onExpand();
                  }}
                  aria-label="Watch in theater mode"
                  title="Theater view"
                  className="flex-shrink-0 p-1 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 hover:border-white/50 text-white/90 hover:text-white transition-all cursor-pointer"
                >
                  <Maximize2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-2.5 lg:h-2.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      );
    }

    // Unplayed / Poster State
    return (
      <div className="relative w-full h-full cursor-pointer group/poster" onClick={onTogglePlay}>
        <img
          src={poster}
          alt={title}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
          }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover/poster:scale-[1.03]"
        />

        {/* Subtle Ambient Film Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-black/10 group-hover/poster:bg-black/5 transition-colors duration-500" />

        {/* Glassmorphic Play Button in Center */}
        <div className="absolute inset-0 flex items-center justify-center transition-all duration-300 pointer-events-none">
          <div
            className={`rounded-full bg-white/20 hover:bg-white/35 active:scale-95 backdrop-blur-md border border-white/50 text-white flex items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover/poster:scale-110 ${
              isCompact
                ? "w-12 h-12 sm:w-13 sm:h-13 lg:w-11 lg:h-11 xl:w-12 xl:h-12"
                : "w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20"
            }`}
          >
            <Play
              className={`fill-white text-white translate-x-0.5 ${
                isCompact
                  ? "w-4 h-4 sm:w-5 sm:h-5 lg:w-4 lg:h-4"
                  : "w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 sm:translate-x-1"
              }`}
            />
          </div>
        </div>
      </div>
    );
  };

  // Framed variant (Homepage FilmCollection classic matte black cinema frame)
  if (variant === "framed") {
    return (
      <div className="relative w-full max-w-[560px] sm:max-w-[640px] md:max-w-[700px] lg:max-w-none mx-auto select-none group">
        {/* Ambient Floor Shadow under classic frame */}
        <div className="absolute -bottom-4 inset-x-8 h-10 bg-[#080808]/12 blur-2xl rounded-full pointer-events-none transform translate-y-2" />
        <div className="absolute -bottom-1 inset-x-14 h-5 bg-[#080808]/20 blur-md rounded-full pointer-events-none" />

        {/* Classic Matte Black Square Frame */}
        <div className="relative w-full aspect-video drop-shadow-[0_16px_36px_rgba(0,0,0,0.12)]">
          <div className="relative w-full h-full bg-[#111111] p-[2.5px] md:p-[3px] shadow-[0_12px_32px_rgba(0,0,0,0.15)]">
            <div
              className="relative w-full h-full overflow-hidden bg-[#0A0A0A] border border-white/10"
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchEnd}
            >
              {renderPlayerContent()}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Editorial & Theater variants (Clean sharp-cornered widescreen frame matching reference gallery)
  return (
    <div
      className="relative w-full aspect-video overflow-hidden bg-[#141210] select-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {renderPlayerContent()}
    </div>
  );
}
