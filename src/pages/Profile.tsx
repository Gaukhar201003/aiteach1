import React, { useState } from 'react';
import { User, Mail, Edit2, LogOut, Check, X, Camera, ShieldCheck } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';

export const Profile: React.FC = () => {
  const { userData, updateUserData } = useAuth();
  
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(userData?.fullName || '');
  const [photoURL, setPhotoURL] = useState(userData?.photoURL || '');
  const [isSaving, setIsSaving] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const startEditing = () => {
    setFullName(userData?.fullName || '');
    setPhotoURL(userData?.photoURL || '');
    setImgError(false);
    setMessage(null);
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setMessage({ type: 'error', text: 'Аты-жөнін енгізіңіз' });
      return;
    }
    
    setIsSaving(true);
    setMessage(null);
    try {
      if (updateUserData) {
        await updateUserData({
          fullName: fullName.trim(),
          photoURL: photoURL.trim() || null,
        });
        setMessage({ type: 'success', text: 'Өзгерістер сәтті сақталды!' });
        setIsEditing(false);
      }
    } catch (err) {
      console.error(err);
      setMessage({ type: 'error', text: 'Деректерді сақтау кезінде қате орын алды.' });
    } finally {
      setIsSaving(false);
    }
  };

  const roleLabel = userData?.role === 'admin' ? 'Әкімші' : 'Мұғалім';
  const userInitials = (userData?.fullName || 'М').slice(0, 2).toUpperCase();

  return (
    <div className="max-w-md mx-auto py-8 px-4">
      <div className="bg-white rounded-[2rem] border border-blue-100 shadow-xl shadow-blue-50/50 overflow-hidden">
        {/* Blue Header Accent */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-28 relative">
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
            {userData?.photoURL && !imgError ? (
              <img 
                src={userData.photoURL} 
                alt={userData.fullName} 
                className="w-24 h-24 rounded-full border-4 border-white object-cover bg-white shadow-md relative"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-24 h-24 rounded-full border-4 border-white bg-blue-50 flex items-center justify-center text-blue-700 font-bold text-2xl shadow-md uppercase select-none">
                {userInitials}
              </div>
            )}
          </div>
        </div>

        <div className="pt-16 pb-8 px-6 text-center">
          {!isEditing ? (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                  {userData?.fullName || 'Аты-жөні көрсетілмеген'}
                </h2>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 mt-2 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100 uppercase tracking-wide">
                  <ShieldCheck size={13} />
                  {roleLabel}
                </div>
              </div>

              <div className="text-left bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                    <Mail size={16} />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Email пошта</p>
                    <p className="text-xs font-semibold text-slate-700 truncate">{userData?.email || 'Көрсетілмеген'}</p>
                  </div>
                </div>
              </div>

              {message && (
                <div className={`p-3.5 rounded-xl text-xs font-semibold border ${
                  message.type === 'success' 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                    : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}>
                  {message.text}
                </div>
              )}

              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="button"
                  id="edit-profile-btn"
                  onClick={startEditing}
                  className="w-full h-11 flex items-center justify-center gap-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 active:scale-[0.98] transition-all text-sm cursor-pointer"
                >
                  <Edit2 size={16} /> Профильді өңдеу
                </button>
                <button
                  type="button"
                  id="signout-profile-btn"
                  onClick={() => signOut(auth)}
                  className="w-full h-11 flex items-center justify-center gap-2 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 active:scale-[0.98] transition-all text-sm cursor-pointer"
                >
                  <LogOut size={16} /> Жүйеден шығу
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSave} className="text-left space-y-5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Аты-жөні</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Толық аты-жөніңізді енгізіңіз"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-sm font-semibold focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-700"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Фото URL (міндетті емес)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <Camera size={16} />
                  </span>
                  <input
                    type="url"
                    value={photoURL}
                    onChange={(e) => setPhotoURL(e.target.value)}
                    placeholder="https://example.com/photo.jpg"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-sm font-semibold focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-slate-700"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Email (өзгертілмейді)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300">
                    <Mail size={16} />
                  </span>
                  <input
                    type="text"
                    readOnly
                    disabled
                    value={userData?.email || ''}
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-100 bg-slate-50 text-sm font-semibold text-slate-450 select-none outline-none cursor-not-allowed"
                  />
                </div>
              </div>

              {message && (
                <div className={`p-3.5 rounded-xl text-xs font-semibold border ${
                  message.type === 'success' 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                    : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}>
                  {message.text}
                </div>
              )}

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  disabled={isSaving}
                  className="flex-1 h-11 flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 active:scale-[0.98] transition-all text-xs disabled:opacity-50 cursor-pointer"
                >
                  <X size={15} /> Бас тарту
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex-1 h-11 flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 active:scale-[0.98] transition-all text-xs disabled:opacity-50 cursor-pointer"
                >
                  {isSaving ? 'Сақталуда...' : (
                    <>
                      <Check size={15} /> Сақтау
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
