import ReactMarkdown, { type Components } from "react-markdown"
import remarkGfm from "remark-gfm"

interface MarkdownRendererProps {
  children: string
}

// react-markdown never renders raw HTML, so model output can't inject markup.
const components: Components = {
  a: ({ href, children }) => {
    const isExternal = href?.startsWith("http") && !href.includes("premgautam")
    return (
      <a
        href={href}
        className="text-brand font-medium underline-offset-2 hover:underline"
        {...(isExternal ? { target: "_blank", rel: "noopener" } : {})}
      >
        {children}
      </a>
    )
  },
  p: ({ children }) => <p className="leading-relaxed">{children}</p>,
  ul: ({ children }) => (
    <ul className="marker:text-muted-foreground list-disc space-y-1 pl-5">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="marker:text-muted-foreground list-decimal space-y-1 pl-5">
      {children}
    </ol>
  ),
  strong: ({ children }) => (
    <strong className="text-foreground font-semibold">{children}</strong>
  ),
  code: ({ children }) => (
    <code className="bg-muted rounded px-1.5 py-0.5 font-mono text-[0.85em]">
      {children}
    </code>
  ),
}

const MarkdownRenderer = ({ children }: MarkdownRendererProps) => (
  <div className="space-y-3">
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </ReactMarkdown>
  </div>
)

export default MarkdownRenderer
