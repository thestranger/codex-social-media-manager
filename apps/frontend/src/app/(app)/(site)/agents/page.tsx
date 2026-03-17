import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { BRAND_AGENT_NAME } from '@gitroom/helpers/utils/branding';

export const metadata: Metadata = {
  title: BRAND_AGENT_NAME,
  description: '',
};

export default async function Page() {
  return redirect('/agents/new');
}
