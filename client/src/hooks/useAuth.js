import { useAuth } from '../providers/AuthProvider';

export default function useAuthContext() {
  return useAuth();
}

