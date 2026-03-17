import { Metadata } from 'next';
import { Agent } from '@gitroom/frontend/components/agents/agent';
import { BRAND_AGENT_NAME } from '@gitroom/helpers/utils/branding';
export const metadata: Metadata = {
  title: BRAND_AGENT_NAME,
  description: 'agents',
};
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Agent>{children}</Agent>;
}
