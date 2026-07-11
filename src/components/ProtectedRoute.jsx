import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, allowRole }) {
  const { currentUser, profile, loading } = useAuth();

  if (loading) {
    return <div className="page">Checking access...</div>;
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowRole && profile?.role !== allowRole) {
    return <div className="page">You do not have access to this page.</div>;
  }

  return children;
}
