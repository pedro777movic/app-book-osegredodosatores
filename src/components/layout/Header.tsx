import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-8 py-3 bg-background/80 backdrop-blur-sm border-b border-border">
      <Link href="/home" className="text-base sm:text-xl md:text-2xl font-headline font-bold tracking-tight text-foreground hover:text-accent transition-colors">
        O Segredo Nº1 dos Atores Pornô
      </Link>
      <nav className="flex items-center gap-1 sm:gap-2">
        <Button asChild variant="ghost" size="sm" className="text-xs sm:text-sm">
          <Link href="/home">Continuar Lendo</Link>
        </Button>
        <Button asChild variant="ghost" size="sm" className="text-xs sm:text-sm">
          <Link href="/settings">Configurações</Link>
        </Button>
      </nav>
    </header>
  );
}
