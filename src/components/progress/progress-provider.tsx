"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { type ProgressSpec, type ActivityResult } from "@/lib/progress/model";
import { createProgressStore } from "@/lib/progress/store";
type Store = ReturnType<typeof createProgressStore>;
const ProgressContext = createContext<Store | null>(null);
export function ProgressProvider({
  specs,
  children,
}: {
  specs: readonly ProgressSpec[];
  children: ReactNode;
}) {
  const [store] = useState(() => createProgressStore(specs));
  return (
    <ProgressContext.Provider value={store}>
      {children}
    </ProgressContext.Provider>
  );
}
export function useProgress() {
  const store = useContext(ProgressContext);
  if (!store) throw new Error("ProgressProvider is required");
  return {
    ...useSyncExternalStore(
      store.subscribe,
      store.getSnapshot,
      store.getServerSnapshot,
    ),
    store,
  };
}
const ActivityContext = createContext<{ slug: string; id: string } | null>(
  null,
);
export function ActivityScope({
  slug,
  id,
  children,
}: {
  slug: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <ActivityContext.Provider value={{ slug, id }}>
      {children}
    </ActivityContext.Provider>
  );
}
export function useActivity() {
  const activity = useContext(ActivityContext);
  const progress = useProgress();
  return {
    ...progress,
    saved: activity
      ? progress.data.lessons[activity.slug]?.activities[activity.id]
      : undefined,
    record: (result: ActivityResult) => {
      if (activity) progress.store.result(activity.slug, activity.id, result);
    },
  };
}
export function LessonVisit({ slug }: { slug: string }) {
  const { store } = useProgress();
  useEffect(() => store.visit(slug), [slug, store]);
  return null;
}
