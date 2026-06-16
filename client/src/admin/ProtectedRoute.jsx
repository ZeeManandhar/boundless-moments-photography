import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { LoadingState } from '../components/StateBlocks.jsx';

export default function ProtectedRoute({ children }) {
  const { admin, loading } = useAuth();

  if (loading) {
    return <LoadingState label="Checking admin session..." />;
  }

  return admin ? children : <Navigate to="/admin/login" replace />;
}
