import { useEffect, useId, useRef, useState } from "react";

const PREVIEW_SECONDS = 3;

export default function ProjectVideoPreview({ name, src, poster }) {
  const videoRef = useRef(null);
  const videoId = useId();
  const [status, setStatus] = useState("idle");

  useEffect(() => () => videoRef.current?.pause(), []);

  const handleControl = async () => {
    const video = videoRef.current;
    if (!video || status === "loading") return;

    if (status === "playing") {
      video.pause();
      setStatus("paused");
      return;
    }

    if (status === "complete" || status === "error") video.currentTime = 0;
    setStatus("loading");

    try {
      await video.play();
    } catch {
      setStatus("error");
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || video.currentTime < PREVIEW_SECONDS) return;

    video.pause();
    video.currentTime = Number.isFinite(video.duration)
      ? Math.min(PREVIEW_SECONDS, video.duration)
      : PREVIEW_SECONDS;
    setStatus("complete");
  };

  const buttonLabel = {
    idle: "Play ~3-second preview",
    loading: "Loading preview",
    playing: "Pause preview",
    paused: "Resume preview",
    complete: "Replay preview",
    error: "Try preview again",
  }[status];

  const statusMessage = {
    idle: "Playback starts only when you choose. Audio is muted.",
    loading: "Loading the video preview…",
    playing: "Preview playing.",
    paused: "Preview paused.",
    complete: "Preview complete.",
    error: "Preview unavailable. The project screenshot remains above.",
  }[status];

  return (
    <section
      aria-labelledby={`${videoId}-heading`}
      className="grid gap-4 border-t border-black/10 pt-8"
    >
      <div>
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-black/45">
          Website preview
        </p>
        <h2
          id={`${videoId}-heading`}
          className="display-tight text-[clamp(1.6rem,4vw,2.4rem)] font-semibold"
        >
          A short look at {name}
        </h2>
      </div>

      <div className="overflow-hidden bg-[#090909]">
        <video
          ref={videoRef}
          id={videoId}
          aria-label={`${name} website preview`}
          aria-describedby={`${videoId}-description`}
          className="aspect-video w-full bg-[#090909] object-contain"
          poster={poster || undefined}
          muted
          playsInline
          preload="none"
          onPlaying={() => setStatus("playing")}
          onWaiting={() => setStatus("loading")}
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => setStatus("complete")}
          onError={() => setStatus("error")}
        >
          <source src={src} type="video/mp4" />
        </video>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="button"
          aria-controls={videoId}
          aria-pressed={status === "playing"}
          aria-busy={status === "loading"}
          onClick={handleControl}
          className="inline-flex min-h-11 items-center border border-black/20 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-black transition-colors hover:border-black/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black disabled:cursor-wait disabled:opacity-50"
        >
          {buttonLabel}
        </button>
        <p
          id={`${videoId}-description`}
          role="status"
          aria-live="polite"
          className="text-sm leading-relaxed text-black/55"
        >
          {statusMessage}
        </p>
      </div>
    </section>
  );
}
