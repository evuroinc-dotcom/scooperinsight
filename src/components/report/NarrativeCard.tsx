
'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface NarrativeCardProps {
  narrative: string;
}

export default function NarrativeCard({ narrative }: NarrativeCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Health Journal Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <p>{narrative}</p>
        </div>
      </CardContent>
    </Card>
  );
}
