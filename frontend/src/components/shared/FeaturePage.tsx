'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { StatCard } from '@/components/shared/StatCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { LucideIcon } from 'lucide-react';

export interface FeatureStat {
  label: string;
  value: string;
  change?: string;
  positive?: boolean;
  icon: LucideIcon;
}

export interface FeatureRow {
  title: string;
  subtitle?: string;
  badge?: string;
  badgeVariant?: 'default' | 'success' | 'warning' | 'danger';
}

export interface FeaturePageProps {
  title: string;
  description: string;
  stats: FeatureStat[];
  highlights?: string[];
  rows?: FeatureRow[];
  tips?: { title: string; body: string }[];
}

const badgeStyles: Record<string, string> = {
  default: 'bg-neon-blue/20 text-neon-blue border-neon-blue/30',
  success: 'bg-neon-green/20 text-neon-green border-neon-green/30',
  warning: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  danger: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export function FeaturePage({
  title,
  description,
  stats,
  highlights = [],
  rows = [],
  tips = [],
}: FeaturePageProps) {
  return (
    <div>
      <PageHeader title={title} description={description} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard
            key={stat.label}
            title={stat.label}
            value={stat.value}
            change={stat.change}
            positive={stat.positive}
            icon={stat.icon}
            delay={i * 0.05}
          />
        ))}
      </div>

      {highlights.length > 0 && (
        <Card className="mt-6 border-neon-blue/20 bg-neon-blue/5">
          <CardHeader>
            <CardTitle className="text-lg">Highlights</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-inside list-disc space-y-2 text-sm text-white/60">
              {highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {rows.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {rows.map((row) => (
              <div
                key={row.title}
                className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 p-4"
              >
                <div>
                  <p className="font-semibold text-white">{row.title}</p>
                  {row.subtitle && <p className="text-xs text-white/40">{row.subtitle}</p>}
                </div>
                {row.badge && (
                  <Badge className={badgeStyles[row.badgeVariant ?? 'default']}>{row.badge}</Badge>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {tips.length > 0 && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {tips.map((tip) => (
            <Card key={tip.title}>
              <CardContent className="p-5">
                <p className="font-semibold text-white">{tip.title}</p>
                <p className="mt-2 text-sm text-white/50">{tip.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
