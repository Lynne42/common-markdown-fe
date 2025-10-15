import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import 'github-markdown-css/github-markdown.css';
import './index.css'
import { getMarkdownContent } from '@/utils/getMarkdown';

interface Props {
    fileName: string;
    filePath: string;
}
const MarkdownRenderer: React.FC<Props> = ({
    fileName, 
    filePath
}) => {
    const content = getMarkdownContent(fileName, filePath);

    return (
        <article className='markdown-body'>
            <ReactMarkdown
                remarkPlugins={[remarkGfm, remarkMath]}
                rehypePlugins={[rehypeKatex]}>
                {content}
            </ReactMarkdown>
        </article>
    );
}

export default MarkdownRenderer