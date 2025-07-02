import NotAuthorized from './NotAuthorized';
import { useAuth } from '../contexts/AuthContext';

function RequireRole({ role, children }) {
  const {user} = useAuth();

  if (!user || user.role !== role) {
    return <NotAuthorized />;
  }

  return children;
}

export default RequireRole;
