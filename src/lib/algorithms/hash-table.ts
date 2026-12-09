export type HashMode = "linear" | "chaining";
export type HashStep = Readonly<{
  type:
    | "start"
    | "hash"
    | "inspect"
    | "collision"
    | "insert"
    | "duplicate"
    | "full"
    | "found"
    | "not-found";
  table: readonly (readonly number[])[];
  key: number | null;
  home: number | null;
  slot: number | null;
  operation: "build" | "lookup";
  size: number;
  comparisons: number;
  visits: number;
  line: number;
  message: string;
}>;
export function hashIndex(key: number, capacity: number) {
  if (
    !Number.isSafeInteger(key) ||
    !Number.isInteger(capacity) ||
    capacity < 3 ||
    capacity > 11
  )
    throw new RangeError("Use safe integer keys and 3–11 buckets.");
  return ((key % capacity) + capacity) % capacity;
}
/** Build an integer set, then look up one key. Each event is a frozen teaching snapshot. */
export function hashTableSteps(
  keys: readonly number[],
  target: number,
  capacity: number,
  mode: HashMode,
): readonly HashStep[] {
  hashIndex(target, capacity);
  if (
    keys.length > 16 ||
    Array.from(keys).some((k) => !Number.isSafeInteger(k)) ||
    !["linear", "chaining"].includes(mode)
  )
    throw new RangeError(
      "Use at most 16 safe integer keys and a supported collision method.",
    );
  const table: number[][] = Array.from({ length: capacity }, () => []);
  const steps: HashStep[] = [];
  let size = 0,
    comparisons = 0,
    visits = 0;
  const emit = (
    type: HashStep["type"],
    key: number | null,
    home: number | null,
    slot: number | null,
    operation: HashStep["operation"],
    line: number,
    message: string,
  ) =>
    steps.push(
      Object.freeze({
        type,
        key,
        home,
        slot,
        operation,
        size,
        comparisons,
        visits,
        line,
        message,
        table: Object.freeze(table.map((b) => Object.freeze([...b]))),
      }),
    );
  emit(
    "start",
    null,
    null,
    null,
    "build",
    0,
    `Begin with ${capacity} empty buckets. Duplicate keys will not be inserted twice.`,
  );
  function run(key: number, operation: "build" | "lookup") {
    const home = hashIndex(key, capacity);
    emit(
      "hash",
      key,
      home,
      home,
      operation,
      0,
      `h(${key}) = ${home}. ${operation === "build" ? "Insert" : "Look up"} ${key}, starting at bucket ${home}.`,
    );
    const limit = mode === "linear" ? capacity : 1;
    for (let offset = 0; offset < limit; offset++) {
      const slot = (home + offset) % capacity;
      visits++;
      emit(
        "inspect",
        key,
        home,
        slot,
        operation,
        1,
        `Visit bucket ${slot}${slot !== home ? " after probing forward with wraparound" : ""}.`,
      );
      for (const stored of table[slot]) {
        comparisons++;
        emit(
          "inspect",
          key,
          home,
          slot,
          operation,
          2,
          `Compare stored key ${stored} with ${key}.`,
        );
        if (stored === key) {
          emit(
            operation === "lookup" ? "found" : "duplicate",
            key,
            home,
            slot,
            operation,
            2,
            operation === "lookup"
              ? `Found ${key} in bucket ${slot}.`
              : `${key} already exists. Keep just one copy.`,
          );
          return;
        }
      }
      if (mode === "chaining" || table[slot].length === 0) {
        if (operation === "lookup") {
          emit(
            "not-found",
            key,
            home,
            slot,
            operation,
            4,
            mode === "chaining"
              ? `End of chain: ${key} is absent.`
              : `Empty bucket ${slot}: ${key} is absent. There are no deletions in this lab.`,
          );
          return;
        }
        if (table[slot].length)
          emit(
            "collision",
            key,
            home,
            slot,
            operation,
            3,
            `Collision: different keys share bucket ${slot}. Append to its chain.`,
          );
        table[slot].push(key);
        size++;
        emit(
          "insert",
          key,
          home,
          slot,
          operation,
          3,
          `Stored ${key} in bucket ${slot}.`,
        );
        return;
      }
      emit(
        "collision",
        key,
        home,
        slot,
        operation,
        3,
        `Bucket ${slot} holds a different key. Try bucket ${(slot + 1) % capacity}.`,
      );
    }
    emit(
      operation === "lookup" ? "not-found" : "full",
      key,
      home,
      null,
      operation,
      4,
      operation === "lookup"
        ? `Checked all ${capacity} buckets. ${key} is absent.`
        : `All ${capacity} buckets are occupied. ${key} was not inserted.`,
    );
  }
  keys.forEach((key) => run(key, "build"));
  run(target, "lookup");
  return Object.freeze(steps);
}
