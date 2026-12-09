import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AiMark } from './AiMark';

describe('AiMark', () => {
  it('bezak: aria-hidden va gradient fon', () => {
    const { container } = render(<AiMark />);
    const el = container.firstElementChild!;
    expect(el).toHaveAttribute('aria-hidden', 'true');
    expect(el).toHaveClass('bg-ai-gradient');
  });

  it('active — miltillaydi', () => {
    const { container } = render(<AiMark active size="sm" />);
    expect(container.firstElementChild).toHaveClass('animate-pulse-soft', 'size-6');
  });
});
