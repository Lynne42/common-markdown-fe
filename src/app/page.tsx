import {getTranslations} from 'next-intl/server';
 
export default async function HomePage() {
  const t = await getTranslations('landing');
  return <h1>{t('welcome')}</h1>;
}