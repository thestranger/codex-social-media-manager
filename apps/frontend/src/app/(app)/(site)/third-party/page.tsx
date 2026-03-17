import { ThirdPartyComponent } from '@gitroom/frontend/components/third-parties/third-party.component';

export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import { brandPageTitle } from '@gitroom/helpers/utils/branding';
export const metadata: Metadata = {
  title: brandPageTitle('Integrations'),
  description: '',
};
export default async function Index() {
  return <ThirdPartyComponent />;
}
