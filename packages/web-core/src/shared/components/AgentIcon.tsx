import { BaseCodingAgent } from 'shared/types';
import { useTheme, getResolvedTheme } from '@/shared/hooks/useTheme';

type AgentIconProps = {
  agent: BaseCodingAgent | null | undefined;
  className?: string;
};

const assetBasePath =
  import.meta.env.BASE_URL === '/'
    ? ''
    : `/${import.meta.env.BASE_URL.replace(/^\/+|\/+$/g, '')}`;

function getAgentIconPath(name: string, suffix: string): string {
  return `${assetBasePath}/agents/${name}${suffix}.svg`;
}

export function getAgentName(
  agent: BaseCodingAgent | null | undefined
): string {
  if (!agent) return 'Agent';
  switch (agent) {
    case BaseCodingAgent.CLAUDE_CODE:
      return 'Claude Code';
    case BaseCodingAgent.AMP:
      return 'AMP';
    case BaseCodingAgent.GEMINI:
      return 'Gemini';
    case BaseCodingAgent.CODEX:
      return 'Codex';
    case BaseCodingAgent.OPENCODE:
      return 'OpenCode';
    case BaseCodingAgent.CURSOR_AGENT:
      return 'Cursor';
    case BaseCodingAgent.QWEN_CODE:
      return 'Qwen';
    case BaseCodingAgent.COPILOT:
      return 'Copilot';
    case BaseCodingAgent.DROID:
      return 'Droid';
  }
}

export function AgentIcon({ agent, className = 'h-4 w-4' }: AgentIconProps) {
  const { theme } = useTheme();
  const resolvedTheme = getResolvedTheme(theme);
  const isDark = resolvedTheme === 'dark';
  const suffix = isDark ? '-dark' : '-light';

  if (!agent) {
    return null;
  }

  const agentName = getAgentName(agent);
  let iconPath = '';

  switch (agent) {
    case BaseCodingAgent.CLAUDE_CODE:
      iconPath = getAgentIconPath('claude', suffix);
      break;
    case BaseCodingAgent.AMP:
      iconPath = getAgentIconPath('amp', suffix);
      break;
    case BaseCodingAgent.GEMINI:
      iconPath = getAgentIconPath('gemini', suffix);
      break;
    case BaseCodingAgent.CODEX:
      iconPath = getAgentIconPath('codex', suffix);
      break;
    case BaseCodingAgent.OPENCODE:
      iconPath = getAgentIconPath('opencode', suffix);
      break;
    case BaseCodingAgent.CURSOR_AGENT:
      iconPath = getAgentIconPath('cursor', suffix);
      break;
    case BaseCodingAgent.QWEN_CODE:
      iconPath = getAgentIconPath('qwen', suffix);
      break;
    case BaseCodingAgent.COPILOT:
      iconPath = getAgentIconPath('copilot', suffix);
      break;
    case BaseCodingAgent.DROID:
      iconPath = getAgentIconPath('droid', suffix);
      break;
    default:
      return null;
  }

  return <img src={iconPath} alt={agentName} className={className} />;
}
