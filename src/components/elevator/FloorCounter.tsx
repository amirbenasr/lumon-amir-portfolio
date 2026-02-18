"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const FLOORS = ["G", "B1", "B2", "B3", "B4"];

interface FloorCounterProps {
  progress: number; // 0 to 1
}

export default function FloorCounter({ progress }: FloorCounterProps) {
  const displayRef = useRef<HTMLDivElement>(null);
  const prevFloorRef = useRef(0);

  const floorIndex = Math.min(
    Math.floor(progress * FLOORS.length),
    FLOORS.length - 1
  );

  useEffect(() => {
    if (floorIndex !== prevFloorRef.current && displayRef.current) {
      gsap.fromTo(
        displayRef.current,
        { opacity: 0.3, y: -4 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
      );
      prevFloorRef.current = floorIndex;
    }
  }, [floorIndex]);

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Floor indicator housing */}
      <div className="relative bg-[#1A1A1A] border border-[#333] rounded-sm px-6 py-3 min-w-[80px]">
        {/* Indicator light */}
        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-lumon-green shadow-[0_0_8px_rgba(74,124,89,0.6)]" />

        <div
          ref={displayRef}
          className="text-center font-mono text-2xl font-bold tracking-[6px] text-lumon-accent"
        >
          {FLOORS[floorIndex]}
        </div>
      </div>

      {/* Floor dots */}
      <div className="flex gap-1.5">
        {FLOORS.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
              i <= floorIndex ? "bg-lumon-accent" : "bg-[#333]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
