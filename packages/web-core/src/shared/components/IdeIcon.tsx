import { Code2 } from 'lucide-react';
import { EditorType } from 'shared/types';
import { useTheme, getResolvedTheme } from '@/shared/hooks/useTheme';
import { getIdeName } from '@/shared/lib/ideName';

type IdeIconProps = {
  editorType?: EditorType | null;
  className?: string;
};

const assetBasePath =
  import.meta.env.BASE_URL === '/'
    ? ''
    : `/${import.meta.env.BASE_URL.replace(/^\/+|\/+$/g, '')}`;

function getIdeIconPath(name: string): string {
  return `${assetBasePath}/ide/${name}.svg`;
}

export function IdeIcon({ editorType, className = 'h-4 w-4' }: IdeIconProps) {
  const { theme } = useTheme();
  const resolvedTheme = getResolvedTheme(theme);
  const isDark = resolvedTheme === 'dark';

  const ideName = getIdeName(editorType);
  let ideIconPath = '';

  if (!editorType || editorType === EditorType.CUSTOM) {
    // Generic fallback for other IDEs or no IDE configured
    return <Code2 className={className} />;
  }

  switch (editorType) {
    case EditorType.VS_CODE:
      ideIconPath = isDark
        ? getIdeIconPath('vscode-dark')
        : getIdeIconPath('vscode-light');
      break;
    case EditorType.VS_CODE_INSIDERS:
      ideIconPath = getIdeIconPath('vscode-insiders');
      break;
    case EditorType.CURSOR:
      ideIconPath = isDark
        ? getIdeIconPath('cursor-dark')
        : getIdeIconPath('cursor-light');
      break;
    case EditorType.WINDSURF:
      ideIconPath = isDark
        ? getIdeIconPath('windsurf-dark')
        : getIdeIconPath('windsurf-light');
      break;
    case EditorType.INTELLI_J:
      ideIconPath = getIdeIconPath('intellij');
      break;
    case EditorType.ZED:
      ideIconPath = isDark
        ? getIdeIconPath('zed-dark')
        : getIdeIconPath('zed-light');
      break;
    case EditorType.XCODE:
      ideIconPath = getIdeIconPath('xcode');
      break;
    case EditorType.GOOGLE_ANTIGRAVITY:
      ideIconPath = isDark
        ? getIdeIconPath('antigravity-dark')
        : getIdeIconPath('antigravity-light');
      break;
  }

  return <img src={ideIconPath} alt={ideName} className={className} />;
}
