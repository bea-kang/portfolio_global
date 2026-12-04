/** Text that changes by morphing rather than swapping (after Family's
 * Continue → Confirm). Each character is keyed by its position and value,
 * so characters the old and new text share in place stay put and only the
 * ones that differ are re-mounted, which replays their entrance animation
 * (see .morph-char in globals.css). */
export function TextMorph({ text }: { text: string }) {
  return (
    <span aria-label={text}>
      {[...text].map((char, i) => (
        <span
          key={`${i}-${char}`}
          aria-hidden
          className="morph-char"
          style={{ animationDelay: `${Math.min(i, 20) * 12}ms` }}
        >
          {char === " " ? " " : char}
        </span>
      ))}
    </span>
  );
}
