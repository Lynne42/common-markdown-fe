import Markdown from '@/components/markdown/index';
import MarkdownX from './markdownx';


const MarkdownRenderer: React.FC = () => {

    return (
        <div className='grid grid-cols-2 gap-4  p-4 h-full overflow-auto'>
            <div className='border border-solid border-amber-500 rounded-md p-4'>
                <h1 className='text-2xl font-bold pb-2'>支持展示.md文件</h1>
                <Markdown fileName='markdown.md' filePath='src/components/filePreview/markdown' />
            </div>
            <div className='border border-solid border-amber-500 rounded-md p-4'>
                <h1 className='text-2xl font-bold pb-2'>支持展示.mdx文件</h1>
                <MarkdownX />
            </div>
        </div>
    );
};
export default MarkdownRenderer;