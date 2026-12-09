import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FileItem } from './FileItem';

describe('FileItem', () => {
  it('nom, meta va amallar', () => {
    render(<FileItem name="hisobot.pdf" meta="1.2 MB" actions={<span>Yuklab olish</span>} />);
    expect(screen.getByText('hisobot.pdf')).toBeInTheDocument();
    expect(screen.getByText('1.2 MB')).toBeInTheDocument();
    expect(screen.getByText('Yuklab olish')).toBeInTheDocument();
  });

  it('as="li"', () => {
    render(
      <ul>
        <FileItem as="li" name="a.pdf" />
      </ul>,
    );
    expect(screen.getByRole('listitem')).toHaveTextContent('a.pdf');
  });
});
