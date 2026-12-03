import React from 'react';

const stages = [
  'Gathering your files',
  'Packing the delivery',
  'Courier on the move',
  'Safely delivered'
];

export default function TransferJourney({ progress = 0, isCompleted, isPaused }) {
  const stage = isCompleted ? 3 : progress < 3 ? 0 : progress < 15 ? 1 : 2;
  const journeyProgress = Math.min(100, Math.max(0, Number(progress) || 0));
  const vehiclePosition = 5 + journeyProgress * 0.7;

  return (
    <section className="mb-6 overflow-hidden rounded-2xl border border-[#dbeaf6] bg-[#e3f2ff]">
      <div className="relative h-52 overflow-hidden bg-gradient-to-b from-[#dff0ff] to-[#f7fbff] sm:h-60">
        <div className="absolute inset-x-0 bottom-[27%] h-12 bg-[#d5e7f4]" />
        <div className="absolute inset-x-[5%] bottom-[28%] h-3 rounded-full bg-[#61778b]">
          <div
            className="h-full rounded-full bg-[#1684d4] transition-[width] duration-300"
            style={{ width: `${journeyProgress}%` }}
          />
        </div>
        <div
          className="absolute bottom-[30%] z-10 -translate-x-1/2 transition-[left] duration-300"
          style={{ left: `${vehiclePosition}%` }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 84 54" className="h-12 w-[74px] drop-shadow-md">
            <path d="M8 16h43l13 13h9a5 5 0 0 1 5 5v8H6V21a5 5 0 0 1 2-5Z" fill="#0878d5" />
            <path d="M53 20h-13v11h24Z" fill="#dff3ff" />
            <path d="M10 22h25v9H10Z" fill="#dff3ff" />
            <circle cx="23" cy="43" r="7" fill="#26364a" />
            <circle cx="23" cy="43" r="3" fill="#dceaf5" />
            <circle cx="63" cy="43" r="7" fill="#26364a" />
            <circle cx="63" cy="43" r="3" fill="#dceaf5" />
            <path d="M77 34h3v7h-3Z" fill="#fff4c2" />
          </svg>
        </div>
        <div className="absolute bottom-[29%] right-[4%] z-10" aria-hidden="true">
          <svg viewBox="0 0 62 76" className="h-[68px] w-14">
            <path d="M7 32 31 12l24 20v38H7Z" fill="#fffaf0" stroke="#d7e5ef" strokeWidth="2" />
            <path d="M3 33 31 9l28 24-4 5L31 17 7 38Z" fill="#ef8e72" />
            <path d="M25 49h13v21H25Z" fill="#7abbdc" />
            <path d="M13 40h8v9h-8Z" fill="#a8d8ee" />
            <path d="M42 40h8v9h-8Z" fill="#a8d8ee" />
          </svg>
        </div>
        <div className="absolute left-[6%] top-[16%] h-8 w-16 rounded-full bg-white/80 blur-[1px]" />
        <div className="absolute right-[25%] top-[11%] h-6 w-12 rounded-full bg-white/80 blur-[1px]" />
      </div>
      <div className="border-t border-[#d5e8f7] bg-white/80 px-4 py-3 text-center" aria-live="polite">
        <p className="text-sm font-bold text-[#145b91]">
          {isPaused ? 'Transfer paused' : stages[stage]}
        </p>
        <div className="mt-2 flex justify-center gap-1.5" aria-label={`Transfer journey stage ${stage + 1} of 4`}>
          {stages.map((label, index) => (
            <span
              key={label}
              className={`h-1.5 w-8 rounded-full ${index <= stage ? 'bg-[#1684d4]' : 'bg-[#dce7f0]'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
