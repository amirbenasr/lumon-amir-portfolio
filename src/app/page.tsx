"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { initLenis, destroyLenis } from "@/lib/lenis";
import AboveGround from "@/components/AboveGround";
import ElevatorScene from "@/components/elevator/ElevatorScene";
import WelcomeMessage from "@/components/corridor/WelcomeMessage";
import ActiveAssignments from "@/components/sections/ActiveAssignments";
import PersonnelFile from "@/components/sections/PersonnelFile";
import Contact from "@/components/sections/Contact";
import InnieNav from "@/components/layout/InnieNav";
import ExitElevator from "@/components/layout/ExitElevator";

// Dynamic import for Three.js (avoid SSR)
const CorridorScene = dynamic(
  () => import("@/components/corridor/CorridorScene"),
  { ssr: false }
);

export default function Home() {
  useEffect(() => {
    const lenis = initLenis();
    return () => {
      destroyLenis();
    };
  }, []);

  return (
    <main>
      {/* ACT 1 — Above Ground (Outtie World) */}
      <AboveGround />

      {/* ACT 2 — The Descent */}
      <ElevatorScene />

      {/* ACT 3 — The Work Floor (Innie World) */}
      <CorridorScene />
      <WelcomeMessage />

      {/* Sticky nav for portfolio sections */}
      <InnieNav />

      {/* ACT 4 — Portfolio Sections */}
      <ActiveAssignments />
      <PersonnelFile />
      <Contact />

      {/* ACT 5 — The Exit */}
      <ExitElevator />
    </main>
  );
}
