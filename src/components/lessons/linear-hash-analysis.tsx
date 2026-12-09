import Link from "next/link";
import type { LessonDefinition } from "@/types/lesson";
export function LinearHashAnalysis({ lesson }: { lesson: LessonDefinition }) {
  const hash = lesson.visualizer === "hash-table";
  const a = lesson.algorithm!;
  return (
    <section id="analysis" className="lesson-section">
      <div className="eyebrow">05 / Go a little deeper</div>
      <h2>
        {hash
          ? "Fast lookup has conditions."
          : "Simple rules. Predictable work."}
      </h2>
      <div className="complexity-grid">
        <div>
          <span>Best case</span>
          <strong>O(1)</strong>
          <p>
            {hash
              ? "The home bucket immediately resolves the operation."
              : "The first value matches, or the list is empty."}
          </p>
        </div>
        <div>
          <span>{hash ? "Expected case" : "Worst case"}</span>
          <strong>{hash ? "O(1)" : "O(n)"}</strong>
          <p>
            {hash
              ? "Suitable distribution, constant-time hashing, and a controlled load factor are required."
              : "An absent target needs n value comparisons."}
          </p>
        </div>
        <div>
          <span>{hash ? "Worst case" : "Underlying extra space"}</span>
          <strong>{hash ? "O(n + m)" : "O(1)"}</strong>
          <p>
            {hash
              ? "Chaining can scan n keys in one bucket; probing can visit all m buckets."
              : "One index and a target; no second array is needed by the search itself."}
          </p>
        </div>
      </div>
      <div className="analysis-copy">
        <h3>
          {hash ? "What are we trading?" : "Average case needs an assumption"}
        </h3>
        <p>
          {hash
            ? "For n stored keys and m buckets, chaining uses O(m + n) storage and probing O(m). Chained lookup is expected O(1 + α), where α = n/m, under a suitable distribution. With bounded α this is expected O(1). Probing becomes expensive near full load. This fixed-capacity lab does not resize; a rejected key never becomes part of the set."
            : "If a successful target is equally likely at every position, the average is (n + 1)/2 comparisons, which is O(n). If it is absent, exactly n comparisons are required. Sortedness is not needed. For repeated searches on sorted arrays, binary search can use O(log n) probes per query."}
        </p>
        <h3>The teaching trace has extra costs</h3>
        <p>
          {hash
            ? "Every event copies the bucket array and its stored keys. For k attempted insertions, the work and retained trace storage are bounded by O((k + 1)(m + k)(m + k + 1)); this includes at most O(m + k) events per operation and O(m + k) data per snapshot. This is visualization overhead, not the cost of a normal hash-table operation. Inputs are capped at 16 keys and 11 buckets. Counts distinguish bucket visits from equality checks and exclude hashing, copying, and loop conditions."
            : "The engine validates and copies n inputs once, then shares that frozen array across O(n) constant-size events. Generation takes O(n) time and retained storage, even when the first item matches. The underlying iterative search has O(1) auxiliary space. At most 32 values produce at most 66 events. The counter records value-to-target equality checks only."}
        </p>
        <h3>Assumptions and trade-offs</h3>
        <ul>
          {[...a.assumptions, ...a.tradeOffs].map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <h3>Try an edge case</h3>
        <p>{a.edgeCases.join("; ")}.</p>
        <Link
          href={
            hash
              ? "/learn/searching/linear-search"
              : "/learn/searching/binary-search"
          }
        >
          {hash ? "Compare with linear search" : "Compare with binary search"}
        </Link>
      </div>
    </section>
  );
}
