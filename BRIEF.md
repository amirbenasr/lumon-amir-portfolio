# Portfolio Website — Project Brief
> Read this fully before writing any code. All decisions are final — do not suggest alternatives to the stack or concept.

---

## Concept

A personal portfolio website inspired by the TV series **Severance**. The experience is divided into two worlds separated by an elevator descent transition. The visitor starts above ground (the "Outtie" world) and descends into the cold corporate innie world where the actual portfolio lives.

---

## User Experience Script

### ACT 1 — Above Ground (Outtie World)
- Site loads with a warm, minimal dark landing
- Centered: owner's name + a short human subtitle (e.g. "software engineer")
- No navigation, no clutter
- Bottom of screen: elevator doors barely visible, floor indicator reads `G`
- Subtle muted prompt: *"scroll to begin"*

### ACT 2 — The Descent
- User scrolls → scroll is taken over (pinned) by Lenis + GSAP ScrollTrigger
- Elevator doors slowly slide open
- Floor counter ticks down: `G → B1 → B2 → B3 → B4`
- Subtle fluorescent light flicker between floors
- Descent lasts ~4-5 seconds, user cannot rush it
- Final flicker → half second of darkness → doors open

### ACT 3 — The Work Floor (Innie World)
- Three.js 3D corridor reveal — long hallway stretching into depth
- Lumon-style welcome message fades in: *"Welcome. Your work is mysterious and important."*
- Message fades out, portfolio interface loads in
- Scroll is released — user scrolls freely through sections below

### ACT 4 — Portfolio Sections (Single Page Scroll — Option A)
Sticky top bar acts as internal nav. Sections in order:

1. **ACTIVE ASSIGNMENTS** — Projects, presented as dossiers/cases with classified stamp aesthetic
2. **PERSONNEL FILE** — About me, styled like the break room (slightly warmer, more human)
3. **INTER-DEPARTMENTAL CONTACT** — Contact form, styled as internal Lumon communication form

### ACT 5 — The Exit (Bottom of Page)
- Elevator doors appear again
- Button: *"Return to Surface"*
- Click → elevator plays in reverse → user scrolled back to top

---

## Design System

- **Palette**: Cold whites, Lumon off-white (`#F5F5F0`), fluorescent shadow accents, deep dark for above-ground
- **Typography**: Sparse, mono or clean sans-serif — clinical feel
- **Aesthetic**: Corporate intranet, dossier documents, classified stamps, fluorescent lighting
- **Easter egg**: Waffle party progress bar hidden somewhere on the page for skill representation

---

## Tech Stack (Final — do not suggest changes)

| Tool | Purpose |
|------|---------|
| Next.js (App Router, TypeScript) | Framework |
| Tailwind CSS | Styling |
| Lenis | Smooth scroll |
| GSAP + ScrollTrigger | Scroll pinning, elevator animation sequencing |
| Three.js | 3D corridor reveal after elevator doors open |
| Framer Motion | UI micro-animations within sections |

---

## Project Structure (Suggested)

```
/app
  /page.tsx               ← root, renders scene in order
/components
  /elevator/
    ElevatorScene.tsx     ← GSAP scroll-pinned elevator animation
    FloorCounter.tsx      ← floor indicator G → B4
    DoorAnimation.tsx     ← CSS + GSAP sliding doors
  /corridor/
    CorridorScene.tsx     ← Three.js 3D corridor
    WelcomeMessage.tsx    ← Lumon welcome text
  /sections/
    ActiveAssignments.tsx ← Projects
    PersonnelFile.tsx     ← About
    Contact.tsx           ← Contact form
  /layout/
    InnieNav.tsx          ← Sticky Lumon-style top bar
    ExitElevator.tsx      ← Bottom return-to-surface
/styles
  globals.css
/lib
  lenis.ts                ← Lenis init + GSAP integration
```

---

## Build Order

Start with this sequence — get each piece working before moving to the next:

1. Basic Next.js layout with two sections (above ground + below ground placeholder)
2. Lenis setup + GSAP ScrollTrigger integration
3. Elevator doors animation (CSS + GSAP)
4. Floor counter ticking animation
5. Fluorescent flicker effect
6. Three.js corridor reveal
7. Welcome message
8. Portfolio sections (ACTIVE ASSIGNMENTS → PERSONNEL FILE → CONTACT)
9. Sticky nav
10. Exit elevator (bottom)

---

## Tone Notes

- Every label, button, form field should feel like internal Lumon corporate copy
- Keep interactions deliberate and slightly slow — discomfort is part of the experience
- The break room (PERSONNEL FILE) should be the only section with any warmth
- Do not break the fourth wall anywhere on the page
