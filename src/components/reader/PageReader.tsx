"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { summarizePageContent } from '@/ai/flows/summarize-page-content';
import { useSettings } from '@/contexts/SettingsContext';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useToast } from '@/hooks/use-toast';
import { ArrowDown, ArrowUp, Loader2, Sparkles, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

type Page = {
  pageNumber: number;
  title: string;
  content: string;
};

export function PageReader({ pages, module }: { pages: Page[], module: ImagePlaceholder }) {
  const router = useRouter();
  const { fontSize } = useSettings();
  const { toast } = useToast();
  const [currentPage, setCurrentPage] = useState(1);
  const [summaries, setSummaries] = useState<Record<number, string>>({});
  const [loadingSummary, setLoadingSummary] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    pageRefs.current = pageRefs.current.slice(0, pages.length);
  }, [pages]);

  const handleScrollToPage = (page: number) => {
    const pageIndex = page - 1;
    if (pageRefs.current[pageIndex]) {
      pageRefs.current[pageIndex]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSummarize = async (page: Page) => {
    setLoadingSummary(page.pageNumber);
    try {
      const result = await summarizePageContent({ pageContent: page.content });
      setSummaries(prev => ({ ...prev, [page.pageNumber]: result.summary }));
    } catch (error) {
      console.error("Failed to summarize content:", error);
      toast({
        variant: "destructive",
        title: "Erro de IA",
        description: "Não foi possível gerar o resumo. Tente novamente.",
      });
    } finally {
      setLoadingSummary(null);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const pageNum = Number(entry.target.getAttribute('data-page-number'));
            if (pageNum) {
              setCurrentPage(pageNum);
            }
          }
        });
      },
      { root: null, rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    );

    const currentRefs = pageRefs.current;
    currentRefs.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => {
      currentRefs.forEach(ref => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [pages]);


  return (
    <div className="relative h-screen w-screen bg-background text-foreground" style={{ fontSize: `${fontSize}px` }}>
      <div ref={containerRef} className="h-full w-full overflow-y-auto snap-y snap-mandatory scroll-smooth">
        {pages.map((page, index) => (
          <div
            key={page.pageNumber}
            ref={el => pageRefs.current[index] = el}
            data-page-number={page.pageNumber}
            className="h-screen w-full snap-start flex flex-col justify-center items-center p-6 sm:p-10 md:p-16"
          >
            <div className="max-w-2xl w-full">
              <div className="flex justify-between items-center mb-4">
                 <h2 className="text-2xl font-headline text-accent">{page.title}</h2>
                 <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={() => !summaries[page.pageNumber] && handleSummarize(page)}>
                           {loadingSummary === page.pageNumber ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5 text-accent" />}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80">
                        <h4 className="font-medium leading-none mb-2 font-headline">Resumo da IA</h4>
                        <p className="text-sm text-muted-foreground">
                            {summaries[page.pageNumber] || "Clique no botão de brilho para gerar um resumo."}
                        </p>
                    </PopoverContent>
                 </Popover>
              </div>
              <div className="prose prose-invert max-w-none text-foreground/80 leading-relaxed text-justify" style={{ fontSize: `${fontSize}px` }}>
                {page.content.split('\n\n').map((paragraph, i) => <p key={i}>{paragraph}</p>)}
              </div>
              <div className="text-center mt-8 text-sm font-bold text-accent">{page.pageNumber} / {pages.length}</div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Controls */}
      <div className="fixed top-4 right-4 z-10">
        <Button variant="ghost" size="icon" onClick={() => router.push('/home')}>
          <X className="h-6 w-6" />
          <span className="sr-only">Fechar Leitor</span>
        </Button>
      </div>

      <div className="fixed right-4 bottom-1/2 translate-y-1/2 z-10 flex flex-col gap-2">
        <Button 
            variant="outline" 
            size="icon" 
            onClick={() => handleScrollToPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="bg-background/50 backdrop-blur-sm"
        >
          <ArrowUp className="h-6 w-6" />
          <span className="sr-only">Página Anterior</span>
        </Button>
        <Button 
            variant="outline" 
            size="icon" 
            onClick={() => handleScrollToPage(Math.min(pages.length, currentPage + 1))}
            disabled={currentPage === pages.length}
            className="bg-background/50 backdrop-blur-sm"
        >
          <ArrowDown className="h-6 w-6" />
          <span className="sr-only">Próxima Página</span>
        </Button>
      </div>
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-10 text-xs font-bold py-1 px-3 rounded-full bg-accent text-accent-foreground">
        {currentPage} / {pages.length}
      </div>
    </div>
  );
}
