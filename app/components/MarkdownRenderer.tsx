// Renders parsed markdown as styled HTML
'use client';

import { useState, useEffect } from 'react';
import matter from 'gray-matter';
import { marked } from 'marked';
import { useJournal } from '../context/JournalContext';

export default function MarkdownUploader() {
  const [htmlContent, setHtmlContent] = useState('');
  const [frontmatter, setFrontmatter] = useState<any>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const text = await file.text();

    const { html, metadata } = useJournal()
     const { content, data } = matter(text); // Parses frontmatter + body
    const html = marked.parse(content);     // Converts body to HTML

    useEffect(() => {
  const convertMarkdown = async () => {
    const html = await parseMarkdown(markdown)
    setHTMLContent(html)
  }

  convertMarkdown()
}, [markdown])


   

    setFrontmatter(data);
  };

  return (
    <div className="p-4 space-y-4">
      <input type="file" accept=".md" onChange={handleFileUpload} />
      
      {frontmatter && (
        <div className="bg-gray-100 p-2 rounded">
          <h3 className="text-lg font-bold">Metadata</h3>
          <pre>{JSON.stringify(frontmatter, null, 2)}</pre>
        </div>
      )}

      {htmlContent && (
        <div className="prose max-w-none bg-white p-4 rounded shadow" dangerouslySetInnerHTML={{ __html: htmlContent }} />
      )}
    </div>
  );
}
