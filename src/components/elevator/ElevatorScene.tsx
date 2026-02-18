"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FloorCounter from "./FloorCounter";
import DoorAnimation from "./DoorAnimation";

gsap.registerPlugin(ScrollTrigger);

export default function ElevatorScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [doorOpen, setDoorOpen] = useState(0);
  const [flickering, setFlickering] = useState(false);
  const [blackout, setBlackout] = useState(false);
  const [doorsInitiallyOpen, setDoorsInitiallyOpen] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // Main elevator descent timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;

          // Phase 1: Doors close (0 - 0.08)
          if (p < 0.08) {
            setDoorsInitiallyOpen(true);
            setDoorOpen(1 - p / 0.08); // close from open
            setProgress(0);
            setFlickering(false);
            setBlackout(false);
          }
          // Phase 2: Descent (0.08 - 0.82)
          else if (p < 0.82) {
            setDoorsInitiallyOpen(false);
            setDoorOpen(0);
            const descentProgress = (p - 0.08) / 0.74;
            setProgress(descentProgress);

            // Flicker at certain thresholds
            const floorProgress = descentProgress * 5;
            const isAtFloorTransition =
              floorProgress % 1 < 0.15 && floorProgress > 0.5;
            setFlickering(isAtFloorTransition);
            setBlackout(false);
          }
          // Phase 3: Final flicker + blackout (0.82 - 0.90)
          else if (p < 0.9) {
            setProgress(1);
            setFlickering(true);
            setDoorOpen(0);
            setBlackout(false);
          }
          // Phase 4: Blackout (0.90 - 0.93)
          else if (p < 0.93) {
            setFlickering(false);
            setBlackout(true);
            setDoorOpen(0);
          }
          // Phase 5: Doors open (0.93 - 1.0)
          else {
            setBlackout(false);
            setFlickering(false);
            const doorProgress = (p - 0.93) / 0.07;
            setDoorOpen(Math.min(doorProgress, 1));
            setProgress(1);
          }
        },
      },
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === containerRef.current) {
          st.kill();
        }
      });
    };
  }, []);

  return (
    <div ref={containerRef} className="h-[400vh] relative">
      <div className="h-screen w-full flex items-center justify-center relative overflow-hidden">
        {/* Elevator interior */}
        <div
          className={`absolute inset-0 transition-colors duration-100 ${
            blackout
              ? "bg-black"
              : "bg-gradient-to-b from-[#1A1A1A] to-[#111]"
          }`}
        >
          {/* Fluorescent light bar */}
          {!blackout && (
            <div
              className={`absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-lumon-fluorescent ${
                flickering ? "flicker-intense" : "flicker"
              }`}
              style={{
                boxShadow: "0 0 40px 10px rgba(240, 240, 232, 0.08)",
              }}
            />
          )}

          {/* Elevator back wall texture */}
          {!blackout && (
            <div className="absolute inset-0 opacity-5">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent, transparent 100px, rgba(255,255,255,0.03) 100px, rgba(255,255,255,0.03) 101px)",
                }}
              />
            </div>
          )}
        </div>

        {/* Floor counter */}
        {!blackout && (
          <div className="absolute top-8 left-1/2 -translate-x-1/2 z-30">
            <FloorCounter progress={progress} />
          </div>
        )}

        {/* Center message during descent */}
        {!blackout && progress > 0 && doorOpen < 0.5 && !doorsInitiallyOpen && (
          <div className="relative z-30 text-center">
            <p className="font-mono text-xs tracking-[6px] text-lumon-gray/60 uppercase">
              Descending
            </p>
          </div>
        )}

        {/* Doors */}
        <DoorAnimation openProgress={doorsInitiallyOpen ? doorOpen : doorOpen} />

        {/* Blackout overlay */}
        {blackout && <div className="absolute inset-0 bg-black z-40" />}
      </div>
    </div>
  );
}
