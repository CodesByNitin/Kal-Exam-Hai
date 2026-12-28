"use client";

import React, { useEffect, useId, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function MermaidBlock({ chart }: { chart: string }) {
  const id = useId().replace(/:/g, "");
  const [svg, setSvg] = useState<string>("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setFailed(false);

    async function renderChart() {
      try {
        const mermaid = (await import("mermaid")).default;
        const isDark = document.documentElement.classList.contains("dark");
        mermaid.initialize({
          startOnLoad: false,
          theme: isDark ? "dark" : "neutral",
          securityLevel: "strict",
          fontFamily: "Inter, system-ui, sans-serif",
        });
        const rendered = await mermaid.render(`m-${id}`, chart.trim());
        if (active) setSvg(rendered.svg);
      } catch {
        if (active) setFailed(true);
      }
    }

    renderChart();
    return () => {
      active = false;
    };
  }, [chart, id]);

  if (failed) {
    return (
      <pre className="my-2 overflow-x-auto rounded border border-subtle-border bg-light-surface-container-low p-3 font-mono text-xs text-light-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface">
        <code>{chart}</code>
      </pre>
    );
  }

  if (!svg) {
    return (
      <div className="my-2 rounded border border-subtle-border bg-light-surface-container-low p-3 text-xs text-light-on-surface-variant dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface-variant">
        Rendering diagram...
      </div>
    );
  }

  return (
    <div
      className="my-2 overflow-x-auto rounded border border-ink-border bg-light-surface-container-lowest p-3 dark:border-dark-outline dark:bg-dark-surface-container-low"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="max-w-[72ch] text-xs leading-[1.6] text-light-on-surface sm:text-sm dark:text-dark-on-surface">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || "");
            const raw = String(children ?? "").replace(/\n$/, "");
            if (match?.[1] === "mermaid") {
              return <MermaidBlock chart={raw} />;
            }
            const isBlock = Boolean(match) || raw.includes("\n");
            if (isBlock) {
              return (
                <pre className="my-2 overflow-x-auto rounded border border-subtle-border bg-light-surface-container-low p-3 font-mono text-xs text-light-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface">
                  <code className={className} {...props}>
                    {children}
                  </code>
                </pre>
              );
            }
            return (
              <code
                className="rounded-sm bg-light-surface-container px-1.5 py-0.5 font-mono text-[0.9em] text-light-primary dark:bg-dark-surface-container dark:text-dark-primary"
                {...props}
              >
                {children}
              </code>
            );
          },
          table({ children }) {
            return (
              <div className="my-2.5 overflow-x-auto rounded border border-ink-border dark:border-dark-outline">
                <table className="w-full border-collapse text-left text-xs">
                  {children}
                </table>
              </div>
            );
          },
          th({ children }) {
            return (
              <th className="border-b border-ink-border bg-light-surface-container px-2.5 py-1.5 font-semibold text-light-on-surface dark:border-dark-outline dark:bg-dark-surface-container dark:text-dark-on-surface">
                {children}
              </th>
            );
          },
          td({ children }) {
            return (
              <td className="border-b border-subtle-border px-2.5 py-1.5 text-light-on-surface dark:border-dark-outline-variant dark:text-dark-on-surface">
                {children}
              </td>
            );
          },
          h1({ children }) {
            return (
              <h1 className="mb-2 mt-3 font-headline text-lg font-bold text-light-on-surface dark:text-dark-on-surface">
                {children}
              </h1>
            );
          },
          h2({ children }) {
            return (
              <h2 className="mb-1.5 mt-3 font-headline text-base font-bold text-light-on-surface dark:text-dark-on-surface">
                {children}
              </h2>
            );
          },
          h3({ children }) {
            return (
              <h3 className="mb-1 mt-2.5 font-headline text-sm font-semibold text-light-primary dark:text-dark-primary">
                {children}
              </h3>
            );
          },
          h4({ children }) {
            return (
              <h4 className="mb-1 mt-2 text-xs font-bold uppercase tracking-wide text-light-on-surface dark:text-dark-on-surface">
                {children}
              </h4>
            );
          },
          p({ children }) {
            return <p className="mb-2 last:mb-0">{children}</p>;
          },
          ul({ children }) {
            return <ul className="mb-2 list-disc space-y-1 pl-4">{children}</ul>;
          },
          ol({ children }) {
            return <ol className="mb-2 list-decimal space-y-1 pl-4">{children}</ol>;
          },
          blockquote({ children }) {
            return (
              <blockquote className="hanging-quotes my-2 border-l-4 border-light-primary bg-light-surface-variant/40 px-3 py-2 text-xs leading-[1.6] text-light-on-surface dark:border-dark-primary dark:bg-dark-surface-variant/30 dark:text-dark-on-surface">
                {children}
              </blockquote>
            );
          },
          a({ href, children }) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-light-primary underline underline-offset-2 dark:text-dark-primary"
              >
                {children}
              </a>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
