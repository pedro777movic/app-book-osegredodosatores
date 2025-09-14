import { ReaderContent } from '@/components/reader/ReaderContent';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';

async function getModuleContent(moduleId: string) {
  if (moduleId === 'module-1') {
    const { pages } = await import('@/lib/content');
    return pages;
  }
  if (moduleId === 'module-2') {
    const { pages } = await import('@/lib/content-module-2');
    return pages;
  }
  return null;
}

export default async function ReaderPage({ params }: { params: { moduleId: string } }) {
  const module = PlaceHolderImages.find(p => p.id === params.moduleId);
  if (!module) {
    notFound();
  }

  const pages = await getModuleContent(params.moduleId);

  if (!pages) {
    notFound();
  }

  return (
    <div className="bg-background">
      <ReaderContent pages={pages} module={module} />
    </div>
  );
}

export async function generateStaticParams() {
  return PlaceHolderImages.map((image) => ({
    moduleId: image.id,
  }));
}
