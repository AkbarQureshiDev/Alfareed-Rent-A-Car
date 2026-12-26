"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";
import {
  LuExternalLink,
  LuPause,
  LuPlay,
  LuVolume2,
  LuVolumeX,
} from "react-icons/lu";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const HIGHLIGHTS = [
  {
    id: "vehicles",
    label: "Clean Vehicles",
    quote:
      "Every car we booked arrived spotless, well-maintained, and ready for the road.",
  },
  {
    id: "punctuality",
    label: "On-Time Pickup",
    quote:
      "Airport pickup and drop-off were right on schedule with zero waiting time.",
  },
  {
    id: "support",
    label: "24/7 Support",
    quote:
      "Fast WhatsApp responses throughout our trip made everything completely stress-free.",
  },
] as const;

export function HomeTestimonials() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeHighlight, setActiveHighlight] = useState<string>(
    HIGHLIGHTS[0].id
  );

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * video.duration;
    video.currentTime = newTime;
    setProgress((newTime / video.duration) * 100);
  };

  const currentHighlight =
    HIGHLIGHTS.find((item) => item.id === activeHighlight) ?? HIGHLIGHTS[0];

  return (
    <section
      id="testimonials"
      className={`${poppins.className} scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24`}
    >
      <Container className="max-w-[1200px]">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <Reveal className="lg:col-span-5">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-[42px]">
                Hear from our customers
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Watch a real customer video and visit our Google profile to read
                verified reviews or share your own experience with Al Fareed.
              </p>

              {/* Interactive Highlight Tabs */}
              <div className="mt-6">
                <div className="flex flex-wrap gap-2">
                  {HIGHLIGHTS.map((item) => {
                    const isActive = item.id === activeHighlight;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveHighlight(item.id)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                          isActive
                            ? "border-primary bg-primary text-white"
                            : "border-neutral-200 bg-surface text-muted hover:border-primary/30 hover:text-primary"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 rounded-xl border border-neutral-200 bg-surface px-4 py-3 text-sm italic text-muted">
                  &ldquo;{currentHighlight.quote}&rdquo;
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="https://g.page/r/CRdvJ4tjFcSLEBM/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold !text-white transition hover:bg-primary/90"
                >
                  Google Reviews
                  <LuExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/reviews"
                  className="inline-flex items-center rounded-full border border-primary/20 px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary/5"
                >
                  More Testimonials
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right Interactive Video Card */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-surface p-2 shadow-md">
              <div className="relative overflow-hidden rounded-xl bg-black">
                <video
                  ref={videoRef}
                  playsInline
                  preload="metadata"
                  onClick={togglePlay}
                  onTimeUpdate={handleTimeUpdate}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => {
                    setIsPlaying(false);
                    setProgress(0);
                  }}
                  className="aspect-video w-full cursor-pointer object-cover"
                  aria-label="Al Fareed customer video testimonial"
                >
                  <source
                    src="/WhatsApp%20Video%202026-12-11%20at%2011.16.20%20PM.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support this video.
                </video>

                {/* Center Play Overlay (shown when paused) */}
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play testimonial video"
                    className="absolute inset-0 flex items-center justify-center bg-black/35 transition hover:bg-black/45"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-black shadow-lg transition duration-300 group-hover:scale-110">
                      <LuPlay
                        className="ml-0.5 h-8 w-8 fill-black"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                )}

                {/* Bottom Custom Controls Bar */}
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pb-3 pt-8">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25"
                  >
                    {isPlaying ? (
                      <LuPause className="h-[18px] w-[18px]" aria-hidden="true" />
                    ) : (
                      <LuPlay
                        className="ml-0.5 h-[18px] w-[18px] fill-white"
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  {/* Seekable Progress Bar */}
                  <div
                    onClick={handleSeek}
                    role="slider"
                    aria-label="Video progress"
                    aria-valuenow={Math.round(progress)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    tabIndex={0}
                    className="h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/25"
                  >
                    <div
                      className="h-full rounded-full bg-white transition-all duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25"
                  >
                    {isMuted ? (
                      <LuVolumeX className="h-[18px] w-[18px]" aria-hidden="true" />
                    ) : (
                      <LuVolume2 className="h-[18px] w-[18px]" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}