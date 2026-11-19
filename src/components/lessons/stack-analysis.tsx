import type { LessonDefinition } from "@/types/lesson";

export function StackAnalysis({ lesson }: { lesson: LessonDefinition }) {
  return (
    <section id="analysis" className="lesson-section">
      <div className="eyebrow">05 / Go a little deeper</div>
      <h2>Only the top needs to move.</h2>
      <div className="analysis-copy">
        <p>
          A fixed array with a top index can push, pop, and peek in O(1) time.
          Each operation touches only the top slot and at most updates the
          index. Storage is O(n) for n slots. A growing array may occasionally
          copy its contents when it runs out of space, making push amortized
          O(1).
        </p>
        <p>
          This simulator makes a fresh array for successful pushes and pops so
          React can render each new state. Those copies take O(n) time; peek
          only reads the last item. The six-card limit makes overflow easy to
          try.
        </p>
        <h3>One way to implement it</h3>
        <pre className="worked-example" style={{ whiteSpace: "pre-wrap" }}>
          <code>{lesson.algorithm?.pseudocode.join("\n")}</code>
        </pre>
      </div>
    </section>
  );
}
