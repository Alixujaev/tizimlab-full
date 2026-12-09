import { AiBadge } from '@/ui';
import type { AiFieldMark } from './useAiFill';

const needsCheck = (mark: AiFieldMark | undefined) =>
  mark?.confidence === 'low' || mark?.confidence === 'medium';

/** AI to'ldirgan maydon belgisi (FormField `labelAside`); past/o'rta ishonch — "Tekshiring". */
export function AiFieldBadge({ mark }: { mark: AiFieldMark | undefined }) {
  if (!mark) return null;
  return <AiBadge confidence={mark.confidence} />;
}

/**
 * FormField uchun: belgi va fon — AI qoralamasi (yumshoq binafsha), past/o'rta ishonchda — ogohlantiruvchi.
 * Foydalanuvchi maydonni tahrirlasa belgi va fon yo'qoladi (useAiFill).
 */
export function aiFieldProps(mark: AiFieldMark | undefined) {
  return {
    labelAside: mark ? <AiFieldBadge mark={mark} /> : undefined,
    className: !mark
      ? undefined
      : needsCheck(mark)
        ? 'rounded-lg border border-warning-line bg-warning-subtle p-2'
        : 'rounded-lg border border-ai-line bg-ai-subtle p-2',
  };
}
