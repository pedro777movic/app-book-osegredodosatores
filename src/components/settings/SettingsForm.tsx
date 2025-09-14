"use client";

import { useSettings } from '@/contexts/SettingsContext';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Monitor, Moon, Sun, TextIcon } from 'lucide-react';

export function SettingsForm() {
  const { 
    theme, 
    setTheme, 
    fontSize, 
    setFontSize, 
    toggleFullscreen,
    isFullscreen
  } = useSettings();

  return (
    <div className="space-y-8 pt-4">
      <div className="flex items-center justify-between gap-4">
        <Label htmlFor="font-size" className="flex items-center gap-3 shrink-0">
          <TextIcon className="h-5 w-5 text-muted-foreground" />
          <span className="font-medium">Tamanho da Fonte</span>
        </Label>
        <div className="flex items-center gap-4 w-full max-w-[50%]">
          <Slider
            id="font-size"
            min={12}
            max={24}
            step={1}
            value={[fontSize]}
            onValueChange={(value) => setFontSize(value[0])}
          />
          <span className="text-sm font-medium w-8 text-center text-foreground">{fontSize}px</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <Label htmlFor="contrast-mode" className="flex items-center gap-3">
          {theme === 'dark' ? <Moon className="h-5 w-5 text-muted-foreground" /> : <Sun className="h-5 w-5 text-muted-foreground" />}
          <span className="font-medium">Modo de Exibição</span>
        </Label>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Claro</span>
          <Switch
            id="contrast-mode"
            checked={theme === 'dark'}
            onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
            aria-label="Alterar tema"
          />
          <span className="text-sm text-muted-foreground">Escuro</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <Label htmlFor="fullscreen-mode" className="flex items-center gap-3">
          <Monitor className="h-5 w-5 text-muted-foreground" />
          <span className="font-medium">Tela Cheia</span>
        </Label>
        <Button id="fullscreen-mode" variant="outline" onClick={toggleFullscreen}>
          {isFullscreen ? 'Sair da Tela Cheia' : 'Entrar em Tela Cheia'}
        </Button>
      </div>
    </div>
  );
}
