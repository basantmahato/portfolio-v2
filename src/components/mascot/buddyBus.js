// Tiny event bus so any section can make Bit say something.
const EVENT = 'bit:say';

export function say(text, ms = 2600) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { text, ms } }));
}

export function onSay(handler) {
  const fn = (e) => handler(e.detail);
  window.addEventListener(EVENT, fn);
  return () => window.removeEventListener(EVENT, fn);
}

const LAUNCH = 'bit:launch';
export function launch() {
  window.dispatchEvent(new Event(LAUNCH));
}
export function onLaunch(handler) {
  window.addEventListener(LAUNCH, handler);
  return () => window.removeEventListener(LAUNCH, handler);
}
