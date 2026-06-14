import React, { useState, useEffect } from 'react';
import { 
  HelpCircle, 
  Cpu, 
  Play, 
  RotateCcw, 
  Check, 
  AlertCircle,
  Shuffle,
  Layers,
  Activity,
  Sparkles,
  Plus,
  Minus,
  Info,
  TrendingUp,
  Settings
} from 'lucide-react';

interface ScenarioInput {
  id: string;
  name: string;
  type: 'checkbox' | 'slider';
  min?: number;
  max?: number;
  defaultValue: number;
  weightA: number; // weight toward target class A
  weightB: number; // weight toward target class B
}

interface Scenario {
  id: number;
  title: string;
  classA: string;
  classB: string;
  description: string;
  inputs: ScenarioInput[];
}

// 8 interactive scenarios for part 1
const SCENARIOS: Scenario[] = [
  {
    id: 1,
    title: "🐶 Ит немесе 🐱 Мысық анықтау",
    classA: "Ит",
    classB: "Мысық",
    description: "Үю деңгейі, мәулендеу және түнде көру секілді сыртқы белгілерді бағалау арқылы жануарды ажырату.",
    inputs: [
      { id: 'bark', name: 'Үру және дыбыс белсенділігі (Ит белгісі)', type: 'slider', min: 0, max: 100, defaultValue: 70, weightA: 0.8, weightB: 0.05 },
      { id: 'meow', name: 'Мәулендеу жиілігі (Мысық белгісі)', type: 'slider', min: 0, max: 100, defaultValue: 10, weightA: 0.05, weightB: 0.85 },
      { id: 'floppy_ears', name: 'Салпиған құлақ сұлбасы', type: 'checkbox', defaultValue: 1, weightA: 0.6, weightB: 0.1 },
      { id: 'mice_hunting', name: 'Тышқандарды белсенді аулау қасиеті', type: 'checkbox', defaultValue: 0, weightA: 0.2, weightB: 0.7 },
      { id: 'night_vision', name: 'Түнде ерекше жақсы көру қабілеті', type: 'checkbox', defaultValue: 0, weightA: 0.1, weightB: 0.8 },
    ]
  },
  {
    id: 2,
    title: "🍎 Алма немесе 🍌 Банан анықтау",
    classA: "Алма",
    classB: "Банан",
    description: "Пішіні, түсі мен тәттілігіне қарай нейрожелі жемістің типін дәл есептейді.",
    inputs: [
      { id: 'is_red', name: 'Қызыл түсті қабық', type: 'checkbox', defaultValue: 1, weightA: 0.8, weightB: 0.0 },
      { id: 'is_yellow', name: 'Сары немесе лимонды түс', type: 'checkbox', defaultValue: 0, weightA: 0.1, weightB: 0.9 },
      { id: 'is_round', name: 'Дөңгелек немесе сопақ пішін', type: 'checkbox', defaultValue: 1, weightA: 0.8, weightB: 0.0 },
      { id: 'is_elongated', name: 'Ұзынша және имек пішін', type: 'checkbox', defaultValue: 0, weightA: 0.0, weightB: 0.9 },
      { id: 'sweet_level', name: 'Тәттілік және қант деңгейі', type: 'slider', min: 0, max: 100, defaultValue: 60, weightA: 0.4, weightB: 0.5 },
    ]
  },
  {
    id: 3,
    title: "🚗 Жеңіл көлік немесе 🚛 Жүк көлігі",
    classA: "Жеңіл автокөлік",
    classB: "Жүк көлігі",
    description: "Көлік құралының ось саны, салмағы мен жүк көтергіштік мүмкіндіктері талданады.",
    inputs: [
      { id: 'wheels', name: 'Дөңгелектерінің жалпы саны', type: 'slider', min: 4, max: 12, defaultValue: 4, weightA: 0.2, weightB: 0.8 },
      { id: 'capacity', name: 'Жүк көтергіштік деңгейі (тоннамен)', type: 'slider', min: 0, max: 100, defaultValue: 15, weightA: 0.1, weightB: 0.9 },
      { id: 'height', name: 'Көлік биіктігі және ірі сұлба', type: 'slider', min: 0, max: 100, defaultValue: 25, weightA: 0.15, weightB: 0.85 },
      { id: 'has_trailer', name: 'Тіркемесі немесе жүк люгі бар', type: 'checkbox', defaultValue: 0, weightA: 0.05, weightB: 0.85 },
    ]
  },
  {
    id: 4,
    title: "🌹 Раушан немесе 🌼 Түймедақ гүлі",
    classA: "Раушан гүлі",
    classB: "Түймедақ гүлі",
    description: "Сабақтағы тікендер мен күлтелер түсінің заңдылығын анықтау.",
    inputs: [
      { id: 'has_thorns', name: 'Сабағында өткір тікендері бар', type: 'checkbox', defaultValue: 1, weightA: 0.9, weightB: 0.0 },
      { id: 'rose_color', name: 'Қанық қызыл немесе күлгін күлтелер', type: 'checkbox', defaultValue: 1, weightA: 0.8, weightB: 0.05 },
      { id: 'daisy_color', name: 'Ақ күлтелер мен сары ортасы бар', type: 'checkbox', defaultValue: 0, weightA: 0.05, weightB: 0.85 },
      { id: 'scent', name: 'Хош иіс күші (хош иісті парфюм)', type: 'slider', min: 0, max: 100, defaultValue: 80, weightA: 0.7, weightB: 0.3 },
    ]
  },
  {
    id: 5,
    title: "🌧️ Жаңбыр немесе ☀️ Ашық күн райы",
    classA: "Жауын-шашынды күн",
    classB: "Ашық берекелі күн",
    description: "Атмосфералық қысым мен бұлттылық көрсеткіштері негізінде белсенді болжау жасау.",
    inputs: [
      { id: 'clouds', name: 'Бұлттылық деңгейі (%)', type: 'slider', min: 0, max: 100, defaultValue: 85, weightA: 0.8, weightB: 0.1 },
      { id: 'humidity', name: 'Ауа ылғалдылығы мен конденсация (%)', type: 'slider', min: 0, max: 100, defaultValue: 90, weightA: 0.85, weightB: 0.05 },
      { id: 'pressure', name: 'Төмен барометрлік атмосфералық қысым', type: 'slider', min: 0, max: 100, defaultValue: 75, weightA: 0.7, weightB: 0.2 },
      { id: 'wind_speed', name: 'Екпінді қатты жел жылдамдығы', type: 'slider', min: 0, max: 100, defaultValue: 60, weightA: 0.5, weightB: 0.5 },
    ]
  },
  {
    id: 6,
    title: "🎓 Жоғары балл (Грант) немесе ❌ Төмен балл болжамы",
    classA: "Грант / Жоғары балл",
    classB: "Төмен балл",
    description: "Мектеп сабақтарына қатысу және білім алу уақыты салмақтармен байланысады.",
    inputs: [
      { id: 'study_hours', name: 'Күнделікті оқу уақыты (сағатпен)', type: 'slider', min: 0, max: 12, defaultValue: 6, weightA: 0.8, weightB: 0.1 },
      { id: 'homework', name: 'Үй тапсырмасын толық орындауы (%)', type: 'slider', min: 0, max: 100, defaultValue: 90, weightA: 0.75, weightB: 0.15 },
      { id: 'attendance', name: 'Сабаққа тұрақты қатысу пайызы (%)', type: 'slider', min: 0, max: 100, defaultValue: 95, weightA: 0.6, weightB: 0.2 },
      { id: 'passed_mock', name: 'Сынақ емтиханынан сәтті өтті', type: 'checkbox', defaultValue: 1, weightA: 0.85, weightB: 0.05 },
    ]
  },
  {
    id: 7,
    title: "🚨 Спам хат немесе 📨 Қалыпты хабарлама",
    classA: "Спам хат",
    classB: "Кәдімгі хат",
    description: "Хаттың мәтініндегі жарнамалық кілт сөздер мен сыртқы сілтемелерді сараптау.",
    inputs: [
      { id: 'fake_words', name: '«ТЕГІН», «ЖҮЛДЕ», «ҰТЫС» сөздер саны', type: 'slider', min: 0, max: 10, defaultValue: 5, weightA: 0.9, weightB: 0.05 },
      { id: 'suspicious_links', name: 'Күмәнді сыртқы веб-сілтемелер бар', type: 'checkbox', defaultValue: 1, weightA: 0.85, weightB: 0.1 },
      { id: 'unknown_sender', name: 'Жіберушінің мекенжайы беймәлім / анонимді', type: 'checkbox', defaultValue: 1, weightA: 0.75, weightB: 0.2 },
      { id: 'is_too_short', name: 'Ілеспе мағынасы жоқ тым қысқа мәтін', type: 'checkbox', defaultValue: 0, weightA: 0.4, weightB: 0.6 },
    ]
  },
  {
    id: 8,
    title: "⚽ Футбол немесе 🏀 Баскетбол спорты",
    classA: "Футбол ойыны",
    classB: "Баскетбол ойыны",
    description: "Допты лақтыру, аяқпен ойнау сипаттары нейрондар байланысы арқылы шешіледі.",
    inputs: [
      { id: 'hand_play', name: 'Допты қолмен ойнаудың рұқсат етілуі', type: 'checkbox', defaultValue: 0, weightA: 0.0, weightB: 0.95 },
      { id: 'basket_throw', name: 'Допты биік себетке дәлдеп лақтыру', type: 'checkbox', defaultValue: 0, weightA: 0.0, weightB: 0.95 },
      { id: 'foot_kick', name: 'Допты аяқпен тікелей бағыттап тебу', type: 'checkbox', defaultValue: 1, weightA: 0.95, weightB: 0.0 },
      { id: 'players_count', name: 'Командадағы ойыншылар саны', type: 'slider', min: 5, max: 11, defaultValue: 11, weightA: 0.8, weightB: 0.4 },
    ]
  }
];

export const NeuralNetworkLab: React.FC = () => {
  // Current active mode tab - Part 1 or Part 2
  const [activeLabTab, setActiveLabTab] = useState<'learn' | 'build'>('learn');

  // ============================================
  // PART 1 STATES & LOGIC: HOW DO THEY WORK?
  // ============================================
  const [currentScenarioIdx, setCurrentScenarioIdx] = useState<number>(0);
  const [scenarioInputs, setScenarioInputs] = useState<{ [key: string]: number }>({});
  const [part1IsRunning, setPart1IsRunning] = useState<boolean>(false);
  const [part1Progress, setPart1Progress] = useState<number>(0); // 0 to 100 for animations
  const [resultsPart1, setResultsPart1] = useState<{
    scoreA: number;
    scoreB: number;
    percentA: number;
    percentB: number;
    winner: string;
  } | null>(null);

  // Initialize inputs when scenario changes
  const scenario = SCENARIOS[currentScenarioIdx];
  useEffect(() => {
    const initialValues: { [key: string]: number } = {};
    scenario.inputs.forEach(inp => {
      initialValues[inp.id] = inp.defaultValue;
    });
    setScenarioInputs(initialValues);
    setResultsPart1(null);
    setPart1Progress(0);
  }, [currentScenarioIdx]);

  const handleShuffleScenario = () => {
    let nextIdx = currentScenarioIdx;
    while (nextIdx === currentScenarioIdx) {
      nextIdx = Math.floor(Math.random() * SCENARIOS.length);
    }
    setCurrentScenarioIdx(nextIdx);
  };

  const handleInputValChange = (inputId: string, value: number) => {
    setScenarioInputs(prev => ({
      ...prev,
      [inputId]: value
    }));
    // Reset output when student changes settings to trigger re-run
    setResultsPart1(null);
    setPart1Progress(0);
  };

  const handleRunPart1Network = () => {
    setPart1IsRunning(true);
    setPart1Progress(10);
    setResultsPart1(null);

    // Dynamic state evaluation steps
    const interval = setInterval(() => {
      setPart1Progress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 15;
      });
    }, 150);

    setTimeout(() => {
      let scoreASum = 0;
      let scoreBSum = 0;

      scenario.inputs.forEach(inp => {
        const val = scenarioInputs[inp.id] !== undefined ? scenarioInputs[inp.id] : inp.defaultValue;
        // Normalize slider values [0-1] relative to max, checkboxes are already 0 or 1
        const normalized = inp.type === 'slider' ? (val / (inp.max || 100)) : val;
        
        scoreASum += normalized * inp.weightA;
        scoreBSum += normalized * inp.weightB;
      });

      // Simple neural activation simulation weights & biases representation
      const biasA = 0.05;
      const biasB = 0.05;
      
      const totalActivationA = Math.max(0, scoreASum + biasA);
      const totalActivationB = Math.max(0, scoreBSum + biasB);
      const denominator = totalActivationA + totalActivationB;

      let percentA = 50;
      let percentB = 50;

      if (denominator > 0) {
        percentA = Math.round((totalActivationA / denominator) * 100);
        percentB = 100 - percentA;
      }

      setResultsPart1({
        scoreA: totalActivationA,
        scoreB: totalActivationB,
        percentA,
        percentB,
        winner: percentA >= percentB ? scenario.classA : scenario.classB
      });
      setPart1IsRunning(false);
    }, 1200);
  };

  // ============================================
  // PART 2 STATES & LOGIC: DESIGN YOUR INTERACTIVE NETWORK
  // ============================================
  const [inputNeurons, setInputNeurons] = useState<number>(4);
  const [hiddenLayersCount, setHiddenLayersCount] = useState<number>(2);
  const [hiddenNeurons, setHiddenNeurons] = useState<number[]>([6, 4]); // Neurons in each hidden layer
  const [outputNeurons, setOutputNeurons] = useState<number>(2);
  
  // Custom states showing compiled status
  const [isCompiled, setIsCompiled] = useState<boolean>(true);
  const [analysisReport, setAnalysisReport] = useState<{
    totalNeurons: number;
    totalConnections: number;
    layersList: number[];
    complexity: string;
    description: string;
  } | null>(null);

  // Sync hidden layer counts to size changes
  useEffect(() => {
    if (hiddenNeurons.length !== hiddenLayersCount) {
      const newHiddenSizes = [...hiddenNeurons];
      if (hiddenLayersCount > hiddenNeurons.length) {
        while (newHiddenSizes.length < hiddenLayersCount) {
          newHiddenSizes.push(5); // Default size for newly added layers
        }
      } else {
        newHiddenSizes.splice(hiddenLayersCount);
      }
      setHiddenNeurons(newHiddenSizes);
    }
    // De-compile to let student compile fresh networks
    setIsCompiled(false);
  }, [hiddenLayersCount]);

  const handleUpdateHiddenNeuronSize = (layerIndex: number, change: number) => {
    const updated = [...hiddenNeurons];
    const newSize = Math.max(1, Math.min(12, updated[layerIndex] + change));
    updated[layerIndex] = newSize;
    setHiddenNeurons(updated);
    setIsCompiled(false);
  };

  const handleCompileNetwork = () => {
    // Generate total neurons count
    const total = inputNeurons + hiddenNeurons.reduce((sum, n) => sum + n, 0) + outputNeurons;
    
    // Generate total connection synapses
    let connections = 0;
    let prevSize = inputNeurons;
    
    const allLayers = [inputNeurons, ...hiddenNeurons, outputNeurons];
    for (let i = 1; i < allLayers.length; i++) {
      connections += prevSize * allLayers[i];
      prevSize = allLayers[i];
    }

    let complexityLevel = "Оңай";
    let complexityDesc = "Қарапайым заңдылықтар мен сызықтық логикалық функцияларды (AND/OR секілді) орындауға жарамды шағын желі.";

    if (connections > 20 && connections <= 50) {
      complexityLevel = "Орташа";
      complexityDesc = "Көптеген қарапайым кескіндер мен негізгі классификациялау тапсырмаларын оңай орындай алады.";
    } else if (connections > 50 && connections <= 110) {
      complexityLevel = "Жоғары";
      complexityDesc = "Бұл күрделі заңдылықтарды, адамдарды немесе ауа райын болжау секілді терең мәліметтерді өңдеуге қабілетті.";
    } else if (connections > 110) {
      complexityLevel = "Аса күрделі (Терең)";
      complexityDesc = "Қазіргі заманауи семантикалық іздеу және күрделі кескіндерді тану модельдеріне жақын, жоғары өнімді желі құрылымы.";
    }

    setAnalysisReport({
      totalNeurons: total,
      totalConnections: connections,
      layersList: allLayers,
      complexity: complexityLevel,
      description: complexityDesc
    });
    setIsCompiled(true);
  };

  // Compile initially on load
  useEffect(() => {
    handleCompileNetwork();
  }, []);

  return (
    <div className="space-y-6">
      
      {/* Dynamic Tabs Navigation Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-2 flex gap-2">
        <button
          onClick={() => setActiveLabTab('learn')}
          className={`flex-1 py-3 px-4 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
            activeLabTab === 'learn'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-white text-slate-500 hover:text-slate-800'
          }`}
        >
          <Cpu size={16} />
          1-БӨЛІМ: Желі қалай жұмыс істейді?
        </button>

        <button
          onClick={() => {
            setActiveLabTab('build');
            // Recompute report to keep inline sync valid
            setTimeout(handleCompileNetwork, 50);
          }}
          className={`flex-1 py-3 px-4 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
            activeLabTab === 'build'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-white text-slate-500 hover:text-slate-800'
          }`}
        >
          <Settings size={16} />
          2-БӨЛІМ: Желіні өзің құрастыр
        </button>
      </div>

      {/* ========================================================================= */}
      {/* Tab 1: HOW NEURAL NETWORKS WORK (learn) */}
      {/* ========================================================================= */}
      {activeLabTab === 'learn' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-md text-[9px] font-black uppercase tracking-wider">
                Тәжірибелік симуляция
              </span>
              <h3 className="text-lg font-black text-slate-900">
                1-Бөлім: Нейрондық желілер қалай жұмыс істейді?
              </h3>
              <p className="text-slate-500 text-xs font-semibold">
                Жүйе кездейсоқ сипаттарды береді. Сол белгілерді өзгертіп, оң жақта Салмақтар мен Қабаттар заңдылығын бақылаңыз.
              </p>
            </div>

            <button
              onClick={handleShuffleScenario}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 self-start md:self-center"
            >
              <Shuffle size={14} />
              Жаңа мысал генерациялау
            </button>
          </div>

          {/* Stepper with current active scenario highlights */}
          <div className="p-4 bg-slate-50/70 border border-slate-100 rounded-2xl">
            <div className="flex justify-between items-center pb-2 border-b border-slate-200/50 mb-2">
              <span className="text-[11px] font-black text-slate-700 uppercase tracking-wider">
                Ағымдағы сценарий:
              </span>
              <span className="text-xs font-black text-blue-600 uppercase">
                {scenario.title}
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              {scenario.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* INPUTS PANEL */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Activity size={14} className="text-blue-500" />
                  Кіріс белгілері (Input Features)
                </span>

                <div className="space-y-4">
                  {scenario.inputs.map((inp) => {
                    const currentVal = scenarioInputs[inp.id] !== undefined ? scenarioInputs[inp.id] : inp.defaultValue;
                    
                    return (
                      <div 
                        key={inp.id} 
                        className={`p-4 rounded-2xl border transition-all ${
                          currentVal > 0 
                            ? 'border-blue-500 bg-blue-50/10 shadow-sm' 
                            : 'border-slate-150 bg-white'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-black text-slate-850">
                            {inp.name}
                          </span>
                          <span className="text-xs font-mono font-bold text-blue-600">
                            {inp.type === 'checkbox' 
                              ? (currentVal > 0 ? "1 (Таңдалды)" : "0 (Өшірулі)") 
                              : currentVal
                            }
                          </span>
                        </div>

                        {inp.type === 'checkbox' ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleInputValChange(inp.id, 1)}
                              className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider border transition-all ${
                                currentVal === 1 
                                  ? 'bg-blue-600 text-white border-blue-600' 
                                  : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              Иә (1)
                            </button>
                            <button
                              onClick={() => handleInputValChange(inp.id, 0)}
                              className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider border transition-all ${
                                currentVal === 0 
                                  ? 'bg-blue-600 text-white border-blue-600' 
                                  : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              Жоқ (0)
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-4">
                            <input
                              type="range"
                              min={inp.min ?? 0}
                              max={inp.max ?? 100}
                              value={currentVal}
                              onChange={(e) => handleInputValChange(inp.id, Number(e.target.value))}
                              className="flex-1 accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
                            />
                            <span className="text-[10px] text-slate-400 font-bold uppercase shrink-0">
                              (Мин: {inp.min}, Макс: {inp.max})
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={handleRunPart1Network}
                  disabled={part1IsRunning}
                  className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 ${
                    part1IsRunning
                      ? 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                      : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-100'
                  }`}
                >
                  {part1IsRunning ? (
                    <>
                      <Activity size={14} className="animate-spin text-blue-500" />
                      Нейрон есептеуде... ({part1Progress}%)
                    </>
                  ) : (
                    <>
                      <Play size={12} fill="white" />
                      Нейрондық желіні іске қосу
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* DIAGRAM VISUALS AND PROCESSING RESULTS */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              
              {/* Neutral Network Visualization Graph for Part 1 (Always keeps active styles depending on inputs status) */}
              <div className="bg-slate-900 rounded-3xl p-6 relative overflow-hidden flex flex-col items-center justify-center min-h-[360px] shadow-inner border border-slate-800">
                
                {/* SVG connection cables */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  {/* Custom dynamically colored active lines based on inputs */}
                  {scenario.inputs.map((inp, idx) => {
                    const currentVal = scenarioInputs[inp.id] !== undefined ? scenarioInputs[inp.id] : inp.defaultValue;
                    const isActive = currentVal > 0;
                    
                    const totalInputs = scenario.inputs.length;
                    const inY = 40 + (idx * (280 / (totalInputs - 1 || 1)));

                    // Lines connecting each input node to 3 Hidden nodes
                    return [110, 190, 270].map((hidY, hIdx) => {
                      const isLineActive = isActive;
                      return (
                        <line
                          key={`l-in-${idx}-hid-${hIdx}`}
                          x1="12%"
                          y1={`${inY}px`}
                          x2="50%"
                          y2={`${hidY}px`}
                          stroke={isLineActive ? '#3b82f6' : '#1e293b'}
                          strokeWidth={isLineActive ? (part1IsRunning ? '2.5' : '1.5') : '1'}
                          strokeDasharray={isLineActive && part1IsRunning ? '6,4' : 'none'}
                          className="transition-all duration-300"
                        />
                      );
                    });
                  })}

                  {/* Lines from Hidden layer to 2 Output points */}
                  {[110, 190, 270].map((hidY, idx) => {
                    const hasAnima = part1IsRunning || resultsPart1;
                    return [130, 230].map((outY, oIdx) => {
                      // Color lines based on outputs
                      let strokeColor = '#1e293b';
                      if (hasAnima) {
                        if (resultsPart1) {
                          if (resultsPart1.winner === scenario.classA && outY === 130) {
                            strokeColor = '#10b981'; // Green for winning class
                          } else if (resultsPart1.winner === scenario.classB && outY === 230) {
                            strokeColor = '#10b981';
                          } else {
                            strokeColor = '#3b82f6';
                          }
                        } else {
                          strokeColor = '#3b82f6';
                        }
                      }

                      return (
                        <line
                          key={`l-hid-${idx}-out-${oIdx}`}
                          x1="50%"
                          y1={`${hidY}px`}
                          x2="88%"
                          y2={`${outY}px`}
                          stroke={strokeColor}
                          strokeWidth={hasAnima ? '2' : '1'}
                          className="transition-all duration-300"
                        />
                      );
                    });
                  })}
                </svg>

                {/* React overlay elements showing nodes */}
                <div className="w-full h-full flex justify-between items-center relative z-10 px-2 min-h-[320px]">
                  
                  {/* Inputs nodes */}
                  <div className="flex flex-col h-full justify-between items-center w-[25%] space-y-4">
                    {scenario.inputs.map((inp, idx) => {
                      const currentVal = scenarioInputs[inp.id] !== undefined ? scenarioInputs[inp.id] : inp.defaultValue;
                      const isActive = currentVal > 0;
                      return (
                        <div key={inp.id} className="flex flex-col items-center">
                          <div 
                            className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                              isActive 
                                ? 'bg-blue-600/40 border-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)] scale-110' 
                                : 'bg-slate-800 border-slate-700'
                            }`}
                          >
                            <span className="text-[7px] font-black text-white px-0.5 truncate max-w-[24px]">X{idx+1}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* 3 Hidden nodes */}
                  <div className="flex flex-col justify-around items-center w-[25%] space-y-12">
                    {[1, 2, 3].map((num) => {
                      const isProcessingHid = part1IsRunning;
                      return (
                        <div
                          key={`hid-${num}`}
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                            isProcessingHid 
                              ? 'bg-blue-400/50 border-blue-300 animate-pulse scale-105 shadow-[0_0_15px_rgba(96,165,250,0.6)]' 
                              : resultsPart1
                              ? 'bg-blue-900/30 border-blue-600'
                              : 'bg-slate-800 border-slate-700'
                          }`}
                        >
                          <span className="text-[8px] font-bold text-slate-400">H{num}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* 2 Output nodes */}
                  <div className="flex flex-col justify-center items-center w-[25%] space-y-16">
                    {/* Class A Output node */}
                    <div className="flex flex-col items-center">
                      <span className="text-[9px] font-black text-slate-400 truncate max-w-[50px]">{scenario.classA}</span>
                      <div 
                        className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                          resultsPart1 && resultsPart1.winner === scenario.classA
                            ? 'bg-green-600/35 border-green-500 shadow-[0_0_20px_rgba(16,185,129,0.9)] scale-115'
                            : part1IsRunning
                            ? 'bg-blue-700/25 border-blue-500 animate-pulse'
                            : 'bg-slate-800 border-slate-700'
                        }`}
                      >
                        <span className="text-[10px] font-black text-white">Y1</span>
                      </div>
                    </div>

                    {/* Class B Output node */}
                    <div className="flex flex-col items-center">
                      <span className="text-[9px] font-black text-slate-400 truncate max-w-[60px]">{scenario.classB}</span>
                      <div 
                        className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                          resultsPart1 && resultsPart1.winner === scenario.classB
                            ? 'bg-green-600/35 border-green-500 shadow-[0_0_20px_rgba(16,185,129,0.9)] scale-115'
                            : part1IsRunning
                            ? 'bg-blue-700/25 border-blue-500 animate-pulse'
                            : 'bg-slate-800 border-slate-700'
                        }`}
                      >
                        <span className="text-[10px] font-black text-white">Y2</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Title overlay */}
                <div className="absolute bottom-2.5 w-full px-6 flex justify-between text-[8px] font-black uppercase tracking-widest text-slate-500/90 select-none">
                  <span>Кіріс қабаты (Inputs)</span>
                  <span>Жасырын қабат (Hidden)</span>
                  <span>Шығыс қабаты (Outputs)</span>
                </div>
              </div>

              {/* Dynamic Results Outputs Card */}
              {resultsPart1 && (
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4 animate-fade-in text-xs font-bold">
                  <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Желі шешімі:</span>
                    <span className="px-3.5 py-1 bg-green-50 text-green-700 border border-green-100 rounded-xl font-black text-[11px] uppercase tracking-wider flex items-center gap-1.5 animate-bounce">
                      <Check size={12} strokeWidth={3} className="text-green-600" />
                      {resultsPart1.winner}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">Анықтау дәлдігі / Класстар бойынша:</span>
                    
                    <div className="space-y-2">
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="font-extrabold text-slate-750">{scenario.classA}</span>
                          <span className="text-slate-600">{resultsPart1.percentA}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-300 ${
                              resultsPart1.winner === scenario.classA ? 'bg-green-500 animate-pulse' : 'bg-blue-500'
                            }`}
                            style={{ width: `${resultsPart1.percentA}%` }}
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="font-extrabold text-slate-750">{scenario.classB}</span>
                          <span className="text-slate-600">{resultsPart1.percentB}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-300 ${
                              resultsPart1.winner === scenario.classB ? 'bg-green-500 animate-pulse' : 'bg-blue-500'
                            }`}
                            style={{ width: `${resultsPart1.percentB}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50/50 rounded-xl text-[11px] text-slate-600 leading-normal font-semibold">
                    <p>
                      Нейрондық желі кіріс белгілерін өңдеп, ең ықтимал нәтижені таңдады. Салмақтар математикалық заңдылықпен әр таңдалған жинақтың шешім кодын береді.
                    </p>
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* Tab 2: DESIGNING AND COMPILING YOUR OWN NEURAL NETWORK (build) */}
      {/* ========================================================================= */}
      {activeLabTab === 'build' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 bg-green-50 text-green-700 border border-green-100 rounded-md text-[9px] font-black uppercase tracking-wider">
                Интерактивті құрастырушы
              </span>
              <h3 className="text-lg font-black text-slate-900">
                2-Бөлім: Нейрондық желіні өзің құрастыр
              </h3>
              <p className="text-slate-500 text-xs font-semibold">
                Желідегі Кіріс, Жасырын және Шығыс нейрон сандарын баптаңыз. «Желіні құру» басып, динамикалық құрылым мен сипаттамаларды талдаңыз.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* STRUCTURE CONTROLS */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-5 space-y-5">
                <span className="text-xs font-black uppercase tracking-wider text-slate-500 block pb-2 border-b border-slate-250">
                  Желі құрылымы параметрлері
                </span>

                {/* Input Layer adjustment slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                    <span className="flex items-center gap-1.5">
                      <Layers size={13} className="text-blue-500" />
                      Кіріс нейрон саны (Inputs):
                    </span>
                    <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 rounded-lg text-xs font-black">
                      {inputNeurons}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={inputNeurons}
                    onChange={(e) => {
                      setInputNeurons(Number(e.target.value));
                      setIsCompiled(false);
                    }}
                    className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
                  />
                  <p className="text-[9px] text-slate-400 font-bold leading-tight">
                    Бұл жерге талданатын объектінің қасиеттері мен белгілері (Түсі, үлкендігі, т.б.) жатады.
                  </p>
                </div>

                {/* Hidden Layers count slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                    <span className="flex items-center gap-1.5">
                      <Cpu size={13} className="text-blue-500" />
                      Жасырын қабат саны (Hidden Layers):
                    </span>
                    <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 rounded-lg text-xs font-black">
                      {hiddenLayersCount}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={3}
                    value={hiddenLayersCount}
                    onChange={(e) => {
                      setHiddenLayersCount(Number(e.target.value));
                      setIsCompiled(false);
                    }}
                    className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
                  />
                  <p className="text-[9px] text-slate-400 font-bold leading-tight">
                    Мәліметтерді өңдейтін және абстрактілі заңдылықтар тауып үйренетін ішкі қабаттар саны.
                  </p>
                </div>

                {/* Interactive sliders for adjusting each Hidden Layer sizes */}
                <div className="space-y-3.5 pt-2 border-t border-slate-200/60">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                    Әр қабаттағы нейрон сандары:
                  </span>
                  
                  {hiddenNeurons.map((val, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 rounded-xl p-3 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-black text-slate-700">
                          {idx + 1}-жасырын қабат:
                        </span>
                        
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleUpdateHiddenNeuronSize(idx, -1)}
                            className="p-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded"
                            title="Азайту"
                          >
                            <Minus size={10} strokeWidth={3} />
                          </button>
                          <span className="text-[11px] font-black w-6 text-center text-blue-600">
                            {val}
                          </span>
                          <button
                            onClick={() => handleUpdateHiddenNeuronSize(idx, 1)}
                            className="p-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded"
                            title="Қосу"
                          >
                            <Plus size={10} strokeWidth={3} />
                          </button>
                        </div>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={12}
                        value={val}
                        onChange={(e) => {
                          const updated = [...hiddenNeurons];
                          updated[idx] = Number(e.target.value);
                          setHiddenNeurons(updated);
                          setIsCompiled(false);
                        }}
                        className="w-full h-1 accent-blue-500 bg-slate-100 rounded-lg cursor-pointer"
                      />
                    </div>
                  ))}
                </div>

                {/* Output adjustment block */}
                <div className="space-y-2 pt-2 border-t border-slate-200/65">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                    <span className="flex items-center gap-1.5">
                      <TrendingUp size={13} className="text-blue-500" />
                      Шығыс нейрон саны (Outputs):
                    </span>
                    <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 rounded-lg text-xs font-black">
                      {outputNeurons}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={outputNeurons}
                    onChange={(e) => {
                      setOutputNeurons(Number(e.target.value));
                      setIsCompiled(false);
                    }}
                    className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
                  />
                  <p className="text-[9px] text-slate-400 font-bold leading-tight">
                    Нәтиже болып табылатын соңғы ықтимал санаттар немесе шешімдер саны.
                  </p>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    onClick={handleCompileNetwork}
                    className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <Sparkles size={13} fill="white" />
                    Желіні құру және талдау
                  </button>
                </div>
              </div>
            </div>

            {/* LIVE ARCHITECTURE DRAW & REPORT VISUALS */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              
              {/* Dynamic visual graph based on user parameters */}
              <div className="bg-slate-900 rounded-3xl p-6 relative overflow-hidden flex flex-col items-center justify-center min-h-[380px] border border-slate-800 shadow-inner">
                
                {/* SVG connection lines representing dynamic feedforward structure */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  {isCompiled && analysisReport && (() => {
                    const layers = analysisReport.layersList;
                    const layerSpacing = 100 / (layers.length - 1 || 1);
                    const connectionLines: React.ReactNode[] = [];

                    for (let lIdx = 0; lIdx < layers.length - 1; lIdx++) {
                      const curLayerSize = layers[lIdx];
                      const nextLayerSize = layers[lIdx + 1];
                      
                      const startX = 8 + (lIdx * layerSpacing);
                      const endX = 8 + ((lIdx + 1) * layerSpacing);

                      for (let i = 0; i < curLayerSize; i++) {
                        const startY = 12 + (i * (80 / (curLayerSize - 1 || 1)));
                        for (let j = 0; j < nextLayerSize; j++) {
                          const endY = 12 + (j * (80 / (nextLayerSize - 1 || 1)));
                          
                          connectionLines.push(
                            <line
                              key={`cn-${lIdx}-${i}-${j}`}
                              x1={`${startX}%`}
                              y1={`${startY}%`}
                              x2={`${endX}%`}
                              y2={`${endY}%`}
                              stroke="#1e293b"
                              strokeWidth="0.8"
                              opacity="0.85"
                            />
                          );
                        }
                      }
                    }
                    return connectionLines;
                  })()}
                </svg>

                {/* Nodes overlay */}
                <div className="w-full h-full flex justify-between items-center relative z-10 px-2 min-h-[330px]">
                  {isCompiled && analysisReport && (() => {
                    const layers = analysisReport.layersList;
                    return layers.map((size, lIdx) => (
                      <div 
                        key={`layer-${lIdx}`} 
                        className="flex flex-col h-full justify-around items-center space-y-2 select-none"
                        style={{ height: '90%' }}
                      >
                        {Array.from({ length: size }).map((_, nIdx) => (
                          <div 
                            key={`node-${lIdx}-${nIdx}`}
                            className={`rounded-full flex items-center justify-center border-2 transition-transform hover:scale-110 z-10 ${
                              lIdx === 0 
                                ? 'w-5 h-5 bg-blue-600/30 border-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]'
                                : lIdx === layers.length - 1
                                ? 'w-6 h-6 bg-emerald-600/30 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]'
                                : 'w-5 h-5 bg-indigo-600/30 border-indigo-500'
                            }`}
                          >
                            <span className="text-[6px] font-black text-slate-100">
                              {lIdx === 0 ? `I${nIdx+1}` : lIdx === layers.length - 1 ? `O${nIdx+1}` : `H${lIdx}_${nIdx+1}`}
                            </span>
                          </div>
                        ))}
                      </div>
                    ));
                  })()}
                </div>

                {/* dynamic titles label overlay */}
                <div className="absolute bottom-2.5 w-full px-4 flex justify-between text-[7px] font-black uppercase tracking-wider text-slate-500/90 select-none">
                  <span>Кіріс қабаты ({inputNeurons})</span>
                  <span>Жасырын бөлімдер ({hiddenNeurons.join('→')})</span>
                  <span>Шығыс қабаты ({outputNeurons})</span>
                </div>
              </div>

              {/* STATS ANALYZERS DISPLAY */}
              {isCompiled && analysisReport && (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm animate-fade-in">
                  <div className="flex items-center gap-2 pb-2.5 border-b border-slate-200">
                    <Info size={14} className="text-blue-500" />
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-600">
                      Жүйені зерттеу мен талдау есебі (Analysis)
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white border border-slate-200/55 rounded-xl p-3 text-center space-y-0.5">
                      <span className="block text-[8px] font-extrabold text-slate-400 uppercase tracking-wider">Жалпы Нейрондар:</span>
                      <span className="text-lg font-black text-slate-800">{analysisReport.totalNeurons}</span>
                    </div>

                    <div className="bg-white border border-slate-200/55 rounded-xl p-3 text-center space-y-0.5">
                      <span className="block text-[8px] font-extrabold text-slate-400 uppercase tracking-wider">Жалпы байланыстар:</span>
                      <span className="text-lg font-black text-slate-800">{analysisReport.totalConnections}</span>
                    </div>

                    <div className="bg-white border border-slate-200/55 rounded-xl p-3 text-center space-y-0.5">
                      <span className="block text-[8px] font-extrabold text-slate-400 uppercase tracking-wider">Қабаттар Саны:</span>
                      <span className="text-lg font-black text-slate-800">{analysisReport.layersList.length}</span>
                    </div>

                    <div className="bg-white border border-slate-200/55 rounded-xl p-3 text-center space-y-0.5">
                      <span className="block text-[8px] font-extrabold text-slate-400 uppercase tracking-wider">Күрделілік деңгейі:</span>
                      <span className="text-xs font-black text-blue-600 uppercase block truncate">
                        {analysisReport.complexity}
                      </span>
                    </div>
                  </div>

                  <div className="bg-white border border-blue-50 py-3 px-4 rounded-xl space-y-1 text-xs">
                    <p className="font-semibold text-slate-600">
                      <strong className="text-blue-900 font-bold block mb-1">Желі түсіндірмесі:</strong>
                      {analysisReport.description}
                    </p>
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
