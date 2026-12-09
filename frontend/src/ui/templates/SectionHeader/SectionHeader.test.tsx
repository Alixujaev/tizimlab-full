import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SectionHeader } from './SectionHeader';

describe('SectionHeader', () => {
  it('h2 text-lg, tavsif va amallar', () => {
    render(<SectionHeader title="Bo'lim" description="Izoh" actions={<span>Amal</span>} id="s1" />);
    const h = screen.getByRole('heading', { level: 2, name: "Bo'lim" });
    expect(h).toHaveClass('text-lg');
    expect(h).toHaveAttribute('id', 's1');
    expect(screen.getByText('Amal')).toBeInTheDocument();
  });
});
