import React from 'react';
import ReactMarkdown from 'react-markdown';

interface MarkdownProps {
  children: string;
}

export const Markdown: React.FC<MarkdownProps> = ({ children }) => {
  return (
    <ReactMarkdown
      components={{
        p: ({ node, ...props }) => <p className="mb-2" {...props} />,
        h1: ({ node, ...props }) => <h1 className="text-2xl font-bold mb-3 mt-4" {...props} />,
        h2: ({ node, ...props }) => <h2 className="text-xl font-bold mb-2 mt-3" {...props} />,
        h3: ({ node, ...props }) => <h3 className="text-lg font-bold mb-2 mt-2" {...props} />,
        ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-2 ml-2" {...props} />,
        ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-2 ml-2" {...props} />,
        li: ({ node, ...props }) => <li className="mb-1" {...props} />,
        code: ({ node, inline, ...props }: any) =>
          inline ? (
            <code className="bg-secondary/50 px-2 py-1 rounded text-accent font-mono text-sm" {...props} />
          ) : (
            <code className="block bg-secondary/50 p-3 rounded font-mono text-sm overflow-x-auto mb-2" {...props} />
          ),
        pre: ({ node, ...props }) => <pre className="bg-secondary/50 p-3 rounded overflow-x-auto mb-2" {...props} />,
        blockquote: ({ node, ...props }) => <blockquote className="border-l-4 border-accent pl-4 italic my-2" {...props} />,
        table: ({ node, ...props }) => <table className="w-full border-collapse my-2" {...props} />,
        th: ({ node, ...props }) => <th className="border border-white/10 p-2 text-left" {...props} />,
        td: ({ node, ...props }) => <td className="border border-white/10 p-2" {...props} />,
      }}
    >
      {children}
    </ReactMarkdown>
  );
};
