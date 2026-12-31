"use client";

import { useRef, useState } from "react";

const CHAPTERS = [
  { label: "01. Kickoff to Search Brief", timeLabel: "0:11", seconds: 11.133 },
  { label: "02. No Candidate Left Hanging", timeLabel: "0:26", seconds: 26 },
  { label: "03. Friday Client Update", timeLabel: "0:42", seconds: 42.8 },
] as const;

const POSTER_WEBP = "/media/ai-talent-engineering/ai-talent-engineering-poster.webp";
const POSTER_PNG = "/media/ai-talent-engineering/ai-talent-engineering-poster.png";
const VIDEO_1080 = "/media/ai-talent-engineering/ai-talent-engineering-showcase.mp4";
const VIDEO_720 = "/media/ai-talent-engineering/ai-talent-engineering-showcase-720.mp4";

export function AiTalentShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [coverHidden, setCoverHidden] = useState(false);

  function playFrom(seconds?: number) {
    const video = videoRef.current;
    if (!video) return;
    setCoverHidden(true);
    if (video.readyState === 0) video.load();
    if (typeof seconds === "number") video.currentTime = seconds;
    void video.play().catch(() => {});
    video.focus({ preventScroll: true });
    video.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div>
      <div
        id="demo-video"
        className="rounded-[20px] border border-ink/10 bg-ink p-3 shadow-[0_28px_70px_rgba(21,22,26,0.14)] md:rounded-[24px] md:p-4"
      >
        <div className="relative aspect-video overflow-hidden rounded-xl bg-[#0F1014]">
          <video
            ref={videoRef}
            id="showcase-player"
            className="block h-full w-full object-cover"
            aria-label="AI Talent Engineering walkthrough video"
            aria-describedby="video-demo-note"
            controls
            playsInline
            preload="none"
            poster={POSTER_PNG}
            onPlay={() => setCoverHidden(true)}
            onEnded={() => setCoverHidden(false)}
          >
            <source src={VIDEO_720} type="video/mp4" media="(max-width: 767px)" />
            <source src={VIDEO_1080} type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>
          {coverHidden ? null : (
            <button
              type="button"
              className="absolute inset-0 z-[2] h-full w-full cursor-pointer border-0 bg-ink p-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[-4px] focus-visible:outline-accent"
              aria-label="Play the AI Talent Engineering video"
              onClick={() => playFrom()}
            >
              <picture>
                <source srcSet={POSTER_WEBP} type="image/webp" />
                <img
                  src={POSTER_PNG}
                  alt=""
                  width={1920}
                  height={1080}
                  className="block h-full w-full object-cover"
                  decoding="async"
                  fetchPriority="high"
                />
              </picture>
              <span
                className="absolute left-1/2 top-1/2 flex h-[52px] w-[52px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-white shadow-[0_12px_36px_rgba(21,22,26,0.28)] md:h-[76px] md:w-[76px]"
                aria-hidden="true"
              >
                <svg width="28" height="28" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" fill="currentColor" />
                </svg>
              </span>
            </button>
          )}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 md:mt-3.5 md:grid-cols-3 md:gap-2.5" role="group" aria-label="Video chapters">
          {CHAPTERS.map((chapter) => (
            <button
              key={chapter.label}
              type="button"
              className="flex items-center justify-between gap-2.5 rounded-[10px] border border-white/10 bg-white/[0.06] px-3.5 py-[11px] text-left text-[13.5px] font-semibold text-ivory transition-colors hover:border-[#9d93ff]/50 hover:bg-accent/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8A0FF]"
              onClick={() => playFrom(chapter.seconds)}
            >
              <span>{chapter.label}</span>
              <span className="shrink-0 rounded-md bg-accent/25 px-2 py-[3px] text-xs font-bold text-[#A8A0FF]">
                {chapter.timeLabel}
              </span>
            </button>
          ))}
        </div>
      </div>
      <p
        id="video-demo-note"
        className="mt-3 px-1 text-center text-[13px] font-normal leading-normal text-stone-600 [text-wrap:balance] max-md:mt-2.5 max-md:px-2"
      >
        A walkthrough of the workflows JGR Talent runs on our own searches. Shown with fictitious Acme Robotics sample data.
      </p>
      <p className="mt-1 px-1 text-center text-[12px] leading-normal text-stone-600 max-md:px-2">
        Captions are burned into the video.
      </p>
    </div>
  );
}
