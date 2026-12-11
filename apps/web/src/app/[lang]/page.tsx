import { getDictionary } from '@/i18n/dictionaries';

export default async function Home() {
  const dict = await getDictionary();

  return (
    <main className="flex flex-1 items-center justify-center">
      <h1 className="text-title-large text-primary">{dict.common.appName}</h1>
    </main>
  );
}
