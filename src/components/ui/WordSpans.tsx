import { Fragment } from "react";
import { cssVars } from "@/lib/css-vars";

/** The words of a text, split on spaces. */
export const splitWords = (text: string) => text.split(" ");

/**
 * Text as one span per word, each carrying its index in a CSS variable so the words can move in
 * sequence. With `inner`, each word sits in a nested span the class can clip and slide.
 */
export function WordSpans({
  text,
  className,
  indexVar,
  inner = false,
}: {
  text: string;
  className: string;
  indexVar: `--${string}`;
  inner?: boolean;
}) {
  const words = splitWords(text);
  return words.map((word, i) => (
    <Fragment key={i}>
      <span className={className} style={cssVars({ [indexVar]: i })}>
        {inner ? <span>{word}</span> : word}
      </span>
      {i < words.length - 1 ? " " : null}
    </Fragment>
  ));
}
