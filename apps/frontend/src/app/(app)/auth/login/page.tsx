export const dynamic = 'force-dynamic';
import { Login } from '@gitroom/frontend/components/auth/login';
import { Metadata } from 'next';
import { brandPageTitle } from '@gitroom/helpers/utils/branding';
export const metadata: Metadata = {
  title: brandPageTitle('Login'),
  description: '',
};
export default async function Auth() {
  return <Login />;
}
