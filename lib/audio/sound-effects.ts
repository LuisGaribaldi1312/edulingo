"use client";

const SOUND_PREF_KEY = "edulingo_sound_enabled_v1";

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === "suspended") {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const raw = window.localStorage.getItem(SOUND_PREF_KEY);
    return raw === null ? true : raw === "true";
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SOUND_PREF_KEY, String(enabled));
  } catch {
    // Ignorar en modo privado restringido
  }
}

function playTone(
  ctx: AudioContext,
  frequency: number,
  startOffsetSec: number,
  durationSec: number,
  type: OscillatorType = "sine",
  peakGain = 0.14
): void {
  const now = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

/**
 * Sonido alegre breve al responder correctamente un ejercicio.
 */
export function playCorrectSound(): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 523.25, 0, 0.12, "triangle", 0.13); // C5
  playTone(ctx, 659.25, 0.09, 0.18, "triangle", 0.15); // E5
}

/**
 * Tono suave descendente al cometer un error.
 */
export function playIncorrectSound(): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 240, 0, 0.14, "sawtooth", 0.07);
  playTone(ctx, 185, 0.12, 0.2, "sawtooth", 0.07);
}

/**
 * Campana ascendente al iluminar cada estrella (1, 2 o 3).
 */
export function playStarIlluminateSound(starIndex: 1 | 2 | 3): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const freqByStar: Record<1 | 2 | 3, number> = {
    1: 587.33, // D5
    2: 783.99, // G5
    3: 1046.5, // C6
  };
  playTone(ctx, freqByStar[starIndex], 0, 0.24, "sine", 0.16);
}

/**
 * Fanfarria musical al terminar una lección + confirmación hablada en español
 * indicando cuántas estrellas obtuvo el estudiante.
 */
export function playLessonCompleteAudio(
  starsEarned: number,
  lessonTitle?: string
): void {
  if (!isSoundEnabled()) return;

  const ctx = getAudioContext();
  if (ctx) {
    // Acorde ascendente de victoria
    playTone(ctx, 523.25, 0.0, 0.16, "triangle", 0.14); // C5
    playTone(ctx, 659.25, 0.11, 0.16, "triangle", 0.14); // E5
    playTone(ctx, 783.99, 0.22, 0.18, "triangle", 0.15); // G5
    if (starsEarned >= 2) {
      playTone(ctx, 1046.5, 0.34, 0.32, "sine", 0.18); // C6
    }
    if (starsEarned >= 3) {
      playTone(ctx, 1318.51, 0.48, 0.38, "sine", 0.16); // E6
    }
  }

  speakStarsConfirmation(starsEarned, lessonTitle);
}

/**
 * Confirmación por voz en español anunciando el fin de la lección y las estrellas logradas.
 */
export function speakStarsConfirmation(
  starsEarned: number,
  lessonTitle?: string
): void {
  if (!isSoundEnabled()) return;
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

  try {
    window.speechSynthesis.cancel();

    const starPhrase =
      starsEarned === 3
        ? "¡Excelente! Completaste todos los ejercicios y obtuviste tres estrellas."
        : starsEarned === 2
        ? "¡Muy bien! Terminaste la lección y obtuviste dos estrellas."
        : starsEarned === 1
        ? "¡Lección terminada! Obtuviste una estrella. Sigue practicando para llegar a tres."
        : "Lección terminada.";

    const fullText = lessonTitle
      ? `Lección ${lessonTitle} finalizada. ${starPhrase}`
      : starPhrase;

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = "es-MX";
    utterance.rate = 1.02;
    utterance.pitch = 1.05;
    utterance.volume = 0.9;

    const voices = window.speechSynthesis.getVoices();
    const spanishVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith("es-mx")) ??
      voices.find((v) => v.lang.toLowerCase().startsWith("es"));
    if (spanishVoice) {
      utterance.voice = spanishVoice;
    }

    // Pequeño retardo para no pisar la fanfarria inicial
    window.setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 550);
  } catch {
    // Algunos navegadores bloquean síntesis de voz sin interacción previa
  }
}
