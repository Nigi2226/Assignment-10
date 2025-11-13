import {
  GoogleAuthProvider,
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { firebaseApp } from '../firebase/firebase.config';  // Or adjust path
const AuthContext = createContext(undefined);

const auth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPersistence(auth, browserLocalPersistence).catch((error) => {
      console.error('Failed to set auth persistence', error);
    });
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (currentUser) {
        const token = await currentUser.getIdToken();
        localStorage.setItem('access-token', token);
      } else {
        localStorage.removeItem('access-token');
      }
    });
    return () => unsubscribe();
  }, []);

  const register = useCallback(
    async ({ name, email, password, photoURL }) => {
      setLoading(true);
      try {
        const { user: newUser } = await createUserWithEmailAndPassword(
          auth,
          email,
          password,
        );
        if (name || photoURL) {
          await updateProfile(newUser, {
            displayName: name ?? newUser.displayName,
            photoURL: photoURL ?? newUser.photoURL,
          });
        }
        setUser({ ...newUser });
        return newUser;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const login = useCallback(async (email, password) => {
    setLoading(true);
    try {
      const { user: existingUser } = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      setUser(existingUser);
      return existingUser;
    } finally {
      setLoading(false);
    }
  }, []);

  const loginWithGoogle = useCallback(async () => {
    setLoading(true);
    try {
      const { user: providerUser } = await signInWithPopup(auth, googleProvider);
      setUser(providerUser);
      return providerUser;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await signOut(auth);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      register,
      login,
      loginWithGoogle,
      logout,
    }),
    [user, loading, register, login, loginWithGoogle, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

