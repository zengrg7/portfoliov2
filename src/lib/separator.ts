/** Separator between the parts of a one-line label, such as "Full-Stack Developer · Nepal". */
export const SEP = " · ";

/** The parts that are set, joined with `separator`. */
export const joinSet = (parts: readonly (string | null | undefined | false)[], separator: string) =>
  parts.filter(Boolean).join(separator);

/** The parts that are set, joined with `SEP`. */
export const joinParts = (parts: readonly (string | null | undefined | false)[]) => joinSet(parts, SEP);
