import type { FlowCheckpoint } from "../lesson-flow/checkpoint";
import {
  PROGRESS_KEY,
  emptyProgress,
  parseProgress,
  visitLesson,
  saveResult,
  saveCheckpoint,
  type ProgressData,
  type ProgressSpec,
  type ActivityResult,
} from "./model";
type Snapshot = { data: ProgressData; status: "loading" | "saved" | "memory" };
/** One store per mounted app. Reads are deferred until subscription, after hydration. */
export function createProgressStore(specs: readonly ProgressSpec[]) {
  const initial: Snapshot = { data: emptyProgress(), status: "loading" };
  let snapshot = initial;
  const listeners = new Set<() => void>();
  let listening = false;
  const emit = () => listeners.forEach((fn) => fn());
  function read() {
    try {
      snapshot = {
        data: parseProgress(window.localStorage.getItem(PROGRESS_KEY), specs),
        status: "saved",
      };
    } catch {
      snapshot = { data: snapshot.data, status: "memory" };
    }
  }
  function external(e: StorageEvent) {
    if (e.key === PROGRESS_KEY || e.key === null) {
      read();
      emit();
    }
  }
  function persist(data: ProgressData, reset = false) {
    let status: Snapshot["status"] =
      snapshot.status === "memory" && !reset ? "memory" : "saved";
    try {
      if (reset) window.localStorage.removeItem(PROGRESS_KEY);
      else if (status !== "memory")
        window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
    } catch {
      status = "memory";
    }
    snapshot = { data, status };
    emit();
  }
  function update(change: (data: ProgressData) => ProgressData) {
    const previous = snapshot;
    if (snapshot.status === "loading") read();
    // Merge the most recent stored results before each write, including writes from another tab.
    if (snapshot.status === "saved") read();
    const next = change(snapshot.data);
    if (next !== snapshot.data) persist(next);
    else if (previous !== snapshot) emit();
  }
  return {
    subscribe(fn: () => void) {
      listeners.add(fn);
      if (!listening) {
        listening = true;
        if (snapshot.status !== "memory") read();
        window.addEventListener("storage", external);
        emit();
      }
      return () => {
        listeners.delete(fn);
        if (!listeners.size) {
          window.removeEventListener("storage", external);
          listening = false;
        }
      };
    },
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initial,
    visit: (slug: string) => update((d) => visitLesson(d, slug, specs)),
    result: (slug: string, id: string, r: ActivityResult) =>
      update((d) => saveResult(d, slug, id, r, specs)),
    checkpoint: (slug: string, value: FlowCheckpoint) =>
      update((d) => saveCheckpoint(d, slug, value, specs)),
    reset: () => persist(emptyProgress(), true),
  };
}
