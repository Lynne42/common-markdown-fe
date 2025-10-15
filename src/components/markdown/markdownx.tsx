'use client';

import 'github-markdown-css/github-markdown.css';
import './index.css'

export default function MarkdownWrapper({
    children,
  }: {
    children: React.ReactNode;
}) {
  return (
    <div className="markdown-body">
      {children}
    </div>
  );
}
