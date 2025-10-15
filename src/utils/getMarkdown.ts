// src/utils/getMarkdown.ts
import fs from 'fs';
import path from 'path';

export function getMarkdownContent(fileName: string, filePath: string): string {
  const fullPath = path.join(process.cwd(), filePath, fileName);
  return fs.readFileSync(fullPath, 'utf-8');
}
