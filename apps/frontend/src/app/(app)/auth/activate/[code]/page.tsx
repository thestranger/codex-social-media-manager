export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import { AfterActivate } from '@gitroom/frontend/components/auth/after.activate';
import { brandPageTitle } from '@gitroom/helpers/utils/branding';
export const metadata: Metadata = {
  title: brandPageTitle('Activate Your Account'),
  description: '',
};
export default async function Auth() {
  return <AfterActivate />;
}
