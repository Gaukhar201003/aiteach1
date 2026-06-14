import React, { useState, useEffect, useRef, ChangeEvent } from 'react';
import { 
  Upload, 
  Sparkles, 
  Database, 
  HelpCircle, 
  Activity, 
  ImageIcon, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Image as LucideImage,
  Plus,
  Trash2,
  X
} from 'lucide-react';
import * as tf from '@tensorflow/tfjs';
import * as mobilenet from '@tensorflow-models/mobilenet';
import * as knnClassifier from '@tensorflow-models/knn-classifier';

interface ClassImage {
  id: string;
  url: string;
  file: File;
}

interface ClassItem {
  id: string;
  name: string;
  images: ClassImage[];
}

interface TestResult {
  label: string;
  confidence: number;
  confidences: { [className: string]: number };
}

export const MachineLearningLab: React.FC = () => {
  const [model, setModel] = useState<mobilenet.MobileNet | null>(null);
  const [loadingModel, setLoadingModel] = useState<boolean>(true);
  const [training, setTraining] = useState<boolean>(false);
  const [trainingProgress, setTrainingProgress] = useState<number>(0);
  const [trainingTotal, setTrainingTotal] = useState<number>(0);
  const [modelReady, setModelReady] = useState<boolean>(false);
  
  // Custom interactive classes state (Default prefilled classes "Ит" and "Мысық")
  const [classes, setClasses] = useState<ClassItem[]>([
    { id: 'class-dog', name: 'Ит', images: [] },
    { id: 'class-cat', name: 'Мысық', images: [] }
  ]);

  // Test Image section states
  const [testImageUrl, setTestImageUrl] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const testImageRef = useRef<HTMLImageElement>(null);
  const testFileInputRef = useRef<HTMLInputElement>(null);
  const classifierRef = useRef<knnClassifier.KNNClassifier | null>(null);

  // Load MobileNet and initialize KNN classifier on mount
  useEffect(() => {
    let isMounted = true;
    async function loadEnvironments() {
      try {
        setLoadingModel(true);
        setError(null);
        
        await tf.ready();
        
        const loadedModel = await mobilenet.load({
          version: 1,
          alpha: 1.0,
        });

        if (isMounted) {
          classifierRef.current = knnClassifier.create();
          setModel(loadedModel);
          setLoadingModel(false);
        }
      } catch (err: any) {
        console.error("Failed to initialize ML models:", err);
        if (isMounted) {
          setError("Модельдерді жүктеу кезінде қате пайда болды. Желіге қосылуды тексеріңіз.");
          setLoadingModel(false);
        }
      }
    }
    loadEnvironments();
    return () => {
      isMounted = false;
    };
  }, []);

  // Class manipulations
  const handleAddClass = () => {
    setError(null);
    const newClass: ClassItem = {
      id: `class-${crypto.randomUUID()}`,
      name: '',
      images: []
    };
    setClasses([...classes, newClass]);
    setModelReady(false);
    setTestResult(null);
  };

  const handleRemoveClass = (classId: string) => {
    setError(null);
    if (classes.length <= 2) {
      setError("Кемінде 2 класс болуы керек.");
      return;
    }
    setClasses(classes.filter(c => c.id !== classId));
    setModelReady(false);
    setTestResult(null);
  };

  const handleUpdateClassName = (classId: string, name: string) => {
    setClasses(classes.map(c => c.id === classId ? { ...c, name } : c));
    setModelReady(false);
  };

  // Multiple image upload handler for a class
  const handleImageUpload = (classId: string, e: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const files = e.target.files;
    if (!files) return;

    const newImages: ClassImage[] = Array.from(files).map(file => ({
      id: crypto.randomUUID(),
      url: URL.createObjectURL(file),
      file
    }));

    setClasses(classes.map(c => {
      if (c.id === classId) {
        return {
          ...c,
          images: [...c.images, ...newImages]
        };
      }
      return c;
    }));

    setModelReady(false);
    setTestResult(null);
  };

  const handleDeleteImage = (classId: string, imageId: string) => {
    setClasses(classes.map(c => {
      if (c.id === classId) {
        return {
          ...c,
          images: c.images.filter(img => img.id !== imageId)
        };
      }
      return c;
    }));
    setModelReady(false);
    setTestResult(null);
  };

  // KNN training workflow
  const handleTrainModel = async () => {
    if (!model) {
      setError("Модель әлі жүктеліп жатыр");
      return;
    }
    if (classes.length < 2) {
      setError("Кемінде 2 класс болуы керек");
      return;
    }

    const hasEmptyName = classes.some(c => !c.name.trim());
    if (hasEmptyName) {
      setError("Барлық класс атауын енгізіңіз");
      return;
    }

    const hasInsufficientImages = classes.some(c => c.images.length < 3);
    if (hasInsufficientImages) {
      setError("Әр класс үшін кемінде 3 сурет жүктеңіз");
      return;
    }

    setTraining(true);
    setError(null);
    setModelReady(false);
    setTestResult(null);
    setTrainingProgress(0);

    const totalImages = classes.reduce((sum, c) => sum + c.images.length, 0);
    setTrainingTotal(totalImages);

    // Let UI render training state
    setTimeout(async () => {
      try {
        // Re-create KNN classifier container to get clean mapping
        classifierRef.current = knnClassifier.create();
        const classifier = classifierRef.current;

        let count = 0;

        for (const classItem of classes) {
          for (const imgItem of classItem.images) {
            // Load file into memory element
            const imgElement = new Image();
            imgElement.src = imgItem.url;
            await new Promise((resolve, reject) => {
              imgElement.onload = resolve;
              imgElement.onerror = () => reject(new Error(`Суретті жүктеу сәтсіз болды: ${classItem.name}`));
            });

            // Extract activations via MobileNet model
            const activation = model.infer(imgElement, true);
            // Train KNN dynamically
            classifier.addExample(activation, classItem.id);
            activation.dispose();

            count++;
            setTrainingProgress(count);
          }
        }

        setModelReady(true);
      } catch (err: any) {
        console.error("KNN training failure:", err);
        setError("Модельді оқыту кезінде қате пайда болды. Барлық суреттердің жүктелгенін және дұрыстығын тексеріңіз.");
      } finally {
        setTraining(false);
      }
    }, 300);
  };

  // Test Image classification workflow
  const handleImageTestUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setTestResult(null);
    setError(null);
    setTestImageUrl(URL.createObjectURL(file));
  };

  const handlePredictTestImage = async () => {
    if (!modelReady || !classifierRef.current) {
      setError("Алдымен модельді оқытыңыз");
      return;
    }
    if (!testImageUrl || !testImageRef.current) {
      setError("Алдымен тексерілетін суретті жүктеңіз");
      return;
    }

    setAnalyzing(true);
    setError(null);
    setTestResult(null);

    setTimeout(async () => {
      try {
        const img = testImageRef.current;
        if (!img) throw new Error("Түсірілген сурет табылмады");

        const activation = model!.infer(img, true);
        const prediction = await classifierRef.current!.predictClass(activation);
        activation.dispose();

        const predictedClassId = prediction.label;
        const targetClass = classes.find(c => c.id === predictedClassId);
        const matchedName = targetClass ? targetClass.name : 'Анықталмаған';

        const mapConfidences: { [name: string]: number } = {};
        Object.entries(prediction.confidences).forEach(([cId, probability]) => {
          const matchedCls = classes.find(c => c.id === cId);
          const className = matchedCls ? matchedCls.name : 'Басқа';
          mapConfidences[className] = Math.round(probability * 100);
        });

        const winningConfidence = prediction.confidences[predictedClassId] || 0;

        setTestResult({
          label: matchedName,
          confidence: Math.round(winningConfidence * 100),
          confidences: mapConfidences
        });
      } catch (err: any) {
        console.error("Test classification error:", err);
        setError("Суретті талдау кезінде қате пайда болды. Басқа форматты байқап көріңіз.");
      } finally {
        setAnalyzing(false);
      }
    }, 400);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <Database size={20} />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900">1. Машиналық оқыту зертханасы (Өз моделіңді жаса)</h3>
            <p className="text-slate-500 text-xs font-semibold">Оқушы бірнеше класс жасап, әрқайсысына суреттер жүктеп, өз сурет тану моделін оқытады.</p>
          </div>
        </div>

        {/* Engine status indicator */}
        <div className="flex items-center gap-2">
          {loadingModel ? (
            <span className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-100 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5">
              <Activity size={10} className="animate-spin" />
              Модель жүктелуде...
            </span>
          ) : (
            <span className="px-3 py-1 bg-green-50 text-green-700 border border-green-100 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle size={10} />
              MobileNet Extractor дайын
            </span>
          )}
        </div>
      </div>

      {/* Stepper Steps tracker */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-slate-50 border border-slate-101 rounded-2xl">
        {[
          { step: '1', title: 'Класстарды жаса', desc: 'Класс қосып, олардың атауын теріңіз' },
          { step: '2', title: 'Суреттерді жүкте', desc: 'Әр классқа кемінде 3 мысал сурет жүктеңіз' },
          { step: '3', title: 'Модельді оқыт', desc: 'Көрнекі KNN оқыту батырмасын басыңыз' },
          { step: '4', title: 'Суретті анықта', desc: 'Жаңа дербес суретті жүктеп айырыңыз' },
        ].map((item, idx) => (
          <div key={idx} className="space-y-1.5 p-3 relative bg-white rounded-xl border border-slate-200/60 shadow-sm">
            <div className="flex items-center gap-2">
              <span className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-black ${
                idx === 2 && training 
                  ? 'bg-amber-100 text-amber-700 animate-pulse'
                  : idx === 3 && modelReady
                  ? 'bg-green-150 text-green-700'
                  : 'bg-blue-50 text-blue-600'
              }`}>
                {item.step}
              </span>
              <span className="text-[11px] font-black text-slate-800">{item.title}</span>
            </div>
            <p className="text-[10px] text-slate-400 font-semibold leading-tight">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* Classes Construction Workspace (Left col: 7 parts) */}
        <div className="xl:col-span-7 space-y-6">
          <div className="flex justify-between items-center bg-slate-50 border border-slate-100 p-4 rounded-2xl">
            <span className="text-xs font-black uppercase tracking-wider text-slate-500">
              Модель класстары (Санаттар): {classes.length}
            </span>
            <button
              onClick={handleAddClass}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm flex items-center gap-1.5"
            >
              <Plus size={12} />
              Класс қосу
            </button>
          </div>

          <div className="space-y-5">
            {classes.map((classItem, cIdx) => (
              <div 
                key={classItem.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4 hover:border-slate-300 transition-colors"
              >
                {/* Class header & Input */}
                <div className="flex items-center gap-3 justify-between">
                  <div className="flex-1 max-w-xs md:max-w-md">
                    <input
                      type="text"
                      placeholder="Мәселен, Ит, Мысық, Көлік..."
                      value={classItem.name}
                      onChange={(e) => handleUpdateClassName(classItem.id, e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:bg-white rounded-xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-300 text-xs font-black"
                    />
                  </div>
                  
                  <button
                    onClick={() => handleRemoveClass(classItem.id)}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    title="Классты өшіру"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Multiple Images Upload within Class */}
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2 items-center">
                    <label className="cursor-pointer px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 select-none">
                      <Upload size={12} />
                      Суреттер қосу
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={(e) => handleImageUpload(classItem.id, e)}
                        className="hidden"
                      />
                    </label>
                    <span className="text-[10px] font-semibold text-slate-400">
                      {classItem.images.length === 0 
                        ? 'Әлі сурет жүктелмеді (кемінде 3 қажет)' 
                        : `Жүктелді: ${classItem.images.length} сурет`}
                    </span>
                  </div>

                  {/* Class Uploaded Previews Grid */}
                  {classItem.images.length > 0 && (
                    <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2 pb-1">
                      {classItem.images.map((imgItem) => (
                        <div 
                          key={imgItem.id} 
                          className="relative aspect-square border border-slate-200 rounded-xl overflow-hidden group bg-slate-50 flex items-center justify-center"
                        >
                          <img
                            src={imgItem.url}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                          <button
                            onClick={() => handleDeleteImage(classItem.id, imgItem.id)}
                            className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Model trainer action */}
          <button
            onClick={handleTrainModel}
            disabled={training || loadingModel}
            className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 ${
              training || loadingModel
                ? 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                : 'bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-100'
            }`}
          >
            {training ? (
              <>
                <Activity size={14} className="animate-spin" />
                Үйретілуде: {trainingProgress} / {trainingTotal} сурет...
              </>
            ) : (
              <>
                <Sparkles size={14} fill="white" />
                Жеке модельді оқыту (KNN)
              </>
            )}
          </button>
        </div>

        {/* Prediction and testing (Right col: 5 parts) */}
        <div className="xl:col-span-5 space-y-6">
          <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl space-y-4 flex flex-col justify-between h-full">
            <div className="space-y-4">
              <span className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <TrendingUp size={14} className="text-blue-500" />
                Модельді тестілеу
              </span>

              {/* Upload image for test */}
              <div className="space-y-3">
                <input
                  type="file"
                  ref={testFileInputRef}
                  onChange={handleImageTestUpload}
                  accept="image/*"
                  className="hidden"
                />

                <div 
                  onClick={() => testFileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center gap-2.5 transition-all cursor-pointer ${
                    testImageUrl 
                      ? 'border-blue-500 bg-blue-50/10' 
                      : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50/50'
                  }`}
                >
                  {testImageUrl ? (
                    <div className="max-h-48 rounded-xl overflow-hidden flex justify-center items-center">
                      <img
                        ref={testImageRef}
                        src={testImageUrl}
                        alt="Тексерілетін сурет"
                        className="max-h-44 object-contain rounded-xl w-auto"
                      />
                    </div>
                  ) : (
                    <div className="text-center space-y-1.5">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-sm">
                        <Upload size={16} />
                      </div>
                      <p className="text-xs font-black text-slate-800">Тексеретін жаңа суретті жүктеңіз</p>
                    </div>
                  )}
                </div>

                <button
                  onClick={handlePredictTestImage}
                  disabled={analyzing || !modelReady || !testImageUrl}
                  className={`w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all border ${
                    analyzing || !modelReady || !testImageUrl
                      ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                      : 'bg-white border-blue-600 text-blue-600 hover:bg-blue-50/60'
                  }`}
                >
                  {analyzing ? 'Сурет талдануда...' : 'Анықтау'}
                </button>
              </div>

              {/* Output prediction results */}
              {testResult && (
                <div className="bg-white border border-blue-100 rounded-2xl p-4.5 space-y-4 shadow-sm animate-fade-in text-xs font-bold">
                  <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Жеңімпаз класс:</span>
                    <span className="px-2.5 py-0.5 bg-blue-600 text-white rounded-lg font-black text-[11px] uppercase tracking-wider">
                      {testResult.label}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">Класстар бойынша ықтималдық:</span>
                    <div className="space-y-2">
                      {Object.entries(testResult.confidences).map(([clsName, percent]) => (
                        <div key={clsName} className="space-y-1">
                          <div className="flex justify-between text-[11px]">
                            <span className="font-extrabold text-slate-700">{clsName}</span>
                            <span className="text-slate-500">{percent}%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div 
                              className="bg-blue-600 h-full rounded-full transition-all duration-300"
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50/50 rounded-xl space-y-1 text-[11px] text-slate-600 leading-normal font-semibold">
                    <p>
                      Модель сіз жүктеген мысал суреттер арқылы әр класстың визуалды белгілерін үйренді. Жаңа суретті сол белгілермен салыстырып, ең ұқсас классты таңдады.
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs text-red-700 font-bold leading-normal">
                  <AlertCircle size={14} className="shrink-0" />
                  {error}
                </div>
              )}

              {modelReady && !testResult && (
                <div className="p-3 bg-green-50 border border-green-150 rounded-xl flex items-center gap-2 text-[11px] text-green-700 font-bold">
                  <CheckCircle size={14} className="shrink-0 text-green-600" />
                  Модель дайын. Енді жаңа суретті жүктеп тексеріңіз.
                </div>
              )}
            </div>

            <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl flex gap-3 text-slate-600/90 text-xs leading-relaxed mt-4">
              <HelpCircle size={18} className="text-blue-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-blue-900 block font-bold mb-1">Мұғалім түсіндірмесі:</strong>
                Бұл жерде MobileNet нейроселі дайын белгі табу орнына, тек суреттің визуалды активациялық векторларын (Features) шығарып береді. Сол векторлар <strong>KNN (K-Nearest Neighbors / K-жуық көршілер)</strong> алгоритмі арқылы бұрын жүктелген таңбалы суреттермен салыстырылады!
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
