import { Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';

export default function ProtectedRoute({ children, adminOnly = false }) 
{
  const { currentUser, checking, isAdmin } = useAuth();
  if (checking) return <p>Loading...</p>;
  if (!currentUser) return <Navigate to="/signin" replace />;
  if (adminOnly && !isAdmin) return <Navigate to="/" replace />;
  return children;
}
