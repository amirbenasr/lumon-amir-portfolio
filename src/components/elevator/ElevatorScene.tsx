"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FloorCounter from "./FloorCounter";
import DoorAnimation from "./DoorAnimation";
import { startAudio, stopAudio, setAudioVolume } from "@/lib/audio";

gsap.registerPlugin(ScrollTrigger);

export default function ElevatorScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [doorOpen, setDoorOpen] = useState(0);
  const [flickering, setFlickering] = useState(false);
  const [blackout, setBlackout] = useState(false);
  const [doorsInitiallyOpen, setDoorsInitiallyOpen] = useState(false);
  const [sceneComplete, setSceneComplete] = useState(false);
  const audioStartedRef = useRef(false);

  const handleAudioStart = useCallback(() => {
    if (!audioStartedRef.current) {
      audioStartedRef.current = true;
      startAudio();
    }
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;

          // Start audio on first scroll into elevator
          if (p > 0.01) {
            handleAudioStart();
            setAudioVolume(Math.min(p * 3, 1));
          }

          // Phase 1: Doors close (0 - 0.08)
          if (p < 0.08) {
            setDoorsInitiallyOpen(true);
            setDoorOpen(1 - p / 0.08);
            setProgress(0);
            setFlickering(false);
            setBlackout(false);
            setSceneComplete(false);
          }
          // Phase 2: Descent (0.08 - 0.82)
          else if (p < 0.82) {
            setDoorsInitiallyOpen(false);
            setDoorOpen(0);
            const descentProgress = (p - 0.08) / 0.74;
            setProgress(descentProgress);

            const floorProgress = descentProgress * 5;
            const isAtFloorTransition =
              floorProgress % 1 < 0.15 && floorProgress > 0.5;
            setFlickering(isAtFloorTransition);
            setBlackout(false);
            setSceneComplete(false);
          }
          // Phase 3: Final flicker + blackout (0.82 - 0.90)
          else if (p < 0.9) {
            setProgress(1);
            setFlickering(true);
            setDoorOpen(0);
            setBlackout(false);
            setSceneComplete(false);
          }
          // Phase 4: Blackout (0.90 - 0.93)
          else if (p < 0.93) {
            setFlickering(false);
            setBlackout(true);
            setDoorOpen(0);
            setSceneComplete(false);
          }
          // Phase 5: Doors open (0.93 - 1.0)
          else {
            setBlackout(false);
            setFlickering(false);
            const doorProgress = (p - 0.93) / 0.07;
            setDoorOpen(Math.min(doorProgress, 1));
            setProgress(1);
            setSceneComplete(doorProgress >= 0.8);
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

  // When scene is complete, background transitions to Lumon white
  const bgComplete = sceneComplete && !blackout;

  return (
    <div
      ref={containerRef}
      className="h-screen w-full flex items-center justify-center relative overflow-hidden transition-colors duration-500"
      style={{ backgroundColor: bgComplete ? "#F5F5F0" : "#0A0A0A" }}
    >
      {/* Behind the elevator — revealed when doors open at end */}
      <div
        className="absolute inset-0 bg-lumon-white"
        style={{
          opacity: doorOpen > 0 && !doorsInitiallyOpen ? doorOpen : 0,
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Centered elevator shaft */}
      <div className="relative w-[320px] md:w-[400px] h-[70vh] max-h-[600px] z-10">
        {/* Elevator interior */}
        <div
          className={`absolute inset-0 transition-colors duration-100 ${
            blackout
              ? "bg-black"
              : "bg-gradient-to-b from-[#2A2A2A] to-[#181818]"
          }`}
        >
          {/* Fluorescent light bar */}
          {!blackout && (
            <div
              className={`absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-lumon-fluorescent ${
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
                    "repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(255,255,255,0.05) 60px, rgba(255,255,255,0.05) 61px)",
                }}
              />
            </div>
          )}
        </div>

        {/* Floor counter */}
        {!blackout && (
          <div className="absolute top-6 left-1/2 -translate-x-1/2 z-30">
            <FloorCounter progress={progress} />
          </div>
        )}

        {/* Center message during descent */}
        {!blackout && progress > 0 && doorOpen < 0.5 && !doorsInitiallyOpen && (
          <div className="absolute inset-0 flex items-center justify-center z-30">
            <p className="font-mono text-xs tracking-[6px] text-lumon-gray/60 uppercase">
              Descending
            </p>
          </div>
        )}

        {/* Doors */}
        <DoorAnimation openProgress={doorOpen} />

        {/* Blackout overlay */}
        {blackout && <div className="absolute inset-0 bg-black z-40" />}

        {/* Elevator outer frame */}
        <div className="absolute -inset-2 border border-[#333] pointer-events-none z-10" />
        <div className="absolute -inset-3 border border-[#222] pointer-events-none z-10" />
      </div>
    </div>
  );
}
