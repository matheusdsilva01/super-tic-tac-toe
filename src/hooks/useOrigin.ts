import { useSyncExternalStore } from "react";

export function useOrigin() {
  const origin = useSyncExternalStore(subscribe, getSnapshot, () => "");
  return origin;
}

function getSnapshot() {
  return window.location.origin;
}

function subscribe() {
  return () => {};
}
