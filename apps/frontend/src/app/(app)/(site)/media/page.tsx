import { MediaLayoutComponent } from '@gitroom/frontend/components/new-layout/layout.media.component';
import { Metadata } from 'next';
import { brandPageTitle } from '@gitroom/helpers/utils/branding';

export const metadata: Metadata = {
  title: brandPageTitle('Media'),
  description: '',
};

export default async function Page() {
  return <MediaLayoutComponent />
}
