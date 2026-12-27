import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../../test/axe';
import { AccountMenu } from './AccountMenu';

describe('AccountMenu', () => {
  it('avatar button names the account, opens the menu with the current profile, axe', async () => {
    const out = vi.fn();
    const { baseElement } = render(
      <AccountMenu
        name="Alex Rivera"
        items={[
          { id: 'p', label: 'Perfil', icon: 'user', current: true },
          { id: 's', label: 'Ajustes', icon: 'settings' },
          { type: 'separator', id: 'x' },
          { id: 'o', label: 'Cerrar sesión', icon: 'log-out', onSelect: out },
        ]}
      />,
    );
    const btn = screen.getByRole('button', { name: 'Account: Alex Rivera' });
    await userEvent.click(btn);
    expect(btn).toHaveAttribute('aria-expanded', 'true');
    expect(await screen.findByRole('menuitem', { name: 'Perfil' })).toHaveAttribute('aria-current', 'page');
    await waitFor(() => expect(screen.getByRole('menu')).toHaveAttribute('data-status', 'open'));
    expect(await axe(baseElement)).toHaveNoViolations();
    await userEvent.click(screen.getByRole('menuitem', { name: 'Cerrar sesión' }));
    expect(out).toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument(), { timeout: 3000 });
  });

  it('showName keeps the visible name inside the accessible name (2.5.3)', () => {
    render(
      <AccountMenu name="Alex Rivera" detail="alex@example.com" showName items={[{ id: 'p', label: 'Perfil' }]} />,
    );
    const btn = screen.getByRole('button', { name: /Alex Rivera/ });
    expect(btn).toHaveTextContent('alex@example.com');
  });
});
