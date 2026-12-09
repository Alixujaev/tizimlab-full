import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Panel } from './Panel';

describe('Panel', () => {
  it('standart: muted ohang, rounded-lg, p-3', () => {
    render(<Panel>Matn</Panel>);
    expect(screen.getByText('Matn')).toHaveClass('rounded-lg', 'bg-surface-muted', 'p-3');
  });

  it('sarlavha va amallar', () => {
    render(
      <Panel title="Bo'lim" actions={<span>Amal</span>}>
        Ichi
      </Panel>,
    );
    expect(screen.getByRole('heading', { name: "Bo'lim" })).toBeInTheDocument();
    expect(screen.getByText('Amal')).toBeInTheDocument();
  });

  it('as — boshqa element', () => {
    render(
      <ul>
        <Panel as="li" tone="warning" padding="sm">
          Qator
        </Panel>
      </ul>,
    );
    const li = screen.getByRole('listitem');
    expect(li).toHaveClass('bg-warning-subtle', 'px-3');
  });
});
