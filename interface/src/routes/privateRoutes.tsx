import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../context/authContext';

const PrivateRoutes = () => {
  const { authState } = useAuth();

  if (authState.loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p>Carregando...</p>
      </div>
    );
  }

  if (!authState.user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default PrivateRoutes;
