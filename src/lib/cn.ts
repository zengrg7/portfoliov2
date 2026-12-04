import { joinSet } from "./separator";

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return joinSet(classes, " ");
}
