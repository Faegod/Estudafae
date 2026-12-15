import { useSyncExternalStore } from "react";
import { key, decode, empty, type Progress } from "./lib";
let state = empty;
function load() {
  try {
    const s = localStorage.getItem(key);
    state = s ? decode(s) : empty;
  } catch {
    warn();
  }
}
function warn() {
  document.documentElement.dataset.storage = "error";
}
const emit = () => window.dispatchEvent(new Event("progress-update"));
if (typeof window !== "undefined") {
  load();
  window.addEventListener("storage", (e) => {
    if (!e.key || e.key === key) {
      load();
      emit();
    }
  });
}
export function save(change: Partial<Progress>) {
  state = { ...state, ...change };
  try {
    localStorage.setItem(key, JSON.stringify(state));
    delete document.documentElement.dataset.storage;
  } catch {
    warn();
  }
  emit();
}
function subscribe(cb: () => void) {
  window.addEventListener("progress-update", cb);
  return () => window.removeEventListener("progress-update", cb);
}
export const useProgress = () =>
  useSyncExternalStore(
    subscribe,
    () => state,
    () => empty,
  );
export function toggle(list: string[], id: string) {
  return list.includes(id) ? list.filter((v) => v !== id) : [...list, id];
}

// O HTML estático já permite leitura, mas ações locais dependem da hidratação.
export const useReady = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
