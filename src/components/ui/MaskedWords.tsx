import { cssVars } from "@/lib/css-vars";

/**
 * Title text that rises word by word out of a clipped slot when its `.reveal` block comes into
 * view (see .mask-word in globals.css). Screen readers and search engines get the plain text;
 * the split copy is hidden from them so it isn't read word by word.
 */
export function MaskedWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="mask-word" style={cssVars({ "--wi": i })}>
              <span>{word}</span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </>
  );
}
