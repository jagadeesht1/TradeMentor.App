'use client';

import { FeaturePage } from '@/components/shared/FeaturePage';
import { getFeaturePage } from '@/lib/featurePages';

export function FeaturePageRoute({ slug }: { slug: string }) {
  const props = getFeaturePage(slug);
  return <FeaturePage {...props} />;
}