import {
  createQueue,
  queueStep,
  wraparoundExample,
  type QueueAction,
} from "./queue";
import type { QuizQuestion } from "../../types/lesson";
export function queueChallenges(circular: boolean): readonly QuizQuestion[] {
  let queue = createQueue(4);
  const actions: QueueAction[] = [
    { type: "enqueue", value: "Map" },
    { type: "enqueue", value: "Key" },
    { type: "dequeue" },
    { type: "enqueue", value: "Torch" },
  ];
  for (const action of actions) queue = queueStep(queue, action).state;
  const next = queueStep(queue, { type: "dequeue" }).value!;
  const wrapped = wraparoundExample().at(-1)!.state;
  const after = queueStep(wrapped, { type: "dequeue" }).state;
  return circular
    ? [
        {
          id: "ring-head",
          prompt:
            "Capacity is 4. Enqueue Map, Key, Torch, Coin; dequeue twice; enqueue Rope and Book. Where are Head and Tail now?",
          options: [
            "Head 2, Tail 2, size 4",
            "Head 0, Tail 0, size 0",
            "Head 2, Tail 0, size 2",
          ],
          correctIndex: 0,
          explanation: `The engine has Head ${wrapped.head}, Tail ${wrapped.tail}, size ${wrapped.size}. Both indices match because the queue is full, not empty.`,
        },
        {
          id: "ring-next",
          prompt:
            "From that full queue, dequeue Torch. Which slot will the next Enqueue use?",
          options: ["Slot 0", "Slot 2", "Slot 3"],
          correctIndex: after.tail === 2 ? 1 : -1,
          explanation: `Tail stays at ${after.tail} during dequeue. Head advances to ${after.head}; the freed slot is next to be reused.`,
        },
      ]
    : [
        {
          id: "rescue-front",
          prompt:
            "Queue Rescue: enqueue Map, enqueue Key, dequeue once, then enqueue Torch. Which job should be served next?",
          options: ["Map", "Key", "Torch"],
          correctIndex: ["Map", "Key", "Torch"].indexOf(next),
          explanation: `The same queue engine used by the simulator returns ${next}. Map was already served; Torch joined behind Key.`,
        },
        {
          id: "rescue-peek",
          prompt:
            "You peek at the next job, then dequeue it. Do you remove two jobs?",
          options: [
            "Yes, both operations remove one",
            "No, only Dequeue removes a job",
            "Neither operation removes a job",
          ],
          correctIndex: 1,
          explanation:
            "Peek only reads the front. Dequeue removes exactly that job, preserving FIFO order.",
        },
      ];
}
