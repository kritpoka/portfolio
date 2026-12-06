// The resume preview lives once in the root layout; anything can open it with this event.
export const OPEN_RESUME_EVENT = "kp:open-resume";

export function openResume(location: string) {
  window.dispatchEvent(new CustomEvent(OPEN_RESUME_EVENT, { detail: { location } }));
}
