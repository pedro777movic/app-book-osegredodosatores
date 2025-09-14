import { PageWrapper } from '@/components/layout/PageWrapper';
import { SettingsForm } from '@/components/settings/SettingsForm';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-3xl">Configurações</CardTitle>
            <CardDescription>
              Ajuste sua experiência de leitura para o máximo conforto e prazer.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SettingsForm />
          </CardContent>
        </Card>
      </div>
    </PageWrapper>
  );
}
