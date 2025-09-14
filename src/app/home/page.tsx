import Image from 'next/image';
import Link from 'next/link';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HomePage() {
  return (
    <PageWrapper>
      <div className="flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground mb-4 animate-fade-in-down">
          Descubra os Segredos
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 animate-fade-in-up">
          Torne-se uma potência sexual como ela nunca viu: dois módulos exclusivos para lhe dar outra percepção sobre performance e prazer. Arraste para explorar.
        </p>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-xs sm:max-w-sm md:max-w-md"
        >
          <CarouselContent>
            {PlaceHolderImages.map((image) => (
              <CarouselItem key={image.id}>
                <Link href={`/reader/${image.id}`}>
                  <div className="p-1">
                    <Card className="overflow-hidden group border-accent/20 hover:border-accent transition-all duration-300 shadow-lg hover:shadow-accent/20">
                      <CardContent className="flex aspect-[9/16] items-center justify-center p-0 relative">
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          width={1080}
                          height={1600}
                          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                          data-ai-hint={image.imageHint}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                        <h2 className="absolute bottom-6 left-6 right-6 text-2xl sm:text-3xl font-headline font-bold text-white z-10 drop-shadow-md">
                          {image.description}
                        </h2>
                      </CardContent>
                    </Card>
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:inline-flex text-foreground bg-background/50 hover:bg-accent hover:text-accent-foreground" />
          <CarouselNext className="hidden sm:inline-flex text-foreground bg-background/50 hover:bg-accent hover:text-accent-foreground" />
        </Carousel>
      </div>
    </PageWrapper>
  );
}
