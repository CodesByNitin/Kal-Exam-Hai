let hasPlayedThisVisit = false;
let sharedLockInAudio: HTMLAudioElement | null = null;

/**
 * Plays the lock-in clip at most once per page load / visit.
 * Resets automatically on a full browser reload (in-memory flag).
 */
export function playLockInAudioOnce(): void {
  if (typeof window === "undefined" || hasPlayedThisVisit) return;
  hasPlayedThisVisit = true;
  try {
    if (!sharedLockInAudio) {
      sharedLockInAudio = new Audio("/lock-in-audio.mp3");
      sharedLockInAudio.preload = "auto";
    }
    sharedLockInAudio.currentTime = 0;
    void sharedLockInAudio.play().catch(() => {
      // Ignore browser autoplay rejection if audio cannot start.
    });
  } catch {
    // Ignore audio API errors on unsupported devices.
  }
}
