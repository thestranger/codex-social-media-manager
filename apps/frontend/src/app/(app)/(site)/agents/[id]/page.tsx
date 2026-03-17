import { Metadata } from 'next';
import { Agent } from '@gitroom/frontend/components/agents/agent';
import { AgentChat } from '@gitroom/frontend/components/agents/agent.chat';
import { BRAND_AGENT_NAME } from '@gitroom/helpers/utils/branding';
export const metadata: Metadata = {
  title: BRAND_AGENT_NAME,
  description: '',
};
export default async function Page() {
  return (
    <AgentChat />
  );
}
