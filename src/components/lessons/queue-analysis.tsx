import type { LessonDefinition } from "@/types/lesson";
export function QueueAnalysis({ lesson }: { lesson: LessonDefinition }) {
  return (
    <section id="analysis" className="lesson-section">
      <div className="eyebrow">05 / Go a little deeper</div>
      <h2>Constant work at each end.</h2>
      <div className="analysis-copy">
        <p>
          A fixed circular array reads or writes one slot and advances one index
          per operation: O(1) enqueue, dequeue, and peek. A linked queue with
          both head and tail pointers can also support O(1) operations.
          Repeatedly shifting every array item on removal would take O(n).
        </p>
        <h3>The simulator has an extra cost</h3>
        <p>
          The teaching engine copies a capacity-C array to create immutable
          snapshots for successful enqueue/dequeue: O(C) time and space per
          snapshot. Peek and rejected operations reuse the existing state.
          Displaying FIFO order takes O(n) for n waiting jobs. Up to 50 history
          states use O(50C) storage. These teaching costs differ from the O(1)
          slot/index work of the underlying algorithm.
        </p>
        <h3>Our index convention</h3>
        <p>
          Head is the next removal slot. Tail is the next insertion slot, not
          the last occupied slot. Slots start at 0. We keep a size counter, so
          all C slots can be used: size 0 means empty; size C means full. Some
          implementations reserve one slot instead; their full condition
          differs.
        </p>
        <h3>Pseudocode for the core operations</h3>
        <pre
          className="worked-example"
          style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
        >
          <code>{lesson.algorithm?.pseudocode.join("\n")}</code>
        </pre>
        <h3>Design trade-offs</h3>
        <ul>
          {lesson.algorithm?.tradeOffs.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
