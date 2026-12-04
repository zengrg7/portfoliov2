import type { CountNoun } from "@/content/types";

/** "1 role", "3 roles": the count with the noun in the right form. */
export function countLabel(count: number, [one, many]: CountNoun): string {
  return `${count} ${count === 1 ? one : many}`;
}
