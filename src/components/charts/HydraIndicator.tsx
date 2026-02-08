
'use client';
import { Badge } from '@/components/ui/badge';

interface HydraIndicatorProps {
  status: string;
}

const getHydrationBadge = (status: string) => {
  switch (status.toLowerCase()) {
    case 'amber':
      return <Badge variant="outline" className="border-yellow-400 text-yellow-800 bg-yellow-100">Concern</Badge>;
    case 'clear':
      return <Badge variant="outline" className="border-green-300 text-success-foreground bg-success">Normal</Badge>;
    case 'dark':
      return <Badge variant="outline" className="border-red-400 text-red-800 bg-red-100">High Concern</Badge>;
    default:
      return <Badge variant="secondary">Unknown</Badge>;
  }
};

export default function HydraIndicator({ status }: HydraIndicatorProps) {
  return getHydrationBadge(status);
}
