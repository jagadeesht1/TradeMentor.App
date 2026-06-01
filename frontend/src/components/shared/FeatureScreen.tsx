'use client';

import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';

export interface FeatureScreenConfig {
  title: string;
  description: string;
  icon?: LucideIcon;
  metrics?: { label: string; value: string; hint?: string }[];
  sections: { title: string; body: string }[];
  actions?: { label: string; href: string }[];
}

export function FeatureScreen({ config }: { config: FeatureScreenConfig }) {
  const Icon = config.icon;

  return (
    <div>
      <PageHeader
        title={config.title}
        description={config.description}
        action={
          config.actions?.[0] ? (
            <Link href={config.actions[0].href}>
              <Button variant="outline">{config.actions[0].label}</Button>
            </Link>
          ) : undefined
        }
      />

      {config.metrics && config.metrics.length > 0 && (
        <div className="mb-6 grid gap-4 md:grid-cols-3">
          {config.metrics.map((m) => (
            <Card key={m.label}>
              <CardContent className="p-5">
                <p className="text-sm text-white/40">{m.label}</p>
                <p className="mt-1 text-2xl font-bold text-white">{m.value}</p>
                {m.hint && <p className="mt-1 text-xs text-white/30">{m.hint}</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {Icon && (
        <Card className="mb-6 border-neon-blue/20 bg-neon-blue/5">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neon-blue/20">
              <Icon className="h-6 w-6 text-neon-blue" />
            </div>
            <p className="text-sm text-white/60">
              Professional-grade tools designed for disciplined trading workflows.
            </p>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        {config.sections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <CardTitle className="text-lg">{section.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-white/55">{section.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {config.actions && config.actions.length > 1 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {config.actions.map((a) => (
            <Link key={a.href} href={a.href}>
              <Button variant="secondary">{a.label}</Button>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
