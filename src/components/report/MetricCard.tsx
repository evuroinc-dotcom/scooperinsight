
'use client';
import { Card, CardContent } from '@/components/ui/card';
import type { ReactNode } from 'react';

interface MetricCardProps {
  icon: ReactNode;
  title: string;
  value: string | number;
  unit: string;
  analysis: string;
  badge?: ReactNode;
}

export default function MetricCard({ icon, title, value, unit, analysis, badge }: MetricCardProps) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            {icon}
            <h4 className="font-semibold text-foreground">{title}</h4>
          </div>
          {badge}
        </div>
        <p className="text-3xl font-bold text-foreground mb-1">
          {value} <span className="text-base font-normal text-muted-foreground">{unit}</span>
        </p>
        <p className="text-xs text-muted-foreground mt-1">{analysis}</p>
      </CardContent>
    </Card>
  );
}
