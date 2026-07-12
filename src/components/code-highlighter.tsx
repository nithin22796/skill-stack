"use client";

import { useEffect, useRef } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-jsx";
import "prismjs/themes/prism-tomorrow.css";

/**
 * remark-html renders fenced code blocks as <pre><code class="language-x">.
 * This walks the rendered content after mount and highlights them with Prism.
 */
export function CodeHighlighter({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      Prism.highlightAllUnder(ref.current);
    }
  }, [children]);

  return <div ref={ref}>{children}</div>;
}
