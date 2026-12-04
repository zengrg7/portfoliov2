import { WordSpans } from "./WordSpans";

/**
 * Title text that rises word by word out of a clipped slot when its `.reveal` block comes into
 * view (see .mask-word in globals.css). Screen readers and search engines get the plain text;
 * the split copy is hidden from them so it isn't read word by word.
 */
export function MaskedWords({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        <WordSpans text={text} className="mask-word" indexVar="--wi" inner />
      </span>
    </>
  );
}
