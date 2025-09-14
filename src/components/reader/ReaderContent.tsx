"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useSettings } from '@/contexts/SettingsContext';

type Page = {
  pageNumber: number;
  title: string;
  content: string;
};

// Simple debounce function
function debounce<T extends (...args: any[]) => void>(func: T, delay: number) {
  let timeout: NodeJS.Timeout;
  return function(this: any, ...args: Parameters<T>) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), delay);
  };
}


export function ReaderContent({ pages, module }: { pages: Page[], module: ImagePlaceholder }) {
  const router = useRouter();
  const { fontSize } = useSettings();
  const [scrollProgress, setScrollProgress] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  const saveProgress = useCallback((progress: number) => {
    localStorage.setItem('segredos_lastScrollPosition', String(progress));
    localStorage.setItem('segredos_lastModuleId', module.id);
  }, [module.id]);

  const debouncedSaveProgress = useCallback(debounce(saveProgress, 500), [saveProgress]);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    // Restore scroll position
    const lastModuleId = localStorage.getItem('segredos_lastModuleId');
    const lastScrollPosition = localStorage.getItem('segredos_lastScrollPosition');
    
    if (lastModuleId === module.id && lastScrollPosition) {
        const progress = parseFloat(lastScrollPosition);
        const scrollPos = (el.scrollHeight - el.clientHeight) * (progress / 100);
        el.scrollTop = scrollPos;
        setScrollProgress(progress);
    }


    const handleScroll = () => {
      if (el) {
        const { scrollTop, scrollHeight, clientHeight } = el;
        const progress = (scrollTop / (scrollHeight - clientHeight)) * 100;
        setScrollProgress(progress);
        debouncedSaveProgress(progress);
      }
    };

    el.addEventListener('scroll', handleScroll);

    return () => {
      el.removeEventListener('scroll', handleScroll);
    };
  }, [module.id, debouncedSaveProgress]);

  return (
    <div className="bg-background text-foreground/90 font-body">
      <div className="fixed top-0 left-0 right-0 z-20 flex items-center p-4 bg-background/80 backdrop-blur-sm">
        <Button variant="ghost" size="icon" onClick={() => router.push('/home')}>
          <ArrowLeft className="h-6 w-6" />
          <span className="sr-only">Voltar</span>
        </Button>
        <div className="flex-grow mx-4">
           <Progress value={scrollProgress} className="h-1 bg-accent/20 [&>div]:bg-accent" />
        </div>
      </div>

      <div ref={contentRef} className="h-screen w-full overflow-y-auto pt-20 pb-10 scroll-smooth">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-headline text-accent mb-8 text-center">{module.description}</h1>
            <div 
              className="prose prose-invert max-w-none text-foreground/90 leading-relaxed text-justify" 
              style={{ fontSize: `${fontSize}px`, lineHeight: 1.6 }}
            >
                {pages.map(page => (
                    <div key={page.pageNumber} className="mb-8">
                         <h2 className="text-2xl font-headline text-accent/80 mb-4">{page.title}</h2>
                         {page.content.split('\n\n').map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
