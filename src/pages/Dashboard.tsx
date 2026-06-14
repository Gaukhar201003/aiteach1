import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileEdit, 
  ListChecks, 
  Library, 
  BookOpen, 
  Briefcase, 
  FolderOpen,
  ArrowRight,
  FlaskConical
} from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { Link } from 'react-router-dom';

const dashboardCards = [
  {
    icon: BookOpen,
    title: 'AI теориясы',
    description: 'Жасанды интеллект негіздері, әдістемелері және оны білім саласында тиімді қолданудың теориялық негіздері.',
    path: '/theory',
    color: 'border-slate-200 hover:border-blue-300 text-blue-600 hover:bg-slate-50/50'
  },
  {
    icon: Briefcase,
    title: 'Практикалық тапсырмалар',
    description: 'Теориялық біліміңізді іс жүзінде шыңдап, AI арқылы практикалық тапсырмаларды орындаңыз және тексеріңіз.',
    path: '/practice',
    color: 'border-slate-200 hover:border-blue-300 text-blue-600 hover:bg-slate-50/50'
  },
  {
    icon: FileEdit,
    title: 'ҚМЖ генераторы',
    description: 'Пән, сынып, тақырып бойынша заманауи және мемлекеттік стандарттарға сәйкес сабақ жоспарын әзірлеу.',
    path: '/generator',
    color: 'border-slate-200 hover:border-blue-300 text-blue-600 hover:bg-slate-50/50'
  },
  {
    icon: ListChecks,
    title: 'Тапсырма генераторы',
    description: 'Блум таксономиясы бойынша оқушыларға арналған сұрақтар мен білім тексеру әрекеттерін құрастыру құралы.',
    path: '/task-generator',
    color: 'border-slate-200 hover:border-blue-300 text-blue-600 hover:bg-slate-50/50'
  },
  {
    icon: Library,
    title: 'Промпттар кітапханасы',
    description: 'Сабақ беруге көмектесетін дайын жасанды интеллект нұсқаулықтары (промпттар) жинағы.',
    path: '/prompt-library',
    color: 'border-slate-200 hover:border-blue-300 text-blue-600 hover:bg-slate-50/50'
  },
  {
    icon: FolderOpen,
    title: 'Менің құжаттарым',
    description: 'Генерацияланған барлық сабақ жоспарлары, тапсырмалар мен сақталған материалдар каталогы.',
    path: '/documents',
    color: 'border-slate-200 hover:border-blue-300 text-blue-600 hover:bg-slate-50/50'
  },
  {
    icon: FlaskConical,
    title: 'AI зертханасы',
    description: 'Оқушыларға жасанды интеллект пен blockchain жұмысын тәжірибе арқылы түсіндіретін интерактивті зертхана.',
    path: '/ai-lab',
    color: 'border-slate-200 hover:border-blue-300 text-blue-600 hover:bg-slate-50/50'
  },
];

export const Dashboard: React.FC = () => {
  const { userData } = useAuth();
  const userName = userData?.fullName || userData?.displayName || 'Мұғалім';

  return (
    <div className="space-y-8 py-4">
      {/* Welcome Header Container */}
      <div className="bg-blue-600 rounded-3xl p-8 md:p-10 text-white shadow-sm border border-blue-700">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-black mb-3 select-none">
            Қайырлы күн, {userName}!
          </h1>
          <p className="text-blue-100 font-medium text-sm md:text-base max-w-2xl leading-relaxed">
            AI-Teach цифрлық оқыту ортасына қош келдіңіз. Сабақ жоспарлау, тапсырмалар генерациялау және ЖИ теориялық негіздерін үйренудің жеңілдетілген форматы. Қажетті құралды таңдаңыз:
          </p>
        </motion.div>
      </div>

      {/* Main Grid of Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dashboardCards.map((card, idx) => (
          <motion.div
            key={card.path}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            whileHover={{ y: -4 }}
            className={`bg-white rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md ${card.color}`}
          >
            <div>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 bg-blue-50 text-blue-600 border border-blue-100">
                <card.icon size={20} />
              </div>
              <h3 className="text-md font-bold text-slate-900 mb-2">{card.title}</h3>
              <p className="text-slate-500 text-xs font-medium leading-relaxed mb-6">{card.description}</p>
            </div>
            
            <Link 
              to={card.path}
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-blue-600 hover:text-blue-700 transition-colors mt-auto select-none"
            >
              Кіру <ArrowRight size={14} />
            </Link>
          </motion.div>
        ))}
      </div>

      <footer className="pt-8 border-t border-slate-200 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
        <div className="flex gap-6">
          <Link to="/" className="hover:text-blue-600 transition-colors">Басты бет</Link>
          <span className="text-slate-300">|</span>
          <span className="hover:text-blue-600 transition-colors cursor-pointer">Анықтама орталығы</span>
        </div>
        <div>AI-Teach</div>
      </footer>
    </div>
  );
};
