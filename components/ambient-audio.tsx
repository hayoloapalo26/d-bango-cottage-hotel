"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IoVolumeHigh, IoVolumeMute } from "react-icons/io5";

// Peaceful Fmaj7 -> G6 -> Em7 -> Am7 progression (Hz)
const CHORDS: number[][] = [
  [174.61, 220.0, 261.63, 329.63],
  [196.0, 246.94, 293.66, 329.63],
  [164.81, 196.0, 246.94, 293.66],
  [220.0, 261.63, 329.63, 392.0],
];

const MELODIES: number[][] = [
  [523.25, 659.25, 587.33, 440.0],
  [587.33, 659.25, 783.99, 659.25],
  [493.88, 587.33, 659.25, 493.88],
  [523.25, 659.25, 783.99, 880.0],
];

export default function AmbientAudio() {
  const [playing, setPlaying] = useState(true);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const userMutedRef = useRef(false);

  const stopAudio = useCallback((byUser = false) => {
    if (byUser) userMutedRef.current = true;
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) {
      void ctxRef.current.close();
      ctxRef.current = null;
    }
    setPlaying(false);
  }, []);

  const startAudio = useCallback(async (byUser = false) => {
    if (byUser) userMutedRef.current = false;
    if (ctxRef.current && ctxRef.current.state === "running") return;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = ctxRef.current ?? new AudioCtx();
      ctxRef.current = ctx;

      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      if (ctx.state !== "running") return;

      if (timerRef.current !== null) return;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.35, ctx.currentTime + 1.2);
      master.connect(ctx.destination);

      const delay = ctx.createDelay();
      delay.delayTime.value = 0.38;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.32;
      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = "lowpass";
      delayFilter.frequency.value = 1400;

      delay.connect(delayFilter);
      delayFilter.connect(feedback);
      feedback.connect(delay);
      delayFilter.connect(master);

      const playPad = (freqs: number[], startTime: number, duration: number) => {
        for (const freq of freqs) {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();

          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, startTime);

          filter.type = "lowpass";
          filter.frequency.setValueAtTime(520, startTime);

          gain.gain.setValueAtTime(0.0001, startTime);
          gain.gain.exponentialRampToValueAtTime(0.055, startTime + 1.1);
          gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(master);
          gain.connect(delay);

          osc.start(startTime);
          osc.stop(startTime + duration + 0.1);
        }
      };

      const playPluck = (freq: number, startTime: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.exponentialRampToValueAtTime(0.09, startTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.9);

        osc.connect(gain);
        gain.connect(master);
        gain.connect(delay);

        osc.start(startTime);
        osc.stop(startTime + 2.0);
      };

      let step = 0;
      const scheduleBar = () => {
        if (!ctxRef.current || ctxRef.current.state !== "running") return;
        const barIdx = step % CHORDS.length;
        const now = ctx.currentTime;
        playPad(CHORDS[barIdx], now, 3.8);
        MELODIES[barIdx].forEach((note, idx) => {
          playPluck(note, now + idx * 0.9);
        });
        step++;
      };

      scheduleBar();
      timerRef.current = window.setInterval(scheduleBar, 3600);
      setPlaying(true);
    } catch {
      // Autoplay blocked until first interaction
    }
  }, []);

  useEffect(() => {
    void startAudio(false);

    const unlock = () => {
      if (!userMutedRef.current) {
        void startAudio(false);
      }
    };

    window.addEventListener("pointerdown", unlock, { passive: true, capture: true });
    window.addEventListener("touchstart", unlock, { passive: true, capture: true });
    window.addEventListener("click", unlock, { passive: true, capture: true });
    window.addEventListener("keydown", unlock, { passive: true, capture: true });
    window.addEventListener("wheel", unlock, { passive: true, capture: true });

    return () => {
      window.removeEventListener("pointerdown", unlock, { capture: true });
      window.removeEventListener("touchstart", unlock, { capture: true });
      window.removeEventListener("click", unlock, { capture: true });
      window.removeEventListener("keydown", unlock, { capture: true });
      window.removeEventListener("wheel", unlock, { capture: true });
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      if (ctxRef.current) void ctxRef.current.close();
    };
  }, [startAudio]);

  return (
    <button
      type="button"
      data-no-translate
      data-playing={playing}
      className="sound-bubble"
      onClick={(e) => {
        e.stopPropagation();
        if (playing) {
          stopAudio(true);
        } else {
          void startAudio(true);
        }
      }}
      aria-label={playing ? "Matikan musik" : "Putar musik"}
      title={playing ? "Matikan musik" : "Putar musik"}
      style={{
        position: "fixed",
        right: "24px",
        bottom: "24px",
        zIndex: 60,
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        display: "grid",
        placeItems: "center",
        border: "1.5px solid #dac194",
        background: playing ? "#21392e" : "#fdfdf9",
        color: playing ? "#fdfdf9" : "#21392e",
        boxShadow: "0 10px 24px rgba(22, 45, 36, 0.25)",
        cursor: "pointer",
        transition: "background-color 0.2s ease, color 0.2s ease",
      }}
    >
      {playing ? <IoVolumeHigh size={22} aria-hidden /> : <IoVolumeMute size={22} aria-hidden />}
    </button>
  );
}
