import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import CodeBlock from "./CodeBlock"

interface MarkdownRendererProps {
  children: string
}

const MarkdownRenderer = ({ children }: MarkdownRendererProps) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: (props) => (
          <a
            className="cursor-pointer text-teal-500 hover:text-teal-400 hover:underline"
            {...props}
          />
        ),
        p: (props) => <p {...props} />,
        h2: (props) => (
          <h2 className="text-foreground text-xl font-medium" {...props} />
        ),
        h3: (props) => (
          <h3
            className="text-foreground pt-4 text-lg leading-snug font-medium"
            {...props}
          />
        ),
        ol: (props) => (
          <ol className="list-decimal space-y-3 pb-5 pl-10" {...props} />
        ),
        code: (props) => <CodeBlock {...props} />,
      }}
    >
      {children}
    </ReactMarkdown>
  )
}

export default MarkdownRenderer
