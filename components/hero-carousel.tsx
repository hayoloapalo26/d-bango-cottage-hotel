"use client";

import { useCallback, useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { IoPause, IoPlay } from "react-icons/io5";

const slideDuration = 6500;
const carouselStyle = { "--hero-slide-duration": `${slideDuration}ms` } as CSSProperties;
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const preference = window.matchMedia(reducedMotionQuery);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

type HeroSlide = {
  label: string;
  image: ReactNode;
  caption: ReactNode;
};

export default function HeroCarousel({ slides, children }: { slides: HeroSlide[]; children: ReactNode }) {
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: -1 });
  const [playbackOverride, setPlaybackOverride] = useState<boolean>();
  const playing = playbackOverride ?? !reducedMotion;
  const action = playing ? "Jeda slideshow" : "Putar slideshow";

  const showSlide = useCallback((index: number) => {
    setSlide((current) => index === current.active ? current : { active: index, previous: current.active });
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => showSlide((active + 1) % slides.length), slideDuration);
    return () => window.clearTimeout(timer);
  }, [active, playing, showSlide, slides.length]);

  return (
    <section className="home-hero" aria-labelledby="home-title" data-playing={playing} style={carouselStyle}>
      <div className="hero-slides" data-fade={previous !== -1}>
        {slides.map(({ label, image }, index) => (
          <div
            key={label}
            className="hero-slide"
            data-active={index === active}
            data-previous={index === previous}
            aria-hidden={index !== active}
          >
            {image}
          </div>
        ))}
      </div>
      <div className="hero-shade" aria-hidden />
      {children}
      <div className="site-container hero-carousel-bar">
        <div className="hero-slide-caption">
          <span className="hero-slide-label">{slides[active].label}</span>
          {slides[active].caption}
        </div>
        <div className="hero-carousel-controls" role="group" aria-label="Slideshow beranda">
          <button
            type="button"
            className="hero-motion-toggle"
            aria-label={action}
            title={action}
            onClick={() => setPlaybackOverride(!playing)}
          >
            {playing ? <IoPause aria-hidden /> : <IoPlay aria-hidden />}
          </button>
          <div className="hero-slide-selectors">
            {slides.map(({ label }, index) => (
              <button
                key={label}
                type="button"
                className="hero-slide-selector"
                aria-label={`Tampilkan ${label}`}
                aria-current={index === active ? "true" : undefined}
                title={label}
                onClick={() => {
                  setPlaybackOverride(false);
                  showSlide(index);
                }}
              >
                <span aria-hidden />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
