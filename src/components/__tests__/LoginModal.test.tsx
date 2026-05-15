import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../../test/utils';
import userEvent from '@testing-library/user-event';
import LoginModal from '../../../components/LoginModal';

describe('LoginModal', () => {
  const mockOnClose = vi.fn();
  const mockOnDemoLogin = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not render when isOpen is false', () => {
    render(
      <LoginModal 
        isOpen={false} 
        onClose={mockOnClose} 
        onDemoLogin={mockOnDemoLogin} 
      />
    );
    
    expect(screen.queryByText('Вход')).not.toBeInTheDocument();
  });

  it('renders when isOpen is true', () => {
    render(
      <LoginModal 
        isOpen={true} 
        onClose={mockOnClose} 
        onDemoLogin={mockOnDemoLogin} 
      />
    );
    
    expect(screen.getByText('Вход')).toBeInTheDocument();
    expect(screen.getByLabelText(/электронная почта или иин/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/пароль/i)).toBeInTheDocument();
  });

  it('shows validation error for empty email/IIN', async () => {
    const user = userEvent.setup();
    
    render(
      <LoginModal 
        isOpen={true} 
        onClose={mockOnClose} 
        onDemoLogin={mockOnDemoLogin} 
      />
    );
    
    const submitButton = screen.getByRole('button', { name: /войти/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/поле обязательно для заполнения/i)).toBeInTheDocument();
    });
  });

  it('shows validation error for invalid email format', async () => {
    const user = userEvent.setup();
    
    render(
      <LoginModal 
        isOpen={true} 
        onClose={mockOnClose} 
        onDemoLogin={mockOnDemoLogin} 
      />
    );
    
    const emailInput = screen.getByLabelText(/электронная почта или иин/i);
    await user.type(emailInput, 'invalid-email');
    
    const submitButton = screen.getByRole('button', { name: /войти/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/корректный email или иин/i)).toBeInTheDocument();
    });
  });

  it('shows validation error for short password', async () => {
    const user = userEvent.setup();
    
    render(
      <LoginModal 
        isOpen={true} 
        onClose={mockOnClose} 
        onDemoLogin={mockOnDemoLogin} 
      />
    );
    
    const passwordInput = screen.getByLabelText(/пароль/i);
    await user.type(passwordInput, '12345'); // Меньше 6 символов
    
    const submitButton = screen.getByRole('button', { name: /войти/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/минимум 6 символов/i)).toBeInTheDocument();
    });
  });

  it('toggles password visibility', async () => {
    const user = userEvent.setup();
    
    render(
      <LoginModal 
        isOpen={true} 
        onClose={mockOnClose} 
        onDemoLogin={mockOnDemoLogin} 
      />
    );
    
    const passwordInput = screen.getByLabelText(/пароль/i) as HTMLInputElement;
    const toggleButton = screen.getByRole('button', { name: /показать пароль|скрыть пароль/i });
    
    expect(passwordInput.type).toBe('password');
    
    await user.click(toggleButton);
    expect(passwordInput.type).toBe('text');
    
    await user.click(toggleButton);
    expect(passwordInput.type).toBe('password');
  });

  it('calls onClose when close button is clicked', async () => {
    const user = userEvent.setup();
    
    render(
      <LoginModal 
        isOpen={true} 
        onClose={mockOnClose} 
        onDemoLogin={mockOnDemoLogin} 
      />
    );
    
    const closeButton = screen.getByRole('button', { name: /закрыть/i });
    await user.click(closeButton);
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('submits form with valid data', async () => {
    const user = userEvent.setup();
    
    render(
      <LoginModal 
        isOpen={true} 
        onClose={mockOnClose} 
        onDemoLogin={mockOnDemoLogin} 
      />
    );
    
    const emailInput = screen.getByLabelText(/электронная почта или иин/i);
    const passwordInput = screen.getByLabelText(/пароль/i);
    
    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');
    
    const submitButton = screen.getByRole('button', { name: /войти/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(mockOnDemoLogin).toHaveBeenCalled();
    }, { timeout: 2000 });
  });
});
