import { AuthContext } from './AuthContext';
import useAuth from '../features/auth/useAuth';

function AuthProvider({ children }) {
  const authData = useAuth();

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;