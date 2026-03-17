import { SettingsPopup } from '@gitroom/frontend/components/layout/settings.component';
export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import { brandPageTitle } from '@gitroom/helpers/utils/branding';
export const metadata: Metadata = {
  title: brandPageTitle('Settings'),
  description: '',
};
export default async function Index({
  searchParams,
}: {
  searchParams: {
    code: string;
  };
}) {
  return <SettingsPopup />;
}
