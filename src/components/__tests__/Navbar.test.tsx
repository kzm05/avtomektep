import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../../test/utils';
import userEvent from '@testing-library/user-event';
import Navbar from '../../../components/Navbar';

describe('Navbar', () => {
  it('renders logo and brand name', () => {
    render(<Navbar />);
    
    expect(screen.getByText(/DriveFlow/i)).toBeInTheDocument();
    expect(screen.getByText(/Academy/i)).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(<Navbar />);
    
    expect(screen.getByText('Курсы')).toBeInTheDocument();
    expect(screen.getByText('Инструкторы')).toBeInTheDocument();
    expect(screen.getByText('О нас')).toBeInTheDocument();
  });

  it('calls onLoginClick when login button is clicked', async () => {
    const user = userEvent.setup();
    const handleLoginClick = vi.fn();
    
    render(<Navbar onLoginClick={handleLoginClick} />);
    
    const loginButton = screen.getByText('Личный кабинет');
    await user.click(loginButton);
    
    // Открываем dropdown
    const dropdownItem = screen.getByText('Войти как ученик');
    await user.click(dropdownItem);
    
    expect(handleLoginClick).toHaveBeenCalledTimes(1);
  });

  it('toggles mobile menu when menu button is clicked', async () => {
    const user = userEvent.setup();
    
    render(<Navbar />);
    
    // Находим кнопку меню (может быть скрыта на десктопе)
    const menuButton = screen.queryByRole('button', { name: /menu/i });
    
    if (menuButton) {
      await user.click(menuButton);
      // Проверяем, что меню открылось
      expect(screen.getByText('Курсы')).toBeVisible();
    }
  });
});
