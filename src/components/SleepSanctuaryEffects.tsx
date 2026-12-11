"use client";

import React, { useEffect, useRef, useState } from "react";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";

const DUST_MOTES = [
  { left: "8%", top: "18%", size: 5, delay: "0s", duration: "18s" },
  { left: "22%", top: "64%", size: 4, delay: "2.5s", duration: "22s" },
  { left: "37%", top: "32%", size: 6, delay: "5s", duration: "25s" },
  { left: "54%", top: "78%", size: 4, delay: "1.2s", duration: "20s" },
  { left: "69%", top: "24%", size: 5, delay: "4s", duration: "24s" },
  { left: "82%", top: "58%", size: 6, delay: "6.5s", duration: "21s" },
  { left: "91%", top: "36%", size: 4, delay: "3s", duration: "19s" },
  { left: "14%", top: "82%", size: 5, delay: "7s", duration: "26s" },
  { left: "46%", top: "14%", size: 4, delay: "8.5s", duration: "23s" },
  { left: "75%", top: "85%", size: 5, delay: "2s", duration: "27s" },
];

export function SleepSanctuaryEffects() {
  const [eveningMode, setEveningMode] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  // Sync twilight candlelight theme attribute on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (eveningMode) root.classList.add("sanctuary-twilight");
    else root.classList.remove("sanctuary-twilight");
    return () => root.classList.remove("sanctuary-twilight");
  }, [eveningMode]);

  // Silky warm bedside-lamp cursor glow (desktop only, GPU transform, zero React re-renders)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let curX = targetX;
    let curY = targetY;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.055;
      curY += (targetY - curY) * 0.055;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${curX - 240}px, ${curY - 240}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Clean up Web Audio on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Synthesize gentle rain-on-linen brown noise + warm sleepy lullaby drone (only on click)
  const toggleSleepSound = () => {
    if (soundOn) {
      if (masterGainRef.current && audioCtxRef.current) {
        const now = audioCtxRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.35);
      }
      setSoundOn(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.0001;
        master.connect(ctx.destination);

        // Soft warm brown noise (like distant rainfall against bedroom window)
        const bufferSize = ctx.sampleRate * 4;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = output[i];
          output[i] *= 2.2;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuffer;
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 340;

        const noiseGain = ctx.createGain();
        noiseGain.gain.value = 0.14;
        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(master);
        noise.start();

        // Warm hushed ambient harmonic chord (C3 + G3 + B3 sine waves)
        const freqs = [130.81, 196.0, 246.94];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          osc.type = "sine";
          osc.frequency.value = f;
          const g = ctx.createGain();
          g.gain.value = idx === 0 ? 0.032 : 0.016;
          osc.connect(g);
          g.connect(master);
          osc.start();
        });

        audioCtxRef.current = ctx;
        masterGainRef.current = master;
      }

      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch(() => {});
      }
      if (masterGainRef.current && audioCtxRef.current) {
        const now = audioCtxRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.setTargetAtTime(0.85, now, 0.7);
      }
      setSoundOn(true);
    } catch {
      setSoundOn(false);
    }
  };

  return (
    <>
      {/* Ambient Floating Sunlit Dust Motes */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-10 overflow-hidden"
      >
        {DUST_MOTES.map((m, idx) => (
          <span
            key={idx}
            style={{
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              animationDelay: m.delay,
              animationDuration: m.duration,
            }}
            className="sanctuary-mote absolute rounded-full bg-[#DFCBB3]/55 blur-[1px]"
          />
        ))}
      </div>

      {/* Warm Lazy Bedside-Lamp Cursor Halo */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="no-print pointer-events-none fixed top-0 left-0 z-10 hidden h-[480px] w-[480px] rounded-full opacity-55 transition-opacity duration-700 lg:block"
        style={{
          background: eveningMode
            ? "radial-gradient(circle, rgba(223,203,179,0.22) 0%, rgba(169,140,109,0.08) 42%, transparent 70%)"
            : "radial-gradient(circle, rgba(223,203,179,0.24) 0%, rgba(239,233,224,0.08) 45%, transparent 72%)",
        }}
      />

      {/* Soft Candlelight Evening Vignette Overlay when Twilight Mode is active */}
      <div
        aria-hidden="true"
        className={`no-print pointer-events-none fixed inset-0 z-20 transition-opacity duration-1000 ${
          eveningMode ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 35%, rgba(212, 165, 116, 0.08) 0%, rgba(26, 20, 16, 0.42) 100%)",
        }}
      />

      {/* Floating Sleep Sanctuary Controls — compact icon buttons on mobile, full pills on desktop */}
      <div className="no-print fixed bottom-[4.75rem] right-3 z-30 flex items-center gap-1.5 lg:bottom-6 lg:left-6 lg:right-auto lg:gap-2">
        <button
          type="button"
          onClick={() => setEveningMode((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border p-2.5 sm:px-3.5 sm:py-2 text-[11px] font-medium tracking-wider shadow-lg backdrop-blur-md transition duration-500 ${
            eveningMode
              ? "border-[#DFCBB3]/50 bg-[#231F1D]/90 text-[#DFCBB3]"
              : "border-[#E8E0D5] bg-[#F9F6F1]/90 text-[#231F1D] hover:border-[#A98C6D]"
          }`}
          title="Өдрийн болон шөнийн намуун гэрэлтүүлэг солих"
          aria-label="Шөнийн амралтын гэрэлтүүлэг солих"
        >
          {eveningMode ? (
            <>
              <Sun className="h-3.5 w-3.5 text-[#DFCBB3]" />
              <span className="hidden sm:inline">Өдрийн гэрэл</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-[#A98C6D]" />
              <span className="hidden sm:inline">Шөнийн амралт</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={toggleSleepSound}
          className={`inline-flex items-center gap-1.5 rounded-full border p-2.5 sm:px-3.5 sm:py-2 text-[11px] font-medium tracking-wider shadow-lg backdrop-blur-md transition duration-500 ${
            soundOn
              ? "border-[#DFCBB3]/60 bg-[#231F1D] text-[#DFCBB3]"
              : "border-[#E8E0D5] bg-[#F9F6F1]/90 text-[#231F1D] hover:border-[#A98C6D]"
          }`}
          title="Намуун амралтын аялгуу асаах / унтраах"
          aria-label="Намуун амралтын аялгуу"
        >
          {soundOn ? (
            <>
              <Volume2 className="h-3.5 w-3.5 animate-pulse text-[#DFCBB3]" />
              <span className="hidden sm:inline">Намуун чимээ · Асаалттай</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 text-[#A98C6D]" />
              <span className="hidden sm:inline">Намуун чимээ</span>
            </>
          )}
        </button>
      </div>
    </>
  );
}
