"use client";

import { useEffect, useRef, useState } from "react";
import { IoMusicalNotes, IoVolumeMute } from "react-icons/io5";

// Peaceful Fmaj7 -> G6 -> Em7 -> Am7 progression (Hz)
const CHORDS: number[][] = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 329.63], // G6
  [164.81, 196.0, 246.94, 293.66], // Em7
  [220.0, 261.63, 329.63, 392.0],  // Am7
];

const MELODIES: number[][] = [
  [523.25, 659.25, 587.33, 440.0], // C5 E5 D5 A4
  [587.33, 659.25, 783.99, 659.25], // D5 E5 G5 E5
  [493.88, 587.33, 659.25, 493.88], // B4 D5 E5 B4
  [523.25, 659.25, 783.99, 880.0],  // C5 E5 G5 A5
];

export default function AmbientAudio() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const stopAudio = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) {
      void ctxRef.current.close();
      ctxRef.current = null;
    }
    setPlaying(false);
  };

  const startAudio = async () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      ctxRef.current = ctx;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.35, ctx.currentTime + 1.2);
      master.connect(ctx.destination);

      // Warm studio-style echo/reverb bus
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
      stopAudio();
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      if (ctxRef.current) void ctxRef.current.close();
    };
  }, []);

  return (
    <button
      type="button"
      data-no-translate
      onClick={() => void (playing ? stopAudio() : startAudio())}
      aria-label={playing ? "Matikan musik" : "Putar musik"}
      title={playing ? "Matikan musik latar" : "Putar musik instrumental tenang"}
      style={{
        position: "fixed",
        right: "24px",
        bottom: "84px",
        zIndex: 60,
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "10px 16px",
        borderRadius: "999px",
        border: "1px solid #dac194",
        background: playing ? "#21392e" : "#fdfdf9",
        color: playing ? "#fdfdf9" : "#21392e",
        boxShadow: "0 10px 26px rgba(22, 45, 36, 0.22)",
        cursor: "pointer",
        fontSize: "13px",
        fontWeight: 650,
        transition: "transform 0.22s ease, background-color 0.2s ease, color 0.2s ease",
      }}
    >
      {playing ? <IoMusicalNotes size={18} aria-hidden /> : <IoVolumeMute size={18} aria-hidden />}
      <span>{playing ? "Musik: ON" : "Musik Alam"}</span>
    </button>
  );
}
