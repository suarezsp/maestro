import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../../test/axe';
import { Button } from '../../01-atoms/01.01-Button/Button';
import { Card } from './Card';

describe('Card', () => {
  it('clickable card is one real link named by its title; actions stay separate; passes axe', async () => {
    const onArchive = vi.fn();
    const { container } = render(
      <Card
        href="/proyectos/alas"
        title="Acme Corp"
        eyebrow="Proyecto"
        description="12 facturas · 3 pendientes"
        actions={
          <Button size="sm" onClick={onArchive}>
            Archivar
          </Button>
        }
      />,
    );
    const link = screen.getByRole('link', { name: 'Acme Corp' });
    expect(link).toHaveAttribute('href', '/proyectos/alas');
    expect(screen.getByRole('heading', { level: 3, name: 'Acme Corp' })).toBeInTheDocument();
    await userEvent.tab();
    expect(link).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Archivar' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(onArchive).toHaveBeenCalledOnce();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('static card has no link and keeps the heading level', () => {
    render(<Card title="Resumen" level={2} />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Resumen');
  });
});
