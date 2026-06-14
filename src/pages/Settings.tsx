import React, { useState, useEffect } from 'react';
import { 
  Settings as SettingsIcon, 
  Moon, 
  Sun, 
  Type, 
  User, 
  Mail, 
  ShieldCheck, 
  Lock, 
  LogOut, 
  Save 
} from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { auth } from '../lib/firebase';
import { signOut, sendPasswordResetEmail } from 'firebase/auth';

export const Settings: React.FC = () => {
  const { userData, updateUserData } = useAuth();

  // Local state for interactive settings sync
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [fontSize, setFontSizeState] = useState(() => localStorage.getItem('fontSize') || 'medium');
  
  // Account editing state
  const [fullName, setFullName] = useState(userData?.fullName || '');
  const [isSavingName, setIsSavingName] = useState(false);
  const [nameMessage, setNameMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Password reset state
  const [resetSent, setResetSent] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);

  // Sync state with userData on load
  useEffect(() => {
    if (userData?.fullName) {
      setFullName(userData.fullName);
    }
  }, [userData]);

  // Handle Theme Switch
  const toggleTheme = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Handle Font Size Switch
  const changeFontSize = (newSize: string) => {
    setFontSizeState(newSize);
    localStorage.setItem('fontSize', newSize);
    if (newSize === 'small') {
      document.documentElement.style.fontSize = '14px';
    } else if (newSize === 'large') {
      document.documentElement.style.fontSize = '18px';
    } else {
      document.documentElement.style.fontSize = '16px';
    }
  };

  // Save Name action
  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setNameMessage({ type: 'error', text: 'Аты-жөнін енгізіңіз' });
      return;
    }
    
    setIsSavingName(true);
    setNameMessage(null);
    try {
      if (updateUserData) {
        await updateUserData({
          fullName: fullName.trim(),
        });
        setNameMessage({ type: 'success', text: 'Аты-жөніңіз сәтті сақталды!' });
      } else {
        throw new Error('Update function missing');
      }
    } catch {
      setNameMessage({ type: 'error', text: 'Қате орын алды, қайта байқап көріңіз.' });
    } finally {
      setIsSavingName(false);
    }
  };

  // Send Password Reset
  const handlePasswordReset = async () => {
    if (!auth.currentUser?.email) {
      setResetError('Қолданушының email мекенжайы табылмады.');
      return;
    }
    try {
      setResetSent(false);
      setResetError(null);
      await sendPasswordResetEmail(auth, auth.currentUser.email);
      setResetSent(true);
    } catch {
      setResetError('Құпия сөзді қайта орнату хатын жіберу мүмкін болмады.');
    }
  };

  const roleLabel = userData?.role === 'admin' ? 'Әкімші' : 'Мұғалім';

  return (
    <div className="max-w-3xl mx-auto py-6 px-4 space-y-6">
      <header className="flex items-center gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
          <SettingsIcon size={20} />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white tracking-tight">Баптаулар</h1>
          <p className="text-xs text-slate-400 font-medium">Платформа көрінісі мен жеке профиль параметрлерін реттеу</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CARD 1: VIEW / APPEARANCE */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6 flex flex-col justify-between h-fit">
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Sun size={16} className="text-blue-600" /> ⚙️ Көрініс
            </h3>

            {/* Dark Mode Switcher */}
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Түнгі режим</span>
                <p className="text-[10px] text-slate-400">Ыңғайлы режим таңдаңыз</p>
              </div>
              <div className="bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl flex gap-1">
                <button
                  type="button"
                  onClick={() => toggleTheme('light')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all outline-none ${
                    theme === 'light' 
                      ? 'bg-white text-slate-800 shadow-sm' 
                      : 'text-slate-450 hover:text-slate-700'
                  }`}
                >
                  <Sun size={14} /> Ашық
                </button>
                <button
                  type="button"
                  onClick={() => toggleTheme('dark')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all outline-none ${
                    theme === 'dark' 
                      ? 'bg-slate-700 text-white shadow-sm' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Moon size={14} /> Түнгі
                </button>
              </div>
            </div>

            {/* Font Size Selecting */}
            <div className="flex items-center justify-between gap-4 pt-2">
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Қаріп өлшемі</span>
                <p className="text-[10px] text-slate-400">Мәтіндердің өлшемі</p>
              </div>
              <div className="bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl flex gap-1">
                {(['small', 'medium', 'large'] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => changeFontSize(size)}
                    className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all outline-none ${
                      fontSize === size 
                        ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-white shadow-sm' 
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    {size === 'small' ? 'Кіші' : size === 'large' ? 'Үлкен' : 'Орташа'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CARD 2: ACCOUNT INFORMATION */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-5">
          <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <User size={16} className="text-blue-600" /> 👤 Аккаунт
          </h3>

          <form onSubmit={handleSaveName} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Аты-жөні</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <User size={14} />
                </span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Аты-жөніңізді енгізіңіз"
                  className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Email (өзгертілмейді)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 opacity-65">
                  <Mail size={14} />
                </span>
                <input
                  type="text"
                  readOnly
                  disabled
                  value={userData?.email || ''}
                  className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-450 dark:text-slate-500 outline-none cursor-not-allowed select-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Рөлі</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <ShieldCheck size={14} />
                </span>
                <input
                  type="text"
                  readOnly
                  disabled
                  value={roleLabel}
                  className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-500 outline-none select-none"
                />
              </div>
            </div>

            {nameMessage && (
              <div className={`p-3 rounded-xl text-xs font-semibold border ${
                nameMessage.type === 'success' 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900' 
                  : 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900'
              }`}>
                {nameMessage.text}
              </div>
            )}

            <button
              type="submit"
              disabled={isSavingName}
              className="w-full h-10 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 active:scale-[0.98] transition-all text-xs flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
            >
              <Save size={14} /> Сақтау
            </button>
          </form>
        </section>

        {/* CARD 3: SECURITY */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-5 md:col-span-2">
          <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <Lock size={16} className="text-blue-600" /> 🔒 Қауіпсіздік
          </h3>

          {resetSent && (
            <div className="p-3 rounded-xl text-xs font-semibold border bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900">
              Құпия сөзді өзгерту нұсқаулықтары {auth.currentUser?.email} поштасына сәтті жіберілді. Поштаңызды тексеріңіз.
            </div>
          )}

          {resetError && (
            <div className="p-3 rounded-xl text-xs font-semibold border bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900">
              {resetError}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handlePasswordReset}
              className="flex-1 h-10 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Lock size={14} /> Құпия сөзді өзгерту
            </button>
            <button
              type="button"
              onClick={() => signOut(auth)}
              className="flex-1 h-10 border border-rose-200 dark:border-rose-900/50 hover:bg-rose-50/50 dark:hover:bg-rose-950/20 text-rose-600 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all cursor-pointer"
            >
              <LogOut size={14} /> Аккаунттан шығу
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
