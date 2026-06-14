import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Database,
  Cpu,
  AlertTriangle,
  FileCode2,
  HelpCircle,
  ArrowRight,
  FlaskConical
} from 'lucide-react';
import { MachineLearningLab } from '../components/ai-lab/MachineLearningLab';
import { NeuralNetworkLab } from '../components/ai-lab/NeuralNetworkLab';
import { AIErrorsLab } from '../components/ai-lab/AIErrorsLab';
import { BlockchainLab } from '../components/ai-lab/BlockchainLab';
import { AIApplicationsLab } from '../components/ai-lab/AIApplicationsLab';

type LabTab = 'ml' | 'nn' | 'blockchain' | 'apps';

export const AILab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LabTab>('ml');

  return (
    <div className="space-y-8 py-4">
      {/* Decorative Lab Header Banner */}
      <div className="bg-blue-600 rounded-3xl p-8 md:p-10 text-white shadow-sm border border-blue-700">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-[10px] uppercase font-black tracking-widest leading-none">
              <FlaskConical size={12} fill="white" />
              ИНТЕРАКТИВТІ СИМУЛЯТОРЛАР
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight select-none">
              AI зертханасы
            </h1>
            <p className="text-blue-100 font-medium text-sm md:text-base max-w-2xl leading-relaxed">
              Оқушыларға жасанды интеллект, нейрондық желі және blockchain технологиясының жұмыс істеу негіздерін тәжірибелік зертханалық симуляциялар арқылы түсіндіріңіз.
            </p>
          </div>
          
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10 shrink-0 hidden lg:block">
            <FlaskConical size={64} className="text-blue-200/40" />
          </div>
        </motion.div>
      </div>

      {/* Tabs list selector */}
      <div className="flex border-b border-slate-200 overflow-x-auto pb-px gap-2 scrollbar-none">
        {[
          { id: 'ml', label: 'Машиналық оқыту', icon: Database },
          { id: 'nn', label: 'Нейрондық желі', icon: Cpu },
          { id: 'apps', label: 'AI қолдану салалары', icon: FlaskConical },
          { id: 'blockchain', label: 'Blockchain', icon: FileCode2 },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as LabTab)}
              className={`flex items-center gap-2.5 px-6 py-4 border-b-2 font-black text-xs uppercase tracking-wider transition-all whitespace-nowrap outline-none ${
                isActive
                  ? 'border-blue-600 text-blue-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active Tab rendering with transitions */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === 'ml' && <MachineLearningLab />}
        {activeTab === 'nn' && <NeuralNetworkLab />}
        {activeTab === 'blockchain' && <BlockchainLab />}
        {activeTab === 'apps' && <AIApplicationsLab />}
      </motion.div>

      {/* Dashboard quick footer info */}
      <footer className="pt-8 border-t border-slate-200 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-widest select-none">
        <div className="flex gap-4">
          <span>Белсенді зертхана: {activeTab === 'ml' ? 'Машиналық оқыту' : activeTab === 'nn' ? 'Нейрондық желі' : activeTab === 'blockchain' ? 'Blockchain тізбегі' : 'AI қолдану салалары'}</span>
        </div>
        <div>AI-Teach</div>
      </footer>
    </div>
  );
};
