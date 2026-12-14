import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { vi } from 'vitest';
import ProtectedRoute from './ProtectedRoute.jsx';
import { useAuth } from '../AuthContext.jsx';

vi.mock('../AuthContext.jsx', () => ({ useAuth: vi.fn() }));

function show(props = {}) {
  render(
    <MemoryRouter initialEntries={['/secret']}>
      <Routes>
        <Route path="/" element={<p>Home page</p>} />
        <Route path="/signin" element={<p>Sign in page</p>} />
        <Route
          path="/secret"
          element={<ProtectedRoute {...props}><p>Secret page</p></ProtectedRoute>}
        />
      </Routes>
    </MemoryRouter>
  );
}

describe('ProtectedRoute', () => {
  it('shows loading while the session is being checked', () => {
    useAuth.mockReturnValue({ currentUser: null, checking: true, isAdmin: false });
    show();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('sends a logged out visitor to the sign in page', () => {
    useAuth.mockReturnValue({ currentUser: null, checking: false, isAdmin: false });
    show();
    expect(screen.getByText('Sign in page')).toBeInTheDocument();
  });

  it('sends a regular user away from an admin only page', () => {
    useAuth.mockReturnValue({ currentUser: { name: 'Sam' }, checking: false, isAdmin: false });
    show({ adminOnly: true });
    expect(screen.getByText('Home page')).toBeInTheDocument();
  });

  it('lets an admin into an admin only page', () => {
    useAuth.mockReturnValue({ currentUser: { name: 'Admin' }, checking: false, isAdmin: true });
    show({ adminOnly: true });
    expect(screen.getByText('Secret page')).toBeInTheDocument();
  });
});
