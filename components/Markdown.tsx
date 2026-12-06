import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Markdown from GitHub is untrusted: raw HTML is dropped (skipHtml), unsafe
// URLs such as javascript: are removed by react-markdown's default URL
// transform, images are not loaded, and links open with noopener.
export default function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      skipHtml
      disallowedElements={["img"]}
      unwrapDisallowed
      components={{
        a: ({ href, children }) => <a href={href} rel="noopener noreferrer nofollow">{children}</a>,
        h1: "h4", h2: "h4", h3: "h5",
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
