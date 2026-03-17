import { LifetimeDeal } from '@gitroom/frontend/components/billing/lifetime.deal';
export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import { brandPageTitle } from '@gitroom/helpers/utils/branding';
export const metadata: Metadata = {
  title: brandPageTitle('Lifetime Deal'),
  description: '',
};
export default async function Page() {
  return <LifetimeDeal />;
}
