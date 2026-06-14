import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../lib/AuthContext';
import { 
  LayoutDashboard, 
  FileEdit, 
  ListChecks, 
  Library, 
  BookOpen, 
  Briefcase, 
  FolderOpen, 
  UserCircle, 
  Settings,
  BrainCircuit,
  Users,
  FlaskConical
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface NavItem {
  icon: React.ComponentType<{ size: number; className?: string }>;
  label: string;
  path: string;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: 'Басты бет', path: '/dashboard' },
  { icon: BookOpen, label: 'AI теориясы', path: '/theory' },
  { icon: Briefcase, label: 'Практикалық тапсырмалар', path: '/practice' },
  { icon: FileEdit, label: 'ҚМЖ генераторы', path: '/generator' },
  { icon: ListChecks, label: 'Тапсырма генераторы', path: '/task-generator' },
  { icon: Library, label: 'Промпттар кітапханасы', path: '/prompt-library' },
  { icon: FolderOpen, label: 'Менің құжаттарым', path: '/documents' },
  { icon: FlaskConical, label: 'AI зертханасы', path: '/ai-lab' },
  { icon: Users, label: 'Қолданушылар', path: '/admin/users', adminOnly: true },
  { icon: UserCircle, label: 'Профиль', path: '/profile' },
  { icon: Settings, label: 'Баптаулар', path: '/settings' },
];

export const Sidebar: React.FC = () => {
  const { userData, isAdmin } = useAuth();
  const userInitials = (userData?.fullName || userData?.displayName || 'AI').slice(0, 2);

  const visibleNavItems = navItems.filter((item) => !item.adminOnly || isAdmin);

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 flex flex-col z-50">
      <div className="p-6 bg-blue-600 border-b border-white/10">
        <div className="flex items-center gap-2 text-white font-bold text-2xl tracking-tight select-none">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white backdrop-blur-sm">
            <BrainCircuit size={20} />
          </div>
          AI-Teach
        </div>
        <p className="text-blue-100 text-[10px] mt-1 uppercase tracking-widest font-semibold select-none">Цифрлық оқыту ортасы</p>
      </div>
      
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {visibleNavItems.map((item) => (
          <React.Fragment key={item.path}>
            {item.path === '/theory' && (
              <div className="pt-4 pb-2 px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest select-none">Оқу орталығы</div>
            )}
            <NavLink
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group text-sm font-medium",
                isActive 
                  ? "bg-blue-50 text-blue-700 font-semibold" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon size={18} className={cn(
                "transition-colors duration-200",
                "text-slate-400 group-hover:text-blue-600"
              )} />
              {item.label}
            </NavLink>
          </React.Fragment>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold border border-blue-200 shrink-0 uppercase select-none">
            {userInitials}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-slate-800 truncate">{userData?.fullName || userData?.displayName || 'Мұғалім'}</p>
            <p className="text-[10px] text-slate-500 uppercase font-bold select-none">
              {userData?.role === 'admin' ? 'Әкімші' : 'Мұғалім'}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
