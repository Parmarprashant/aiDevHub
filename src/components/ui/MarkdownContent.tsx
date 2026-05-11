import React from 'react';
import ReactMarkdown from 'react-markdown';

interface MarkdownContentProps {
  children: string;
  className?: string;
}

export const MarkdownContent: React.FC<MarkdownContentProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`markdown-content ${className}`.trim()}>
      <ReactMarkdown>{children}</ReactMarkdown>
    </div>
  );
};
