import { BOSS_KEY, freshBoss, parseBoss, type BossSave } from "./mission";
export function createBossStore() {
  let snapshot = {
    save: freshBoss(),
    status: "loading" as "loading" | "saved" | "memory",
  };
  const server = snapshot;
  const listeners = new Set<() => void>();
  function emit() {
    listeners.forEach((l) => l());
  }
  return {
    subscribe: (l: () => void) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
    getSnapshot: () => snapshot,
    getServerSnapshot: () => server,
    load() {
      if (snapshot.status !== "loading") return;
      try {
        snapshot = {
          save: parseBoss(localStorage.getItem(BOSS_KEY)),
          status: "saved",
        };
      } catch {
        snapshot = { save: freshBoss(), status: "memory" };
      }
      emit();
    },
    write(save: BossSave) {
      let status = snapshot.status;
      try {
        localStorage.setItem(BOSS_KEY, JSON.stringify(save));
        status = "saved";
      } catch {
        status = "memory";
      }
      snapshot = { save, status };
      emit();
    },
  };
}
