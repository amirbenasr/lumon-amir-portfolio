let audio: HTMLAudioElement | null = null;
let isPlaying = false;
let fadeInterval: ReturnType<typeof setInterval> | null = null;

export function startAudio() {
  if (isPlaying) return;

  if (!audio) {
    audio = new Audio("/audio/severance-theme.mp3");
    audio.loop = true;
    audio.volume = 0;
  }

  audio.play().then(() => {
    isPlaying = true;
    // Fade in over 2 seconds
    fade(0, 0.5, 2000);
  }).catch(() => {
    // Autoplay blocked — browser requires user gesture first
  });
}

export function stopAudio() {
  if (!isPlaying || !audio) return;

  fade(audio.volume, 0, 1500, () => {
    audio?.pause();
    if (audio) audio.currentTime = 0;
    isPlaying = false;
  });
}

export function setAudioVolume(volume: number) {
  if (!audio || !isPlaying) return;
  const clamped = Math.max(0, Math.min(1, volume * 0.5));
  audio.volume = clamped;
}

export function isAudioPlaying() {
  return isPlaying;
}

function fade(from: number, to: number, duration: number, onDone?: () => void) {
  if (!audio) return;
  if (fadeInterval) clearInterval(fadeInterval);

  const steps = 30;
  const stepTime = duration / steps;
  const diff = (to - from) / steps;
  let current = from;
  let step = 0;

  fadeInterval = setInterval(() => {
    step++;
    current += diff;
    if (audio) audio.volume = Math.max(0, Math.min(1, current));
    if (step >= steps) {
      if (fadeInterval) clearInterval(fadeInterval);
      fadeInterval = null;
      if (audio) audio.volume = Math.max(0, Math.min(1, to));
      onDone?.();
    }
  }, stepTime);
}
