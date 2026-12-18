import type { JSX } from 'react';

const HeroVisual = (): JSX.Element => {
  return (
    <div className="relative hidden h-[320px] w-[320px] shrink-0 items-center justify-center lg:flex">
      <div className="absolute h-[300px] w-[300px] animate-[orbit-spin_40s_linear_infinite] rounded-full border border-dashed border-brand/30" />

      <span className="absolute h-[140px] w-[140px] animate-[radar-ping_3s_ease-out_infinite] rounded-full border border-brand/50" />
      <span className="absolute h-[140px] w-[140px] animate-[radar-ping_3s_ease-out_infinite] rounded-full border border-brand/50 [animation-delay:1s]" />
      <span className="absolute h-[140px] w-[140px] animate-[radar-ping_3s_ease-out_infinite] rounded-full border border-brand/50 [animation-delay:2s]" />

      <div className="absolute h-[160px] w-[160px] animate-[glow-pulse_4s_ease-in-out_infinite] rounded-full bg-brand/30 blur-3xl" />

      <div className="absolute h-[220px] w-[220px] animate-[orbit-spin_14s_linear_infinite]">
        <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_10px_3px_rgba(255,0,79,0.6)]" />
      </div>
      <div className="absolute h-[260px] w-[260px] animate-[orbit-spin_20s_linear_infinite_reverse]">
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.5)]" />
      </div>
      <div className="absolute h-[180px] w-[180px] animate-[orbit-spin_9s_linear_infinite]">
        <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-brand/80" />
      </div>

      <span className="absolute left-[6%] top-[18%] animate-[float_6s_ease-in-out_infinite] text-[22px] font-bold text-brand/70">
        {'{'}
      </span>
      <span className="absolute right-[8%] top-[28%] animate-[float_7s_ease-in-out_infinite] text-[20px] font-bold text-white/60 [animation-delay:1.2s]">
        {'</>'}
      </span>
      <span className="absolute bottom-[16%] left-[14%] animate-[float_5s_ease-in-out_infinite] text-[18px] font-bold text-brand/60 [animation-delay:0.6s]">
        {'}'}
      </span>
      <span className="absolute bottom-[22%] right-[10%] animate-[float_8s_ease-in-out_infinite] text-[18px] font-bold text-white/50 [animation-delay:2s]">
        ;
      </span>

      <div className="relative flex h-[84px] w-[84px] items-center justify-center rounded-full border border-brand/40 bg-black/40 backdrop-blur-sm">
        <svg viewBox="0 0 120 120" className="h-[46px] w-[46px]">
          <path d="M46 34 L20 60 L46 86" fill="none" stroke="#ff004f" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M74 34 L100 60 L74 86" fill="none" stroke="#ff004f" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="68" y1="28" x2="52" y2="92" stroke="#ff004f" strokeWidth="8" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};

export default HeroVisual;