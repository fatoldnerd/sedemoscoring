import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

const mockUseAuth = vi.fn();

vi.mock('../hooks/useAuth', () => ({
  useAuth: () => mockUseAuth(),
}));

const renderWithRouter = () =>
  render(
    <MemoryRouter initialEntries={['/dashboard']}>
      <Routes>
        <Route path="/login" element={<div>Login Page</div>} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <div>Dashboard Content</div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>
  );

describe('ProtectedRoute', () => {
  beforeEach(() => {
    mockUseAuth.mockReset();
  });

  it('shows loading state while auth initializes', () => {
    mockUseAuth.mockReturnValue({ currentUser: null, loading: true });
    renderWithRouter();
    expect(screen.getByText(/Loading authentication/i)).toBeInTheDocument();
  });

  it('redirects to login when user is missing', () => {
    mockUseAuth.mockReturnValue({ currentUser: null, loading: false });
    renderWithRouter();
    expect(screen.getByText(/Login Page/i)).toBeInTheDocument();
  });

  it('renders children when user is authenticated', () => {
    mockUseAuth.mockReturnValue({ currentUser: { uid: 'abc' }, loading: false });
    renderWithRouter();
    expect(screen.getByText(/Dashboard Content/i)).toBeInTheDocument();
  });
});

