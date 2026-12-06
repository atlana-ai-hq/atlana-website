import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Markdown from "./Markdown";

describe("Markdown", () => {
  it("drops raw HTML, scripts, images and javascript: links", () => {
    const html = renderToStaticMarkup(
      <Markdown>{"Hi <script>alert(1)</script> <b>bold</b>\n\n[x](javascript:alert(1)) ![i](https://e.x/i.png) [ok](https://github.com)"}</Markdown>,
    );
    expect(html).not.toContain("<script");
    expect(html).not.toContain("<b>");
    expect(html).not.toContain("javascript:");
    expect(html).not.toContain("<img");
    expect(html).toContain('href="https://github.com" rel="noopener noreferrer nofollow"');
  });
});
