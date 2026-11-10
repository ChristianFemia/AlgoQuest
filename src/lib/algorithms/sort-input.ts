import { MAX_SORT_INPUT } from "./insertion-sort";
export type SortInputResult =
  { ok: true; values: number[] } | { ok: false; message: string };
export function parseSortInput(text: string): SortInputResult {
  if (text.length > 800)
    return {
      ok: false,
      message: "That input is too long. Use at most 32 short integers.",
    };
  if (!text.trim()) return { ok: true, values: [] };
  const tokens = text
    .trim()
    .split(",")
    .map((value) => value.trim());
  if (tokens.length > MAX_SORT_INPUT)
    return { ok: false, message: `Use at most ${MAX_SORT_INPUT} numbers.` };
  if (tokens.some((value) => !/^[+-]?\d+$/.test(value)))
    return {
      ok: false,
      message:
        "Use whole numbers separated by commas, like 5, -2, 3. No empty entries or decimals.",
    };
  const values = tokens.map(Number);
  if (values.some((value) => !Number.isSafeInteger(value)))
    return {
      ok: false,
      message:
        "Each number must be a safe integer between −9007199254740991 and 9007199254740991.",
    };
  return { ok: true, values };
}
