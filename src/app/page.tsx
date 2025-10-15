import {getTranslations} from 'next-intl/server';
 
import FilePreviewMarkdown from '@/components/filePreview/markdown/page';
export default async function HomePage() {
  const t = await getTranslations('landing');
  return <FilePreviewMarkdown/>;
}