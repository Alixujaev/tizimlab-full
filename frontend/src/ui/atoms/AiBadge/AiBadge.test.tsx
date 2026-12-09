import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AiBadge } from './AiBadge';

describe('AiBadge', () => {
  it('yuqori ishonch — faqat AI belgisi', () => {
    render(<AiBadge confidence="high" />);
    expect(screen.getByText('AI')).toBeInTheDocument();
    expect(screen.queryByText('Tekshiring')).not.toBeInTheDocument();
  });

  it('o\'rta/past ishonch — "Tekshiring" ham chiqadi', () => {
    render(<AiBadge confidence="low" />);
    expect(screen.getByText('Tekshiring')).toBeInTheDocument();
  });

  it('hideCheck — ogohlantirish yashiriladi', () => {
    render(<AiBadge confidence="medium" hideCheck />);
    expect(screen.queryByText('Tekshiring')).not.toBeInTheDocument();
  });
});
