import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function ChatMarkdown({ content }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        table: ({ children, node: _node, ...props }) => (
          <div
            className="about-chat__table-wrap"
            role="region"
            aria-label="Scrollable table in assistant response"
            tabIndex={0}
          >
            <table {...props}>{children}</table>
          </div>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  )
}
