import {
  GoogleLogoIcon,
  HardDriveIcon,
  SparkleIcon,
} from '@phosphor-icons/react';
import { cn } from '../lib/cn';

const assetBasePath =
  import.meta.env.BASE_URL === '/'
    ? ''
    : `/${import.meta.env.BASE_URL.replace(/^\/+|\/+$/g, '')}`;

function getAgentIconPath(name: string, suffix: string): string {
  return `${assetBasePath}/agents/${name}${suffix}.svg`;
}

interface ModelProviderIconProps {
  providerId: string;
  theme?: 'light' | 'dark';
}

export function ModelProviderIcon({
  providerId,
  theme = 'light',
}: ModelProviderIconProps) {
  const suffix = theme === 'dark' ? '-dark' : '-light';
  const id = providerId.toLowerCase();
  const className = cn('size-icon-sm', 'flex-shrink-0');

  if (id.includes('anthropic') || id.includes('claude')) {
    return (
      <img
        src={getAgentIconPath('claude', suffix)}
        alt="Anthropic"
        className={className}
      />
    );
  }

  if (id.includes('openai') || id.includes('gpt')) {
    return (
      <img
        src={getAgentIconPath('codex', suffix)}
        alt="OpenAI"
        className={className}
      />
    );
  }

  if (id.includes('google') || id.includes('gemini')) {
    return <GoogleLogoIcon className={className} />;
  }

  if (
    id.includes('local') ||
    id.includes('ollama') ||
    id.includes('llama') ||
    id.includes('server')
  ) {
    return <HardDriveIcon className={className} />;
  }

  return <SparkleIcon className={className} />;
}
