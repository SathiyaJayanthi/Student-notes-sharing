import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signOut as firebaseSignOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, firebaseConfigured } from '../firebase/config';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firebaseConfigured || !auth || !db) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user);
        const profileRef = doc(db, 'users', user.uid);
        const profileSnap = await getDoc(profileRef);
        setProfile(profileSnap.exists() ? profileSnap.data() : null);
      } else {
        setCurrentUser(null);
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signupProfile = async ({ uid, email, name, department, semester, role = 'student' }) => {
    if (!firebaseConfigured || !db) {
      return;
    }

    const profileRef = doc(db, 'users', uid);
    await setDoc(profileRef, {
      name,
      email,
      department,
      semester,
      role,
      createdAt: new Date(),
    });
    setProfile({ name, email, department, semester, role });
  };

  const logout = async () => {
    if (!firebaseConfigured || !auth) {
      return;
    }

    await firebaseSignOut(auth);
  };

  const value = useMemo(() => ({
    currentUser,
    profile,
    loading,
    signupProfile,
    logout,
  }), [currentUser, profile, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
