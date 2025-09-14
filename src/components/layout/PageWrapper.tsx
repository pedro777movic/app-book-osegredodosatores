"use client";

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Header } from './Header';

export function PageWrapper({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <>
      <Header />
      <main className={cn("pt-24 pb-8 px-4 sm:px-6 md:px-8 min-h-screen w-full", className)}>
        {children}
      </main>
    </>
  );
}
