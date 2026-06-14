import React, { useEffect, useState } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestoreErrorHandler';
import { useAuth } from '../lib/AuthContext';
import { 
  Users, 
  UserCheck, 
  ShieldCheck, 
  Search, 
  Mail, 
  AlertTriangle,
  Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';

interface FireUser {
  uid: string;
  fullName: string;
  email: string;
  photoURL?: string | null;
  role: 'admin' | 'teacher';
  createdAt?: string;
  displayName?: string | null;
}

export const AdminUsers: React.FC = () => {
  const { currentUser, isAdmin } = useAuth();
  const [users, setUsers] = useState<FireUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        let snap;
        try {
          const usersRef = collection(db, "users");
          const q = query(usersRef, orderBy("createdAt", "desc"));
          snap = await getDocs(q);
        } catch (queryErr) {
          console.warn("Query with orderBy failed, falling back to direct collection fetch:", queryErr);
          const usersCol = collection(db, 'users');
          snap = await getDocs(usersCol);
        }

        const data: FireUser[] = [];
        snap.forEach(doc => {
          const u = doc.data() as FireUser;
          data.push(u);
        });

        // Client side sort fallback just in case
        data.sort((a, b) => {
          const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return dateB - dateA;
        });
        setUsers(data);
      } catch (err: any) {
        console.error("Admin users fetch error:", err);
        setError(
          err?.code === "permission-denied"
            ? "Firestore рұқсаты жоқ. firestore.rules файлын тексеріңіз."
            : "Қолданушыларды жүктеу мүмкін болмады."
        );
        // Log to Firebase error handler
        try {
          handleFirestoreError(err, OperationType.LIST, 'users');
        } catch (_) {}
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const totalUsers = users.length;
  const teachersCount = users.filter(u => u.role === 'teacher').length;
  const adminsCount = users.filter(u => u.role === 'admin').length;

  const getUserName = (u: FireUser) => {
    if (u.fullName && u.fullName.trim()) return u.fullName;
    if (u.displayName && u.displayName.trim()) return u.displayName;
    if (u.email) {
      const part = u.email.split('@')[0];
      if (part) return part;
    }
    return 'Аты көрсетілмеген';
  };

  const filteredUsers = users.filter(u => {
    const nameStr = getUserName(u).toLowerCase();
    const emailStr = (u.email || "").toLowerCase();
    const query = searchQuery.toLowerCase();
    return nameStr.includes(query) || emailStr.includes(query);
  });

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      <header className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Тіркелген қолданушылар</h1>
        <p className="text-slate-500 font-medium text-sm md:text-base max-w-2xl leading-relaxed">
          Платформаның барлық тіркелген қолданушылары (мұғалімдер мен әкімшілер) тізімі және статистикасы.
        </p>
      </header>

      {/* Debug Info Area */}
      <div className="p-4 bg-slate-100 border border-slate-200 rounded-2xl flex flex-col md:flex-row md:items-center justify-between text-xs font-semibold text-slate-600 gap-2">
        <div>Қазіргі аккаунт: <span className="font-bold text-slate-900">{currentUser?.email || 'Кірмеген'}</span></div>
        <div>Admin: <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${isAdmin ? 'bg-indigo-100 text-indigo-700' : 'bg-red-100 text-red-700'}`}>{isAdmin ? "Иә" : "Жоқ"}</span></div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5"
        >
          <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
            <Users size={28} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Жалпы қолданушылар саны</p>
            <p className="text-3xl font-black text-slate-900 mt-1">{loading ? '...' : totalUsers}</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5"
        >
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
            <UserCheck size={28} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Мұғалімдер саны</p>
            <p className="text-3xl font-black text-slate-900 mt-1">{loading ? '...' : teachersCount}</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5"
        >
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <ShieldCheck size={28} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Админдер саны</p>
            <p className="text-3xl font-black text-slate-900 mt-1">{loading ? '...' : adminsCount}</p>
          </div>
        </motion.div>
      </div>

      {/* Filter and Table Container */}
      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
        {/* Search Header */}
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-800 self-start md:self-center">Қолданушылар каталогы</h2>
          <div className="relative w-full md:w-80 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="Аты немесе Email арқылы іздеу..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-100 transition-all font-medium text-xs"
            />
          </div>
        </div>

        {/* Content body */}
        {loading ? (
          <div className="p-20 flex flex-col items-center justify-center text-slate-500 gap-3">
            <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
            <span className="text-sm font-semibold uppercase tracking-widest text-slate-400">Жүктелуде...</span>
          </div>
        ) : error ? (
          <div className="p-16 flex flex-col items-center justify-center text-center max-w-sm mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-red-500">
              <AlertTriangle size={24} />
            </div>
            <h3 className="font-bold text-slate-800">{error}</h3>
            <p className="text-xs text-slate-400 font-medium">Дерекқоққа қосылу кезінде қате орын алды немесе рұқсатыңыз жоқ.</p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-16 text-center max-w-sm mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 mx-auto">
              <Users size={24} />
            </div>
            <h3 className="font-bold text-slate-800">Әзірге қолданушы жоқ</h3>
            <p className="text-xs text-slate-400 font-medium">Іздеу сұранысына немесе базада ешқандай қолданушы табылмады.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50/20">
                  <th className="py-4 px-6 text-center w-20">Фото</th>
                  <th className="py-4 px-6">Аты-жөні</th>
                  <th className="py-4 px-6">Email</th>
                  <th className="py-4 px-6 w-32 text-center">Рөлі</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map((u) => (
                  <tr key={u.uid} className="hover:bg-slate-50/50 transition-colors">
                    {/* User profile photo column */}
                    <td className="py-4 px-6">
                      <div className="flex justify-center">
                        {u.photoURL ? (
                          <img 
                            src={u.photoURL} 
                            alt={getUserName(u)} 
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-full object-cover border border-slate-200"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm uppercase">
                            { getUserName(u).slice(0, 2) }
                          </div>
                        )}
                      </div>
                    </td>

                    {/* FullName column */}
                    <td className="py-4 px-6 text-sm font-semibold text-slate-800">
                      {getUserName(u)}
                    </td>

                    {/* Email column */}
                    <td className="py-4 px-6 text-xs font-semibold text-slate-500">
                      <span className="flex items-center gap-2">
                        <Mail size={14} className="text-slate-300" />
                        {u.email}
                      </span>
                    </td>

                    {/* Role column */}
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-flex px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                        u.role === 'admin' 
                          ? 'bg-indigo-50 border-indigo-100 text-indigo-600' 
                          : 'bg-emerald-50 border-emerald-100 text-emerald-600'
                      }`}>
                        {u.role === 'admin' ? 'Админ' : 'Мұғалім'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
