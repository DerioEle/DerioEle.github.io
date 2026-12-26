export function SignalCard({ location }: { location: string }) {
  return (
    <div className="relative rounded-2xl border border-[#3B1E6D] bg-gradient-to-br from-[#161124] via-[#130E22] to-[#0D1726] p-5 shadow-2xl shadow-purple-950/30 overflow-hidden">
      <div className="pointer-events-none absolute -top-12 -right-10 h-36 w-36 rounded-full bg-[#A855F7]/20 blur-3xl anim-glow" />
      <div className="pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-[#38BDF8]/15 blur-3xl anim-glow" />

      <div className="relative flex items-center justify-between pb-3 border-b border-[#3B1E6D]/60">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#A855F7]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3B1E6D]" />
        </div>
        <span className="font-mono text-[11px] tracking-wider text-[#94A3B8]">SYS // TELEMETRY</span>
      </div>

      <div className="relative my-4 rounded-xl border border-[#3B1E6D]/70 bg-[#090710]/80 p-3">
        <svg viewBox="0 0 320 96" fill="none" className="w-full h-24">
          <line x1="8" y1="48" x2="312" y2="48" stroke="#3B1E6D" strokeOpacity="0.45" strokeDasharray="4 4" />
          <path
            className="anim-trace"
            d="M10 48 L56 48 L72 22 L88 74 L106 14 L124 68 L140 36 L156 48 L210 48 L224 30 L238 62 L252 48 L306 48"
            stroke="#A855F7"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="306" cy="48" r="4" fill="#38BDF8" />
        </svg>
      </div>

      <div className="relative grid grid-cols-2 gap-2.5 font-mono text-xs">
        <div className="rounded-lg border border-[#3B1E6D]/70 bg-[#0F0B1A] px-3 py-2">
          <div className="text-[10px] uppercase text-[#64748B]">Stack</div>
          <div className="text-[#D8B4FE] mt-0.5">AWS · NestJS · C++</div>
        </div>
        <div className="rounded-lg border border-[#3B1E6D]/70 bg-[#0F0B1A] px-3 py-2">
          <div className="text-[10px] uppercase text-[#64748B]">Base</div>
          <div className="text-[#38BDF8] mt-0.5 truncate">{location}</div>
        </div>
      </div>
    </div>
  );
}
