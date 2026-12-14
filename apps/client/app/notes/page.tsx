import type { Metadata } from 'next';

import { indexedAlternates } from '@/lib/site';

export { default } from '../page';

export const metadata: Metadata = {
  title: '글',
  robots: { index: false },
  alternates: indexedAlternates('/notes/'),
};
