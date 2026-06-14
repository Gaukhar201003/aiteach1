import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrainCircuit, Loader2 } from 'lucide-react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestoreErrorHandler';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const ADMIN_EMAIL = "gauhartoktamys1@gmail.com";

  const initializeUserData = async (uid: string, email: string | null, name: string | null, photoURL: string | null = null) => {
    const userRef = doc(db, 'users', uid);
    try {
      const userDoc = await getDoc(userRef);
      const isUserAdmin = email === ADMIN_EMAIL;
      if (!userDoc.exists()) {
        const fallbackName = name || email?.split('@')[0] || 'Аты көрсетілмеген';
        await setDoc(userRef, {
          uid,
          fullName: fallbackName,
          email,
          photoURL: photoURL || null,
          role: isUserAdmin ? 'admin' : 'teacher',
          createdAt: new Date().toISOString()
        });
      } else {
        const currData = userDoc.data();
        if (isUserAdmin && currData.role !== 'admin') {
          await setDoc(userRef, { role: 'admin' }, { merge: true });
        }
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError('');
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      await initializeUserData(result.user.uid, result.user.email, result.user.displayName, result.user.photoURL);
      navigate('/dashboard');
    } catch (err: any) {
      console.error('Google Auth Error:', err);
      if (err.code === 'auth/operation-not-allowed') {
        setError('Firebase консолінде Google арқылы кіру әдісі (Google Sign-In) қосылмаған. Мына сілтеме арқылы Firebase консоліне өтіп, оны іске қосыңыз.');
      } else {
        setError('Google арқылы кіру кезінде қате орын алды.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between p-6">
      {/* Header */}
      <header className="max-w-7xl mx-auto w-full flex justify-between items-center py-4">
        <div className="flex items-center gap-2 font-bold text-2xl text-blue-600 select-none">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            <BrainCircuit size={20} />
          </div>
          AI-Teach
        </div>
        <Link 
          to="/auth?mode=login" 
          className="border border-blue-600 text-blue-600 hover:bg-blue-50 font-bold px-6 py-2 rounded-xl transition-all text-sm"
        >
          Кіру
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center max-w-4xl mx-auto w-full my-12">
        <div className="text-center space-y-8 max-w-2xl px-4">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-tight">
              AI-Teach
            </h1>
            <p className="text-slate-600 text-base md:text-lg font-medium leading-relaxed">
              Мұғалімдерге арналған жасанды интеллект платформасы.
            </p>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl text-xs font-semibold">
              {error}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/auth?mode=login" 
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-black px-10 py-4 rounded-2xl text-xs uppercase tracking-widest transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
            >
              Платформаға кіру
            </Link>
            
            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full sm:w-auto bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold px-8 py-4 rounded-2xl text-xs transition-all flex items-center justify-center gap-3 shadow-sm disabled:opacity-50"
            >
              {loading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              )}
              Google арқылы кіру
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto w-full py-8 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
        <div>&copy; AI-Teach</div>
        <div className="flex gap-6">
          <span>Қазақстан</span>
        </div>
      </footer>
    </div>
  );
};
