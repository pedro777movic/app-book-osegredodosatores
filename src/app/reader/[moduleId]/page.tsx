import { ReaderContent } from '@/components/reader/ReaderContent';
import { pages } from '@/lib/content';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';

export default function ReaderPage({ params }: { params: { moduleId: string } }) {
  const module = PlaceHolderImages.find(p => p.id === params.moduleId);
  if (!module) {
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
