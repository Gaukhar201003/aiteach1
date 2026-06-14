import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from './firebase';
import { doc, getDoc, setDoc, getDocFromServer } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from './firestoreErrorHandler';

export const ADMIN_EMAIL = "gauhartoktamys1@gmail.com";

interface AuthContextType {
  user: User | null;
  currentUser: User | null;
  loading: boolean;
  userData: any | null;
  userProfile: any | null;
  isAdmin: boolean;
  updateUserData?: (newData: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({ 
  user: null, 
  currentUser: null, 
  loading: true, 
  userData: null, 
  userProfile: null, 
  isAdmin: false,
  updateUserData: async () => {}
});

// Test connection on boot
const testConnection = async () => {
  try {
    // Only test if we haven't tested recently or just try once
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error: any) {
    if (error.message?.includes('the client is offline')) {
      console.error("Please check your Firebase configuration or internet connection.");
    }
  }
};
testConnection();

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        try {
          const snap = await getDoc(userRef);
          const isUserAdmin = user.email === ADMIN_EMAIL;
          if (snap.exists()) {
            let data = snap.data();
            if (isUserAdmin && data.role !== 'admin') {
              // Automatically upgrade to admin
              data.role = 'admin';
              await setDoc(userRef, { role: 'admin' }, { merge: true });
            }
            setUserData(data);
          } else {
            // Initialize first time
            const fallbackName = user.displayName || user.email?.split('@')[0] || 'Аты көрсетілмеген';
            const newData = {
              uid: user.uid,
              fullName: fallbackName,
              email: user.email,
              photoURL: user.photoURL || null,
              role: isUserAdmin ? 'admin' : 'teacher',
              createdAt: new Date().toISOString()
            };
            await setDoc(userRef, newData);
            setUserData(newData);
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
        }
      } else {
        setUserData(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const updateUserData = async (newDataFields: Partial<any>) => {
    if (!user) return;
    const userRef = doc(db, 'users', user.uid);
    try {
      await setDoc(userRef, newDataFields, { merge: true });
      setUserData((prev: any) => {
        if (!prev) return prev;
        return { ...prev, ...newDataFields };
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
      throw error;
    }
  };

  const isAdmin = userData?.role === 'admin' || user?.email === ADMIN_EMAIL;

  return (
    <AuthContext.Provider value={{ 
      user, 
      currentUser: user, 
      loading, 
      userData, 
      userProfile: userData, 
      isAdmin,
      updateUserData
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
