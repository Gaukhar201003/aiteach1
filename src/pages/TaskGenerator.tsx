import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Download, 
  Copy, 
  Loader2,
  ChevronRight,
  Target,
  Brain,
  Layers,
  Wand2,
  FileText,
  Link2,
  BarChart3,
  Check,
  ListFilter,
  Sliders,
  Award
} from 'lucide-react';
import { GRADES, SUBJECTS_BY_GRADE } from '../lib/constants';
import { ai, MODELS } from '../lib/ai';
import { cn } from '../lib/utils';
import ReactMarkdown from 'react-markdown';
import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, BorderStyle, WidthType, AlignmentType, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';
import { useAuth } from '../lib/AuthContext';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

interface AvailableFormat {
  id: string;
  name: string;
  desc: string;
}

const AVAILABLE_FORMATS: AvailableFormat[] = [
  { id: 'quiz', name: 'Көп таңдаулы тест', desc: 'Сұрақ пен бірнеше жауап' },
  { id: 'true_false', name: 'Дұрыс / Бұрыс', desc: 'Тұжырым рас не өтірік' },
  { id: 'matching', name: 'Сәйкестендіру', desc: 'Анықтауыштарды жұптастыру кестесі' },
  { id: 'fill_in', name: 'Бос орынды толтыру', desc: 'Сөйлемдегі көп нүктенің орнын табу' },
  { id: 'short_answer', name: 'Қысқа жауап', desc: 'Қысқа әрі нақты сұрақ-жауап' },
  { id: 'open_ended', name: 'Ашық сұрақтар', desc: 'Ой толғау және еркін сипаттау' }
];

const BLOOM_LEVELS = [
  'Білу',
  'Түсіну',
  'Қолдану',
  'Талдау',
  'Жинақтау',
  'Бағалау'
];

const TASK_COUNTS = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];

export const TaskGenerator: React.FC = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    grade: '',
    subject: '',
    topic: '',
    goal: '',
    difficulty: 'Орташа',
    crossCurricular: '',
    includeAnswers: true,
    formats: ['quiz'], // array for multi-select formats
    bloomLevels: ['Қолдану'], // array for multi-select Bloom
    taskCount: 10
  });

  const subjects = formData.grade ? SUBJECTS_BY_GRADE[formData.grade] || [] : [];

  const handleFormatToggle = (formatId: string) => {
    setFormData(prev => {
      const isSelected = prev.formats.includes(formatId);
      const newFormats = isSelected 
        ? prev.formats.filter(id => id !== formatId)
        : [...prev.formats, formatId];
      
      // Ensure there's at least one format selected
      return newFormats.length > 0 ? { ...prev, formats: newFormats } : prev;
    });
  };

  const handleBloomToggle = (level: string) => {
    setFormData(prev => {
      const isSelected = prev.bloomLevels.includes(level);
      const newBloom = isSelected
        ? prev.bloomLevels.filter(lvl => lvl !== level)
        : [...prev.bloomLevels, level];
      
      // Ensure there's at least one bloom level selected
      return newBloom.length > 0 ? { ...prev, bloomLevels: newBloom } : prev;
    });
  };

  const handleGenerate = async () => {
    if (!formData.grade || !formData.subject || !formData.topic) {
      setError("Мәліметтерді толық енгізіңіз (Сынып, Пән, Тақырып)");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const selectedFormatsNames = AVAILABLE_FORMATS
        .filter(f => formData.formats.includes(f.id))
        .map(f => f.name)
        .join(', ');

      const selectedBloomNames = formData.bloomLevels.join(', ');

      const prompt = `Сен — білім беруді бағалау және педагогикалық дизайн саласындағы қазақстандық сарапшысың. Сенің мақсатың — мұғалім берген тақырып пен таңдалған нақты параметрлер негізінде сапалы, деңгейлік және критериалды тапсырмалар жинағын құрастыру.

Маңызды параметрлер (осыларды ҚАТАҢ сақта):
1. Пән: ${formData.subject}
2. Сынып: ${formData.grade}-сынып
3. Тақырып: ${formData.topic}
4. Оқу мақсаты: ${formData.goal || 'Мемлекеттік жалпыға міндетті білім беру стандартына сай'}
5. Тапсырма форматы: ${selectedFormatsNames} (Генерациялауда тек осы таңдалған форматтарды ғана қолдан! Басқа форматтарды араластырма.)
6. Тапсырма деңгейі: ${formData.difficulty} (Жеңіл, Орташа немесе Күрделі деңгейге толық сәйкес болуы керек)
7. Блум таксономиясы деңгейі: ${selectedBloomNames} (Тапсырмалар осы Блум деңгейлеріне тән ойлау дағдыларын қамтуы тиіс)
8. Тапсырма саны: Барлығы ${formData.taskCount} тапсырма (Таңдалған форматтар арасында теңдей немесе логикалық деңгейде бөліп шығар, жалпы саны дәл ${formData.taskCount} болуы тиіс!)

Ерекше нұсқаулықтар:
- Егер таңдалған форматтар ішінде 'Сәйкестендіру' форматы болса, оны МІНДЕТТІ ТҮРДЕ markdown кестесімен көрсет (мысалы: Сол жақта А бағаны, Оң жақта Б бағаны, оларды сәйкестендіру кестесі).
- Әрбір тапсырма үшін нақты оқу мақсаты, дескриптор және бағалау критерийлері қоса жазылуы тиіс.
- Тіл: Тек қазақ тілінде, академиялық және білім беру саласындағы стильде жаз.
${formData.includeAnswers ? "\n\nТапсырмалардан кейін, ең соңында барлық сұрақтардың дұрыс жауаптары мен мұғалімге арналған толық түсіндірмелерін немесе бағалау нұсқаулығын (рубрикасын) қорытынды блок ретінде көрсет." : "\n\nЕскерту: Жауаптар мен түсіндірмелерді ҚОСПА."}`;

      const response = await ai.models.generateContent({
        model: MODELS.TEXT,
        contents: prompt
      });

      const responseText = response.text || '';
      if (!responseText) {
        throw new Error("Gemini-ден бос жауап келді.");
      }

      setResult(responseText);

      // Auto-save generated tasks
      if (user) {
        try {
          await addDoc(collection(db, 'users', user.uid, 'generatedTasks'), {
            topic: formData.topic,
            subject: formData.subject,
            grade: formData.grade,
            content: responseText,
            formats: formData.formats,
            difficulty: formData.difficulty,
            taskCount: formData.taskCount,
            bloomLevels: formData.bloomLevels,
            createdAt: serverTimestamp()
          });
        } catch (dbErr) {
          console.warn("Auto-save to firestore failed (non-blocking):", dbErr);
        }
      }
    } catch (err: any) {
      console.error("Task generation error:", err);
      setError(err?.message || "Тапсырма жасау сәтсіз аяқталды. Gemini кілті мен интернетті тексеріңіз.");
    } finally {
      setLoading(false);
    }
  };

  const handleExportWord = async () => {
    if (!result) return;

    const selectedFormatsNames = AVAILABLE_FORMATS
      .filter(f => formData.formats.includes(f.id))
      .map(f => f.name)
      .join(', ');

    const selectedBloomNames = formData.bloomLevels.join(', ');

    let inTable = false;
    let tableRowsData: string[][] = [];

    const docChildren: any[] = [];

    // Title
    docChildren.push(
      new Paragraph({
        children: [
          new TextRun({
            text: "Тапсырмалар жинағы (AI-teach)",
            bold: true,
            size: 34,
            color: "1D4ED8", // Navy blue
          }),
        ],
        alignment: AlignmentType.CENTER,
        spacing: { after: 400 },
      })
    );

    // Selected parameters listed at the top
    const metadataFields = [
      { label: "Пән", value: formData.subject || "—" },
      { label: "Сынып", value: formData.grade ? `${formData.grade}-сынып` : "—" },
      { label: "Тақырып", value: formData.topic || "—" },
      { label: "Оқу мақсаты", value: formData.goal || "—" },
      { label: "Тапсырма форматы", value: selectedFormatsNames || "—" },
      { label: "Тапсырма деңгейі", value: formData.difficulty || "—" },
      { label: "Блум деңгейі", value: selectedBloomNames || "—" },
      { label: "Тапсырма саны", value: `${formData.taskCount} тапсырма` }
    ];

    metadataFields.forEach(field => {
      docChildren.push(
        new Paragraph({
          children: [
            new TextRun({ text: `${field.label}: `, bold: true, size: 22 }),
            new TextRun({ text: field.value, size: 22 }),
          ],
          spacing: { after: 100 },
        })
      );
    });

    // Divider
    docChildren.push(
      new Paragraph({
        children: [
          new TextRun({ text: "____________________________________________________________________________", color: "CBD5E1" })
        ],
        spacing: { before: 200, after: 300 }
      })
    );

    const flushTable = () => {
      if (tableRowsData.length > 0) {
        // filter out markdown separator lines like |---|---|
        const cleanRows = tableRowsData.filter(row => {
          const joined = row.join('');
          return !joined.includes('---') && joined.trim().length > 0;
        });

        if (cleanRows.length > 0) {
          const docTable = new Table({
            width: {
              size: 100,
              type: WidthType.PERCENTAGE,
            },
            rows: cleanRows.map(rowCells => {
              return new TableRow({
                children: rowCells.map(cellText => {
                  return new TableCell({
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: cellText.trim(), size: 22 })
                        ],
                        spacing: { before: 120, after: 120 }
                      })
                    ],
                    borders: {
                      top: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
                      bottom: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
                      left: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
                      right: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
                    }
                  });
                })
              });
            })
          });
          docChildren.push(docTable);
          docChildren.push(new Paragraph({ spacing: { after: 200 } }));
        }
        tableRowsData = [];
      }
    };

    const lines = result.split('\n');
    for (const line of lines) {
      const trimmed = line.trim();

      if (trimmed.startsWith('|')) {
        inTable = true;
        const cells = line.split('|').map(c => c.trim());
        if (cells[0] === '') cells.shift();
        if (cells[cells.length - 1] === '') cells.pop();
        tableRowsData.push(cells);
        continue;
      } else {
        if (inTable) {
          flushTable();
          inTable = false;
        }
      }

      const isH1 = line.startsWith('# ');
      const isH2 = line.startsWith('## ');
      const isH3 = line.startsWith('### ');
      const isBold = line.includes('**');
      const isList = trimmed.startsWith('- ') || trimmed.match(/^\d+\./);
      
      const cleanText = line
        .replace(/^#+\s*/, '')
        .replace(/\*\*/g, '')
        .replace(/\*/g, '')
        .trim();

      if (!cleanText) continue;

      docChildren.push(
        new Paragraph({
          text: cleanText,
          heading: isH1 ? HeadingLevel.HEADING_1 : isH2 ? HeadingLevel.HEADING_2 : isH3 ? HeadingLevel.HEADING_3 : undefined,
          bullet: isList && !trimmed.match(/^\d+\./) ? { level: 0 } : undefined,
          children: (isH1 || isH2 || isH3) ? undefined : [
            new TextRun({
              text: cleanText,
              bold: isBold,
              size: 24
            })
          ],
          spacing: { before: (isH1 || isH2 || isH3) ? 400 : 120, after: 120 },
          indent: (isList && !trimmed.match(/^\d+\./)) ? { left: 720 } : undefined
        })
      );
    }

    if (inTable) {
      flushTable();
    }

    try {
      const doc = new Document({
        sections: [{
          properties: {},
          children: docChildren,
        }],
      });

      const blob = await Packer.toBlob(doc);
      saveAs(blob, `${formData.topic || 'Тапсырмалар'}_жинағы.docx`);
    } catch (exportErr) {
      console.error("Word export failed:", exportErr);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      <header className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Тапсырма генераторы</h1>
        <p className="text-slate-500 font-medium text-sm md:text-base max-w-2xl leading-relaxed">
          Тақырып, деңгей мен Блум таксономиясы бойынша оқушыларға арналған деңгейлік және критериалды тапсырмаларды жасаңыз.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: Parameters selection Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-[2rem] border border-slate-200 p-6 md:p-8 space-y-6 shadow-sm">
            
            {/* Class and Subject */}
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Сынып пен Пән</label>
              <div className="grid grid-cols-2 gap-4">
                <select 
                  value={formData.grade}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value, subject: '' })}
                  className="w-full p-4 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-2xl text-xs font-semibold outline-none focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all cursor-pointer"
                >
                  <option value="">Сынып</option>
                  {GRADES.map(g => <option key={g} value={g}>{g}-сынып</option>)}
                </select>

                <select 
                  value={formData.subject}
                  disabled={!formData.grade}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full p-4 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-2xl text-xs font-semibold outline-none focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="">Пән</option>
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Topic Input */}
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Тақырып</label>
              <input 
                type="text"
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                placeholder="Сабақ тақырыбын толық жазыңыз..."
                className="w-full p-4 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-2xl text-xs font-semibold outline-none focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all"
              />
            </div>

            {/* Target objective */}
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Target size={14} className="text-blue-500" />
                Оқу мақсаты
              </label>
              <textarea 
                value={formData.goal}
                onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                placeholder="Мемлекеттік білім стандартына сай оқу мақсаты (мысалы: 8.3.1.2 немесе мәтінмен)..."
                rows={2}
                className="w-full p-4 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-2xl text-xs font-semibold outline-none focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all resize-none"
              />
            </div>

            {/* Custom Task Formats Checklist (MULTIPLE CHOICE) */}
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Layers size={14} className="text-blue-500" />
                Тапсырма форматы (Бірнешеуін таңдаңыз)
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {AVAILABLE_FORMATS.map((f) => {
                  const isSelected = formData.formats.includes(f.id);
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => handleFormatToggle(f.id)}
                      className={cn(
                        "p-3 rounded-xl border text-left transition-all flex flex-col justify-between h-20 relative overflow-hidden",
                        isSelected
                          ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-100"
                          : "bg-slate-50 border-slate-200/70 text-slate-700 hover:bg-slate-100 hover:border-slate-300"
                      )}
                    >
                      <div className="text-[10px] font-black leading-tight tracking-tight uppercase">{f.name}</div>
                      <div className={cn(
                        "text-[8px] leading-tight font-medium mt-1 truncate w-full",
                        isSelected ? "text-blue-100" : "text-slate-400"
                      )}>
                        {f.desc}
                      </div>
                      {isSelected && (
                        <div className="absolute right-2 bottom-2 bg-white/20 p-0.5 rounded-full">
                          <Check size={10} className="text-white" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Task Level Slider/Buttons */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                  <Sliders size={14} className="text-blue-500" />
                  Тапсырма деңгейі
                </label>
                <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 px-2.5 py-0.5 border border-blue-100 rounded-full">{formData.difficulty}</span>
              </div>
              <div className="grid grid-cols-3 bg-slate-100 p-1.5 rounded-xl gap-1">
                {['Жеңіл', 'Орташа', 'Күрделі'].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setFormData({ ...formData, difficulty: lvl })}
                    className={cn(
                      "py-2 px-1 text-[10px] font-extrabold rounded-lg transition-all text-center",
                      formData.difficulty === lvl 
                        ? "bg-white text-blue-600 shadow-sm border border-slate-200" 
                        : "text-slate-500 hover:text-slate-900"
                    )}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Bloom's Taxonomy Levels Checklist (MULTIPLE CHOICE) */}
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Award size={14} className="text-blue-500" />
                Блум таксономиясы деңгейі (Бірнешеуін таңдаңыз)
              </label>
              <div className="flex flex-wrap gap-2">
                {BLOOM_LEVELS.map((lvl) => {
                  const isSelected = formData.bloomLevels.includes(lvl);
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => handleBloomToggle(lvl)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border transition-all flex items-center gap-1.5",
                        isSelected
                          ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-100"
                      )}
                    >
                      {lvl}
                      {isSelected && <Check size={8} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Task quantity Selector */}
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <ListFilter size={14} className="text-blue-500" />
                Тапсырма саны
              </label>
              <select
                value={formData.taskCount}
                onChange={(e) => setFormData({ ...formData, taskCount: Number(e.target.value) })}
                className="w-full p-4 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-2xl text-xs font-extrabold outline-none focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-300 transition-all cursor-pointer"
              >
                {TASK_COUNTS.map(count => (
                  <option key={count} value={count}>{count} тапсырма</option>
                ))}
              </select>
            </div>

            {/* Inter-subject Link */}
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Link2 size={14} className="text-blue-500" />
                Пәнаралық байланыс (Қосымша)
              </label>
              <input 
                type="text"
                value={formData.crossCurricular}
                onChange={(e) => setFormData({ ...formData, crossCurricular: e.target.value })}
                placeholder="Мысалы: Химия + Көркем еңбек..."
                className="w-full p-4 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-2xl text-xs font-semibold outline-none focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all"
              />
            </div>

            {/* Answers configuration */}
            <div className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-200/50 rounded-2xl cursor-pointer hover:bg-slate-100/70 transition-colors">
               <input 
                type="checkbox"
                id="includeAnswers"
                checked={formData.includeAnswers}
                onChange={(e) => setFormData({ ...formData, includeAnswers: e.target.checked })}
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 cursor-pointer border-slate-300"
               />
               <label htmlFor="includeAnswers" className="text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer flex-grow select-none">
                 Дұрыс жауаптарды қосу
               </label>
               <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[8px] font-bold rounded uppercase">Мұғалімдерге</span>
            </div>

            {/* Generation Button */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-xs font-bold leading-relaxed">
                {error}
              </div>
            )}

            <button 
              type="button"
              onClick={handleGenerate}
              disabled={loading || !formData.topic || !formData.grade || !formData.subject}
              className="w-full py-4.5 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-100"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Генерациялауда...
                </>
              ) : (
                <>
                  <Wand2 size={14} />
                  Генерациялау
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right column: Working Canvas & Result */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!result && !loading ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="min-h-[500px] bg-white rounded-[2rem] border border-slate-200 flex flex-col items-center justify-center text-center p-8 md:p-12 shadow-sm"
              >
                <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-6 text-blue-600">
                  <Sparkles size={28} />
                </div>
                <h3 className="text-xl font-black text-slate-800 mb-2">Тапсырма дайын емес</h3>
                <p className="text-slate-400 font-medium text-xs md:text-sm max-w-xs leading-relaxed">
                  Сол жақтағы реттеу панелінен сабаққа қажетті критерийлер мен параметрлерді таңдап, "Генерациялау" батырмасын басыңыз.
                </p>
              </motion.div>
            ) : loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="min-h-[500px] bg-white rounded-[2rem] border border-slate-200 flex flex-col items-center justify-center text-center p-8 md:p-12 shadow-sm"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
                  <Brain className="absolute inset-0 m-auto text-blue-600" size={24} />
                </div>
                <h3 className="text-base font-black text-slate-900 leading-tight mb-2">Тапсырмалар әзірленуде</h3>
                <p className="text-slate-400 font-semibold text-xs animate-pulse max-w-xs">
                  Жасанды интеллект таңдалған критерийлер мен Блум таксономиясын ескере отырып, толық жинақты дайындап жатыр...
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden"
              >
                {/* Result header control line */}
                <div className="px-6 py-5 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                    <FileText size={16} className="text-indigo-500" />
                    Генерация нәтижесі
                  </span>
                  <div className="flex gap-2.5">
                    <button 
                      onClick={handleCopy}
                      title="Көшіру"
                      className="p-3 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 text-slate-600 hover:text-blue-600 transition-all shadow-sm flex items-center"
                    >
                      {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                    </button>
                    <button 
                      onClick={handleExportWord}
                      className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-blue-100 flex items-center gap-2"
                    >
                      <Download size={14} />
                      Word жүктеу
                    </button>
                  </div>
                </div>

                {/* Markdown content container */}
                <div className="p-8 md:p-10 prose prose-slate max-w-none hover:prose-headings:text-blue-600 transition-all max-h-[700px] overflow-y-auto prose-h1:text-xl prose-h1:font-black prose-h2:text-lg prose-h2:font-extrabold prose-p:text-xs prose-p:font-medium prose-p:leading-relaxed prose-li:text-xs prose-li:font-semibold prose-strong:font-black prose-table:border prose-table:border-slate-200 prose-th:bg-slate-50 prose-th:p-2 prose-td:p-2 prose-td:border prose-td:border-slate-100">
                  <ReactMarkdown>{result || ''}</ReactMarkdown>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
