import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../data/content';

type SignalMode = 'fft' | 'cloud' | 'ai';

interface SignalCardProps {
  location: string;
  lang: Lang;
}

const MODES: Record<
  SignalMode,
  {
    label: string;
    metricEn: string;
    metricPt: string;
    sub: string;
    color: string;
    secondary: string;
  }
> = {
  fft: {
    label: 'FFT · Tremor',
    metricEn: '4–6 Hz Band · ESP32',
    metricPt: 'Banda 4–6 Hz · ESP32',
    sub: 'ParkinsonWatch · CBEB 2026',
    color: '#A855F7',
    secondary: '#38BDF8',
  },
  cloud: {
    label: 'Cloud Run',
    metricEn: 'DEV / PROD · GCP',
    metricPt: 'DEV / PROD · GCP',
    sub: 'DriveArena · NestJS + R2',
    color: '#38BDF8',
    secondary: '#A855F7',
  },
  ai: {
    label: 'AI Pipeline',
    metricEn: 'RAG · Tool Calling',
    metricPt: 'RAG · Tool Calling',
    sub: 'SiDi Manaus · AWS Automation',
    color: '#C084FC',
    secondary: '#38BDF8',
  },
};

export function SignalCard({ location, lang }: SignalCardProps) {
  const [mode, setMode] = useState<SignalMode>('fft');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ active: false, x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Subtle oscilloscope grid
      ctx.strokeStyle = 'rgba(59, 30, 109, 0.32)';
      ctx.lineWidth = 1;
      for (let x = 24; x < width; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      const cfg = MODES[mode];
      const mid = height / 2;
      const boost = pointerRef.current.active ? 1 + (0.5 - pointerRef.current.y) * 0.7 : 1;
      const freqShift = pointerRef.current.active ? (pointerRef.current.x - 0.5) * 2.2 : 0;

      // Secondary ghost wave
      ctx.beginPath();
      ctx.strokeStyle = cfg.secondary + '44';
      ctx.lineWidth = 1.5;
      for (let x = 0; x <= width; x += 3) {
        const t = x / width;
        const y =
          mid +
          Math.sin(t * 14 - phase * 1.15) * (height * 0.14) * boost +
          Math.cos(t * 6 + phase * 0.7) * (height * 0.08);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Primary signal wave
      ctx.beginPath();
      ctx.strokeStyle = cfg.color;
      ctx.lineWidth = 2.4;
      ctx.shadowColor = cfg.color;
      ctx.shadowBlur = 10;

      let lastY = mid;
      for (let x = 0; x <= width; x += 2) {
        const t = x / width;
        let y = mid;
        if (mode === 'fft') {
          const env = Math.sin(t * Math.PI);
          y =
            mid +
            (Math.sin(t * (26 + freqShift * 6) - phase * 2.2) * 0.55 +
              Math.sin(t * 11 - phase * 1.3) * 0.35 +
              Math.cos(t * 42 - phase * 3.1) * 0.14) *
              (height * 0.34) *
              (0.35 + env * 0.65) *
              boost;
        } else if (mode === 'cloud') {
          const pulse = Math.pow(Math.max(0, Math.sin(t * (12 + freqShift * 2) - phase * 1.6)), 6);
          const pulse2 = Math.pow(Math.max(0, Math.sin(t * 12 - phase * 1.6 + 1.8)), 8);
          y = mid - (pulse * height * 0.36 - pulse2 * height * 0.2) * boost;
        } else {
          y =
            mid +
            Math.sin(t * (16 + freqShift * 4) - phase * 1.8) *
              Math.cos(t * 5 + phase * 0.6) *
              (height * 0.34) *
              boost;
        }
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        lastY = y;
      }
      ctx.stroke();

      // Glowing live head dot
      ctx.shadowBlur = 14;
      ctx.shadowColor = cfg.secondary;
      ctx.fillStyle = cfg.secondary;
      ctx.beginPath();
      ctx.arc(width - 4, lastY, 3.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      if (!reduced) {
        phase += 0.045;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [mode]);

  const active = MODES[mode];

  return (
    <div className="relative rounded-2xl border border-[#3B1E6D] bg-gradient-to-br from-[#161124] via-[#130E22] to-[#0D1726] p-5 shadow-2xl shadow-purple-950/35 overflow-hidden">
      <div className="pointer-events-none absolute -top-12 -right-10 h-36 w-36 rounded-full bg-[#A855F7]/20 blur-3xl anim-glow" />
      <div className="pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-[#38BDF8]/15 blur-3xl anim-glow" />

      <div className="relative flex items-center justify-between pb-3 border-b border-[#3B1E6D]/60 gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#A855F7]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3B1E6D]" />
        </div>
        <div className="flex items-center gap-1 font-mono text-[10px]">
          {(Object.keys(MODES) as SignalMode[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                mode === key
                  ? 'bg-[#A855F7] text-white font-semibold'
                  : 'text-[#94A3B8] hover:text-white hover:bg-[#1F1536]'
              }`}
            >
              {MODES[key].label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="relative my-4 rounded-xl border border-[#3B1E6D]/70 bg-[#090710]/85 p-2 cursor-crosshair"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            active: true,
            x: (e.clientX - rect.left) / rect.width,
            y: (e.clientY - rect.top) / rect.height,
          };
        }}
        onMouseLeave={() => {
          pointerRef.current.active = false;
        }}
        title={lang === 'pt' ? 'Mova o mouse para modular o sinal' : 'Move cursor to modulate signal'}
      >
        <canvas ref={canvasRef} className="w-full h-28 block" />
        <div className="mt-1 flex items-center justify-between px-1.5 font-mono text-[10px] text-[#64748B]">
          <span>{active.sub}</span>
          <span className="text-[#38BDF8]">{lang === 'pt' ? active.metricPt : active.metricEn}</span>
        </div>
      </div>

      <div className="relative grid grid-cols-2 gap-2.5 font-mono text-xs">
        <div className="rounded-lg border border-[#3B1E6D]/70 bg-[#0F0B1A] px-3 py-2">
          <div className="text-[10px] uppercase text-[#64748B]">Cloud &amp; Stack</div>
          <div className="text-[#D8B4FE] mt-0.5">AWS · GCP · NestJS</div>
        </div>
        <div className="rounded-lg border border-[#3B1E6D]/70 bg-[#0F0B1A] px-3 py-2">
          <div className="text-[10px] uppercase text-[#64748B]">Base</div>
          <div className="text-[#38BDF8] mt-0.5 truncate">{location}</div>
        </div>
      </div>
    </div>
  );
}
