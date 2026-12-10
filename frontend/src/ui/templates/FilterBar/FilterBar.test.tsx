import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import i18n from '@/i18n';
import { FilterBar } from './FilterBar';

beforeEach(async () => {
  await i18n.changeLanguage('uz');
});

describe('FilterBar', () => {
  it('guruh nomlangan, tozalash tugmasi', async () => {
    const onReset = vi.fn();
    render(
      <FilterBar onReset={onReset}>
        <span>filtr</span>
      </FilterBar>,
    );
    expect(screen.getByRole('group', { name: 'Filtrlar' })).toHaveTextContent('filtr');
    await userEvent.click(screen.getByRole('button', { name: 'Filtrlarni tozalash' }));
    expect(onReset).toHaveBeenCalled();
  });

  it("faol filtr yo'q — tozalash ko'rinmaydi", () => {
    render(
      <FilterBar onReset={() => undefined} canReset={false}>
        <span>f</span>
      </FilterBar>,
    );
    expect(screen.queryByRole('button')).toBeNull();
  });
});

describe('FilterBar (forma rejimi)', () => {
  it("role=search forma: Enter/qo'llash onSubmit, tozalash tugmasi va qo'shimcha qator", async () => {
    const onSubmit = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
    const onReset = vi.fn();
    render(
      <FilterBar
        onSubmit={onSubmit}
        onReset={onReset}
        submitLabel="Qo'llash"
        resetLabel="Tozalash"
        extra={<span>qo'shimcha</span>}
      >
        <input aria-label="lot" />
      </FilterBar>,
    );
    expect(screen.getByRole('search', { name: 'Filtrlar' })).toBeInTheDocument();
    expect(screen.getByText("qo'shimcha")).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('lot'), 'L1{Enter}');
    expect(onSubmit).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole('button', { name: "Qo'llash" }));
    await userEvent.click(screen.getByRole('button', { name: 'Tozalash' }));
    expect(onSubmit).toHaveBeenCalledTimes(2);
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});

describe('FilterBar (forma rejimi, mobil)', () => {
  const original = window.matchMedia;
  beforeEach(() => {
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    })) as unknown as typeof window.matchMedia;
  });
  afterEach(() => {
    window.matchMedia = original;
  });

  it("standart yig'iq; 'Filtrlar' tugmasi ochadi, qo'llangach yana yig'iladi", async () => {
    const onSubmit = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
    render(
      <FilterBar onSubmit={onSubmit} submitLabel="Qo'llash">
        <input aria-label="lot" />
      </FilterBar>,
    );
    const toggle = screen.getByRole('button', { name: 'Filtrlar' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByLabelText('lot')).not.toBeVisible();
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await userEvent.type(screen.getByLabelText('lot'), 'L1');
    await userEvent.click(screen.getByRole('button', { name: "Qo'llash" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});
