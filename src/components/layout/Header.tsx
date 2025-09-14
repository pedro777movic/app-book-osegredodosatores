import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Header() {
  const router = useRouter();
  const [continueLink, setContinueLink] = useState('/home');

  useEffect(() => {
    const lastModuleId = localStorage.getItem('segredos_lastModuleId');
    if (lastModuleId) {
      setContinueLink(`/reader/${lastModuleId}`);
    } else {
      // If there's no last module, we can default to the first one or home.
      // Here, we check the placeholder images to default to the first module.
      // This assumes placeholder-images.json has at least one module.
      fetch('/placeholder-images.json')
        .then(res => res.json())
        .then(data => {
          if (data.placeholderImages && data.placeholderImages.length > 0) {
            setContinueLink(`/reader/${data.placeholderImages[0].id}`);
          } else {
            setContinueLink('/home');
          }
        }).catch(() => setContinueLink('/home'));
    }
  }, []);

  const handleLogout = () => {
    // Aqui você pode adicionar qualquer lógica de limpeza de sessão, se necessário.
    // Por exemplo, limpar tokens do localStorage.
    router.push('/');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-8 py-3 bg-background/80 backdrop-blur-sm border-b border-border">
      <Link href="/home" className="text-base sm:text-xl md:text-2xl font-headline font-bold tracking-tight text-foreground hover:text-accent transition-colors">
        O Segredo Nº1 dos Atores Pornô
      </Link>
      <nav className="flex items-center gap-1 sm:gap-2">
        <Button asChild variant="ghost" size="sm" className="text-xs sm:text-sm">
          <Link href={continueLink}>Continuar Lendo</Link>
        </Button>
        <Button variant="ghost" size="sm" className="text-xs sm:text-sm" onClick={handleLogout}>
          <LogOut className="mr-1 h-4 w-4" />
          Sair
        </Button>
      </nav>
    </header>
  );
}
