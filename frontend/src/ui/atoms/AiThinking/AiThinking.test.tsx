import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AiThinking } from './AiThinking';

describe('AiThinking', () => {
  it("status sifatida matnni ko'rsatadi", () => {
    render(<AiThinking>O'qilmoqda</AiThinking>);
    expect(screen.getByRole('status')).toHaveTextContent("O'qilmoqda");
  });
});
