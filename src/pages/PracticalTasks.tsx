import React, { useState } from 'react';
import { 
  BookOpen, 
  CheckCircle, 
  AlertCircle, 
  X, 
  Loader2, 
  Send,
  FileText,
  BookmarkCheck,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { gradePracticalTask, PracticalTaskResult } from '../services/geminiService';

interface Task {
  id: string;
  title: string;
  description: string;
  criteria: string[];
}

const tasks: Task[] = [
  {
    id: "task-1",
    title: "Сабаққа AI промпт құрастыру",
    description: "8-сыныпқа арналған сабақ тақырыбы бойынша AI-ға сапалы промпт жазыңыз. Промпт арқылы жасанды интеллект мұғалім ретінде сабақ жоспарын немесе түсіндіру материалын дайындап беруі тиіс.",
    criteria: [
      "Промпт нақты әрі мазмұнды болуы керек",
      "Сынып пен пән нақты көрсетілуі керек",
      "Нәтиженің қандай форматта қажет екені (мысалы: кесте сызу, сұрақтар тізімі) жазылуы керек"
    ]
  },
  {
    id: "task-2",
    title: "Сабақ барысында рөлдік модель жасау",
    description: "Оқушыларға тақырыпты түсіндіру үшін жасанды интеллекті белгілі бір тарихи немесе ғылыми тұлға (мысалы, Әл-Фараби немесе Альберт Эйнштейн) рөліне енгізетін промпт дайындаңыз.",
    criteria: [
      "AI-ға нақты кімнің рөлінде сөйлейтіні тапсырылуы керек",
      "Оқушының жауаптарына қалай жауап беру керектігі (мысалы, қарапайым тілмен, мысалдармен) сипатталуы керек",
      "Шектеулер мен жауап беру форматы жазылуы керек"
    ]
  },
  {
    id: "task-3",
    title: "Қалыптастырушы бағалау тапсырмаларын әзірлеу",
    description: "Сабақ соңында оқушылардың білімін бағалау үшін дескрипторлары бар деңгейлі (A, B, C) тапсырмалар жиынтығын құрастыратын AI нұсқаулығын жазыңыз.",
    criteria: [
      "Әрбір тапсырма үшін нақты оқу мақсаты көрсетілуі керек",
      "Бағалау дескрипторлары мен критерийлері талап етілуі керек",
      "Деңгейлердің (жеңіл, орташа, күрделі) аражігі нақты ажыратылуы тиіс"
    ]
  },
  {
    id: "task-4",
    title: "Шектеу және Форматтау промпттары",
    description: "Жауап алатын мәтінді қатаң шектейтін нұсқаулық жазыңыз. Мысалы, AI жауабы тек қана 5 сөйлемнен, немесе оқшауланған bullet points түрінде, негізгі терминдердің анықтамасынсыз берілуі керек.",
    criteria: [
      "Жауап өлшемі немесе сөз саны бойынша қатаң шектеулер болуы қажет",
      "Артық кіріспе мәтін ретінде сөз жазбауды талап ету керек",
      "Түсіндірме стилі (академиялық, мектеп оқушысына арналған) белгіленуі керек"
    ]
  },
  {
    id: "task-5",
    title: "Пәнаралық байланыс сценариін құру",
    description: "Өз пәніңізді басқа пәнмен (мысалы, Тарихты Географиямен немесе Математиканы Физикамен) ұштастырып, қызықты сабақ сценариін жасайтын жасанды интеллект нұсқаулығын құрастырыңыз.",
    criteria: [
      "Екі немесе одан да көп пәннің тоғысу нүктелері айқын көрсетілуі қажет",
      "Практикалық өмірлік мысал немесе жобалық жұмыс сипатталуы тиіс",
      "Оқушыларға арналған сұрақтар жиынтығы қамтылуы керек"
    ]
  }
];

export const PracticalTasks: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<Task>(tasks[0]);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PracticalTaskResult | null>(null);
  const [error, setError] = useState("");

  const handleTaskChange = (task: Task) => {
    setSelectedTask(task);
    setAnswer("");
    setResult(null);
    setError("");
  };

  const handleSubmit = async () => {
    if (!answer.trim()) {
      setError("Алдымен жауап жазыңыз");
      return;
    }
    
    setError("");
    setResult(null);
    setLoading(true);

    try {
      console.log("Selected task:", selectedTask);
      console.log("User answer:", answer);

      const gradingResult = await gradePracticalTask(
        selectedTask.title,
        selectedTask.description,
        selectedTask.criteria,
        answer
      );

      console.log("Grading result:", gradingResult);
      setResult(gradingResult);
    } catch (err: any) {
      console.error("Task evaluation failed:", err);
      setError(err?.message || "Жүйеде қате орын алды. Қайта көріңіз.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      <header className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Практикалық тапсырмалар</h1>
        <p className="text-slate-500 font-medium text-sm md:text-base max-w-2xl leading-relaxed">
          Жасанды интеллекті сабақта қолдану бойынша практикалық тапсырмаларды орындаңыз және оқытушы AI-дан кері байланыс алыңыз.
        </p>
      </header>

      {/* Main Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Tasks Catalog */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-2xl">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3 px-1">Тапсырмалар тізімі</h3>
            <div className="space-y-2">
              {tasks.map((task) => {
                const isActive = selectedTask.id === task.id;
                return (
                  <button
                    key={task.id}
                    onClick={() => handleTaskChange(task)}
                    className={`w-full text-left p-4 rounded-xl transition-all border flex items-center justify-between gap-3 ${
                      isActive 
                        ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-100" 
                        : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isActive ? "bg-white/20 text-white" : "bg-blue-50 text-blue-600"
                      }`}>
                        <FileText size={16} />
                      </div>
                      <span className="text-xs font-bold truncate leading-none">{task.title}</span>
                    </div>
                    <ChevronRight size={16} className={isActive ? "text-white" : "text-slate-400"} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Working Canvas */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-[2rem] border border-slate-200 p-6 md:p-8 space-y-6 shadow-sm">
            {/* Task Info */}
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1 bg-blue-50 border border-blue-100/60 text-blue-600 font-bold uppercase tracking-widest text-[9px] px-3 py-1 rounded-full">
                <BookmarkCheck size={12} /> Белсенді тапсырма
              </span>
              <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">{selectedTask.title}</h2>
              <p className="text-slate-600 font-medium text-xs md:text-sm leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                {selectedTask.description}
              </p>
            </div>

            {/* Criteria */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Бағалау критерийлері:</h4>
              <ul className="space-y-2.5">
                {selectedTask.criteria.map((crt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-slate-600">
                    <span className="w-5 h-5 rounded-full bg-slate-100 text-[10px] font-black text-slate-500 flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{crt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200/60 rounded-2xl text-red-700 text-xs font-bold flex items-center gap-2.5">
                <AlertCircle size={18} className="shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Evaluation Results Card */}
            {result && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className={`p-6 rounded-2xl border space-y-3 ${
                  result.result === 'correct' 
                    ? "bg-green-50 border-green-200 text-green-900" 
                    : result.result === 'needs_improvement' 
                    ? "bg-amber-50 border-amber-200 text-amber-900" 
                    : "bg-red-50 border-red-200 text-red-900"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0 ${
                    result.result === 'correct' 
                      ? "bg-green-600" 
                      : result.result === 'needs_improvement' 
                      ? "bg-amber-505 bg-amber-600" 
                      : "bg-red-600"
                  }`}>
                    {result.result === 'correct' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                  </div>
                  <div>
                    <h5 className="text-xs font-black uppercase tracking-wider">
                      Нәтиже: {' '}
                      <span className="font-extrabold underline decoration-2">
                        {result.result === 'correct' && "Дұрыс"}
                        {result.result === 'needs_improvement' && "Толықтыру қажет"}
                        {result.result === 'incorrect' && "Қате"}
                      </span>
                    </h5>
                  </div>
                </div>
                <div className="text-xs font-medium leading-relaxed bg-white/60 p-4 rounded-xl border border-black/5">
                  <p className="font-bold mb-1 opacity-80">Педагогикалық сарапшы кері байланысы:</p>
                  {result.feedback}
                </div>
              </motion.div>
            )}

            {/* Notebook / Writing Area */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Сіздің жауабыңыз немесе промптыңыз:</label>
              <textarea 
                value={answer}
                disabled={loading}
                onChange={(e) => {
                  setAnswer(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Сабақ жоспарына немесе рөлдік модельге арналған промпт жауап нұсқасын осында қалдырыңыз..."
                rows={7}
                className="w-full p-4 md:p-5 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all text-xs font-semibold leading-relaxed resize-none"
              />
            </div>

            {/* Check Button */}
            <button 
              disabled={loading || !answer.trim()}
              onClick={handleSubmit}
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-100"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Тексерілуде...
                </>
              ) : (
                <>
                  <Send size={14} />
                  Тексеру
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
