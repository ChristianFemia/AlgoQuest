import type { LessonDefinition } from "@/types/lesson";
export function SearchMergeAnalysis({ lesson }: { lesson: LessonDefinition }) {
  const search = lesson.visualizer === "binary-search";
  const algorithm = lesson.algorithm!;
  return (
    <section id="analysis" className="lesson-section">
      <div className="eyebrow">05 / Go a little deeper</div>
      <h2>
        {search
          ? "Half the candidates, every time."
          : "A little merging at every level."}
      </h2>
      <div className="complexity-grid">
        <div>
          <span>Best case</span>
          <strong>{algorithm.time.best}</strong>
          <p>
            {search
              ? "The target matches the first midpoint."
              : "The standard implementation still splits and merges sorted input."}
          </p>
        </div>
        <div>
          <span>Worst case</span>
          <strong>{algorithm.time.worst}</strong>
          <p>
            {search
              ? "An absent target may require narrowing the whole interval."
              : "Each level merges at most n values, across O(log n) levels."}
          </p>
        </div>
        <div>
          <span>Underlying auxiliary space</span>
          <strong>{search ? "O(1)" : "O(n)"}</strong>
          <p>
            {search
              ? "Iterative bounds and one midpoint index."
              : "Temporary merge buffers; recursion depth is O(log n)."}
          </p>
        </div>
      </div>
      <div className="analysis-copy">
        <h3>
          {search
            ? "Query time versus preparing input"
            : "The recurrence behind the work"}
        </h3>
        <p>
          {search
            ? "O(log n) describes a query on sorted data. Sorting an arbitrary input first adds sorting cost. This tool checks sortedness and copies the input in O(n) before generating the trace. It does not silently sort your array or preserve an original unsorted index."
            : "For two roughly equal halves, T(n) = 2T(n/2) + O(n), with a constant-time base case. There are O(log n) levels and O(n) merging work at each level. Odd lengths give unequal halves without changing the asymptotic bound."}
        </p>
        <h3>The visualizer has extra costs</h3>
        <p>
          {search
            ? "All events share one frozen copy of the array. The trace keeps O(log n) constant-size bound/probe events. Including validation and the input copy, generation takes O(n + log n) time and storage; the underlying iterative query itself uses O(1) auxiliary space. At 32 input values, the trace has at most 14 events."
            : "The underlying sort uses O(n) working buffers. This teaching engine retains O(n log n) events, each with full-array and run/buffer snapshots up to O(n) size. Trace time and retained storage therefore have an O(n² log n) upper bound. Inputs are capped at 32 values and traces stay below 512 events. Only buffer placements and head-to-head comparisons are counted; copy-back assignments and loop checks are excluded."}
        </p>
        <h3>Assumptions and trade-offs</h3>
        <ul>
          {[...algorithm.assumptions, ...algorithm.tradeOffs].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h3>Try an edge case</h3>
        <p>{algorithm.edgeCases.join("; ")}.</p>
      </div>
    </section>
  );
}
