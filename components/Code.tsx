// A code block. Text after "# " at a line's start or after two spaces is
// shown dimmed as a comment.
export default function Code({ children, label }: { children: string; label?: string }) {
  const lines = children.replace(/^\n/, "").replace(/\n\s*$/, "").split("\n");
  return (
    <pre aria-label={label} tabIndex={0}>
      <code>
        {lines.map((line, i) => {
          const at = line.startsWith("# ") ? 0 : line.indexOf("  # ");
          return (
            <span key={i}>
              {at < 0 ? line : (
                <>
                  {line.slice(0, at)}
                  <span className="c">{line.slice(at)}</span>
                </>
              )}
              {i < lines.length - 1 ? "\n" : ""}
            </span>
          );
        })}
      </code>
    </pre>
  );
}
