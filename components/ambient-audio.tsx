"use client";

import { useEffect, useRef, useState } from "react";
import { IoVolumeHigh, IoVolumeMute } from "react-icons/io5";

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
      master.gain.exponentialRampToValueAtTime(0.45, ctx.currentTime + 1.5);
      master.connect(ctx.destination);

      // 1. Gentle riverside water flow (filtered noise + slow LFO)
      const bufferSize = ctx.sampleRate * 3;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 2.4;
      }

      const riverNoise = ctx.createBufferSource();
      riverNoise.buffer = noiseBuffer;
      riverNoise.loop = true;

      const riverFilter = ctx.createBiquadFilter();
      riverFilter.type = "bandpass";
      riverFilter.frequency.value = 420;
      riverFilter.Q.value = 0.7;

      const riverGain = ctx.createGain();
      riverGain.gain.value = 0.28;

      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.12;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 140;
      lfo.connect(lfoGain);
      lfoGain.connect(riverFilter.frequency);

      riverNoise.connect(riverFilter);
      riverFilter.connect(riverGain);
      riverGain.connect(master);

      riverNoise.start();
      lfo.start();

      // 2. Peaceful pentatonic cottage chimes (C5, D5, E5, G5, A5)
      const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
      const playChime = () => {
        if (!ctxRef.current || ctxRef.current.state !== "running") return;
        const now = ctx.currentTime;
        const freq = notes[Math.floor(Math.random() * notes.length)];
        const osc = ctx.createOscillator();
        const chimeGain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        chimeGain.gain.setValueAtTime(0.0001, now);
        chimeGain.gain.exponentialRampToValueAtTime(0.09, now + 0.8);
        chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 5.2);

        osc.connect(chimeGain);
        chimeGain.connect(master);
        osc.start(now);
        osc.stop(now + 5.4);
      };

      playChime();
      timerRef.current = window.setInterval(playChime, 4200);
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
      aria-label={playing ? "Matikan musik alam" : "Putar musik alam"}
      title={playing ? "Matikan suara alam" : "Putar suara alam & sungai"}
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
      {playing ? <IoVolumeHigh size={18} aria-hidden /> : <IoVolumeMute size={18} aria-hidden />}
      <span>{playing ? "Suara Alam: ON" : "Suara Alam"}</span>
    </button>
  );
}
