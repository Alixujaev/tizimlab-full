import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AiPanel } from './AiPanel';

describe('AiPanel', () => {
  it('sarlavha — section nomi', () => {
    render(
      <AiPanel title="AI yordamchi" description="Izoh">
        Mazmun
      </AiPanel>,
    );
    expect(screen.getByRole('region', { name: 'AI yordamchi' })).toBeInTheDocument();
    expect(screen.getByText('Izoh')).toBeInTheDocument();
  });

  it('busy — aria-busy', () => {
    render(<AiPanel title="AI" busy />);
    expect(screen.getByRole('region', { name: 'AI' })).toHaveAttribute('aria-busy', 'true');
  });
});
