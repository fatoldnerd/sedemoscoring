import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LoginPage from './LoginPage';

const mockLoginWithGoogle = vi.fn(() => Promise.resolve());
const mockLoginWithEmail = vi.fn(() => Promise.resolve());
const mockNavigate = vi.fn();

vi.mock('../hooks/useAuth', () => ({
  useAuth: () => ({
    loginWithGoogle: mockLoginWithGoogle,
    loginWithEmail: mockLoginWithEmail,
  }),
}));

vi.mock('../contexts/DarkModeContext', () => ({
  useDarkMode: () => ({
    isDarkMode: false,
    toggleDarkMode: vi.fn(),
  }),
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => ({ state: undefined }),
  };
});

describe('LoginPage', () => {
  beforeEach(() => {
    mockLoginWithGoogle.mockClear();
    mockLoginWithEmail.mockClear();
    mockNavigate.mockClear();
  });

  it('calls Google login when the button is clicked', async () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /continue with google/i }));

    await waitFor(() => expect(mockLoginWithGoogle).toHaveBeenCalled());
  });

  it('submits email/password credentials', async () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'user@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'secret123' },
    });
    fireEvent.submit(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() =>
      expect(mockLoginWithEmail).toHaveBeenCalledWith('user@example.com', 'secret123')
    );
  });
});

