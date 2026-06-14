import React, { useState } from 'react';
import { AlertTriangle, HelpCircle, Activity, RefreshCw } from 'lucide-react';

interface BiasedData {
  time: string;
  result: string;
}

export const AIErrorsLab: React.FC = () => {
  const [biasedDataset] = useState<BiasedData[]>([
    { time: '5 сағат оқу', result: 'Жақсы' },
    { time: '6 сағат оқу', result: 'Жақсы' },
    { time: '7 сағат оқу', result: 'Жақсы' },
  ]);

  const [isTraining, setIsTraining] = useState<boolean>(false);
  const [isTrained, setIsTrained] = useState<boolean>(false);
  const [testTested, setTestTested] = useState<boolean>(false);
  const [prediction, setPrediction] = useState<string | null>(null);

  const handleTrain = () => {
    setIsTraining(true);
    setIsTrained(false);
    setTestTested(false);
    setPrediction(null);
    setTimeout(() => {
      setIsTraining(false);
      setIsTrained(true);
    }, 1500);
  };

  const handleTest = () => {
    if (!isTrained) return;
    setTestTested(true);
    // The model has ONLY seen 'Жақсы' results, so it is biased to predict 'Жақсы' even for 1 hour.
    setPrediction('Жақсы');
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
          <AlertTriangle size={20} />
        </div>
        <div>
          <h3 className="text-lg font-black text-slate-900">3. AI қателіктері зертханасы</h3>
          <p className="text-slate-500 text-xs font-semibold">Оқушы жасанды интеллекттің неге кейде өрескел қате жауап беретінін түсінеді.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Biased Data Table */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <AlertTriangle className="text-amber-500" size={14} />
              Біржақты деректер жинағы (Biased Dataset)
            </span>
          </div>

          <div className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="p-3">Оқу уақыты</th>
                  <th className="p-3">Нәтиже (Баға)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 font-medium text-slate-700">
                {biasedDataset.map((data, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-3">{data.time}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-50 text-green-700 border border-green-100">
                        {data.result}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            onClick={handleTrain}
            disabled={isTraining}
            className={`w-full py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
              isTraining 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-100'
            }`}
          >
            {isTraining ? (
              <>
                <Activity size={14} className="animate-spin" />
                AI үйретілуде...
              </>
            ) : (
              <>
                <RefreshCw size={14} />
                AI-ды үйрету
              </>
            )}
          </button>
        </div>

        {/* Right: New condition testing & conclusion */}
        <div className="space-y-5 bg-slate-50 rounded-2xl p-5 border border-slate-100 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-black uppercase tracking-wider text-slate-400">
              Жаңа жағдайды тексеру
            </span>

            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4 shadow-sm">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-600">Тестілік жағдай:</span>
                <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-100 font-bold rounded-lg text-[10px]">
                  1 сағат оқу (Өте аз)
                </span>
              </div>

              <button
                onClick={handleTest}
                disabled={!isTrained || isTraining}
                className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border ${
                  !isTrained
                    ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                }`}
              >
                {!isTrained ? 'Алдымен AI-ды үйретіңіз' : 'Нәтижені тексеру'}
              </button>
            </div>

            {testTested && prediction && (
              <div className="p-4 bg-red-50/50 border border-red-100 rounded-xl space-y-2 animate-fade-in">
                <div className="text-[10px] font-black uppercase tracking-widest text-red-500">AI Болжамы:</div>
                <div className="text-xs font-bold text-slate-800">
                  Қорытынды баға: <span className="text-red-600 font-black">{prediction}</span>
                </div>
                <div className="text-[10px] text-red-600 leading-relaxed font-semibold">
                  ⚠️ Назар аударыңыз! 1 сағат қана оқыған оқушыға AI "Жақсы" деген қате болжам берді. Неге бұлай болды?
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl flex gap-3 text-slate-600/90 text-xs leading-relaxed">
            <HelpCircle size={18} className="text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-blue-900 block font-bold mb-1">Мұғалім түсіндірмесі:</strong>
              Деректер біржақты болғандықтан (оқу жинағында тек "Жақсы" бағалар болды), модель барлық жағдайды дұрыс бағалай алмайды. Бұл <strong>bias (жүйелі ауытқу)</strong> немесе дерек жеткіліксіздігі деп аталады. Теңгерімді деректер жинау өте маңызды!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
