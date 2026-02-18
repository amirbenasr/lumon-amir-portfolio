"use client";

interface DoorAnimationProps {
  openProgress: number; // 0 = closed, 1 = fully open
}

export default function DoorAnimation({ openProgress }: DoorAnimationProps) {
  const translateX = openProgress * 100;

  return (
    <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
      {/* Left door */}
      <div
        className="elevator-door absolute top-0 left-0 w-1/2 h-full"
        style={{ transform: `translateX(-${translateX}%)` }}
      >
        {/* Door handle */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 w-1 h-20 bg-[#3A3A3A] rounded-full" />
      </div>

      {/* Right door */}
      <div
        className="elevator-door absolute top-0 right-0 w-1/2 h-full"
        style={{ transform: `translateX(${translateX}%)` }}
      >
        {/* Door handle */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 w-1 h-20 bg-[#3A3A3A] rounded-full" />
      </div>

      {/* Door gap line (center) */}
      {openProgress < 0.05 && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-full bg-[#111]" />
      )}

      {/* Door frame */}
      <div className="absolute inset-0 border-[3px] border-[#2A2A2A] pointer-events-none" />
    </div>
  );
}
