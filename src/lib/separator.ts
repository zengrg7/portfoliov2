/** Separator between the parts of a one-line label, such as "Full-Stack Developer · Nepal". */
export const SEP = " · ";

/** The parts that are set, joined with `SEP`. */
export const joinParts = (parts: readonly (string | null | undefined | false)[]) => parts.filter(Boolean).join(SEP);
