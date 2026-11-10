import type { LessonDefinition } from "@/types/lesson";
export function InsertionSortAnalysis({
  lesson,
}: {
  lesson: LessonDefinition;
}) {
  const algorithm = lesson.algorithm;
  return (
    <>
      {algorithm && (
        <section id="analysis" className="lesson-section">
          <div className="eyebrow">05 / Go a little deeper</div>
          <h2>The work behind the steps.</h2>
          <div className="complexity-grid">
            <div>
              <span>Best case</span>
              <strong>{algorithm.time.best}</strong>
              <p>Already sorted: one comparison per key, no shifts.</p>
            </div>
            <div>
              <span>Average & worst case</span>
              <strong>{algorithm.time.worst}</strong>
              <p>Disordered values may shift across the growing prefix.</p>
            </div>
            <div>
              <span>Auxiliary space</span>
              <strong>O(1)</strong>
              <p>For the in-place algorithm: hold one key and a few indices.</p>
            </div>
          </div>
          <div className="analysis-copy">
            <h3>Count actions, not milliseconds</h3>
            <p>
              One value-to-key comparison counts as one comparison, whether its
              answer is true or false. A rightward copy counts as one shift.
              Loop checks and the final key write are not included. These counts
              explain the work; they are not timing benchmarks.
            </p>
            <h3>Why the algorithm works</h3>
            <p>
              The prefix starts sorted with at most one value. Each pass inserts
              the next key in order and grows that prefix by one. When every
              value is in the prefix, the whole array is sorted. Comparing with{" "}
              <code>&gt;</code>, rather than <code>≥</code>, leaves equal values
              in their original relative order: the sort is stable.
            </p>
            <h3>When would you choose it?</h3>
            <ul>
              {algorithm.tradeOffs.map((tradeOff) => (
                <li key={tradeOff}>{tradeOff}</li>
              ))}
            </ul>
            <h3>The teaching tool has its own cost</h3>
            <p>
              This player copies the input and stores a full array snapshot for
              every event so you can rewind. With O(n) events in the best case
              and O(n²) in the worst, copying n values per event gives O(n²)
              best-case and O(n³) worst-case trace-generation time and stored
              space. That is different from the O(1) auxiliary space of the
              underlying in-place sort. Inputs are capped at 32 values, at most
              1,056 snapshots.
            </p>
            <h3>Try the edge cases</h3>
            <p>
              {algorithm.edgeCases.join("; ")}. What changes in the comparison
              and shift counts?
            </p>
          </div>
        </section>
      )}
    </>
  );
}
