import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../store/auth';
import { BottomTabs } from '../components/BottomTabs';

export function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="pb-20 min-h-screen bg-slate-50">
      <Outlet />
      <BottomTabs />
    </div>
  );
}
