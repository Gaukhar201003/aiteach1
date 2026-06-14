import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  HeartPulse,
  Truck,
  Coins,
  Sprout,
  Factory,
  ShoppingBag,
  ShieldCheck,
  Globe,
  Bot,
  Rocket,
  Building2,
  Newspaper,
  Palette,
  Code2,
  Briefcase,
  Layers,
  Sparkles,
  Info,
  Check,
  Zap,
  Clock,
  ArrowRight,
  ChevronRight,
  ShieldAlert,
  Search,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  Cpu,
  RefreshCw,
  Sliders,
  Play
} from 'lucide-react';

interface ApplicationField {
  id: number;
  slug: string;
  title: string;
  shortDesc: string;
  icon: React.ComponentType<any>;
  color: string;
  details: {
    advantages: string[];
    examples: string[];
    realWorldUse: string;
  };
}

const FIELDS_DATA: ApplicationField[] = [
  {
    id: 1,
    slug: 'education',
    title: 'Білім беру',
    shortDesc: 'Адаптивті білім беру траекториялары мен автоматты бағалау жүйесі.',
    icon: GraduationCap,
    color: 'from-blue-500 to-indigo-600',
    details: {
      advantages: [
        'Жеке оқушының қарқынына бейімделу мүмкіндігі.',
        'Мұғалімдерді күнделікті рутиналық жұмыстардан босату.',
        'Білімдегі олқылықтарды нақты уақыт режимінде анықтау.'
      ],
      examples: [
        'Duolingo, Khan Academy бейімделгіш алгоритмдері.',
        'Жасанды интеллект көмегімен эсселерді автоматты тексеру.',
        'Автоматтандырылған сабақ жоспарларын жасау.'
      ],
      realWorldUse: 'Қазақстандағы Kүнделік және басқа да цифрлық платформаларда оқушылар белсенділігі мен бағаларын болжау алгоритмдері енгізілуде.'
    }
  },
  {
    id: 2,
    slug: 'healthcare',
    title: 'Денсаулық сақтау',
    shortDesc: 'МРТ/КТ суреттерін талдау және алдын ала емдеу ұсыныстары.',
    icon: HeartPulse,
    color: 'from-emerald-500 to-teal-600',
    details: {
      advantages: [
        'Ауруды өте ерте сатысында дәл анықтау.',
        'Рентген, МРТ суреттерін секунд ішінде өңдеп, аномалияны табу.',
        'Жеке ДНҚ негізінде ең оңтайлы дәрі-дәрмек комбинациясын таңдау.'
      ],
      examples: [
        'IBM Watson Health онкологиялық зерттеулері.',
        'Рентген суреттеріндегі пневмония мен ісіктерді КТ талдаумен анықтау.',
        'Google Health көз торының зақымдануын зерттеу алгоритмдері.'
      ],
      realWorldUse: 'Заманауи ауруханаларда КТ суреттерін тез арада сұрыптап, дәрігерге көмекші шешім ұсынатын бағдарламалар қолданылады.'
    }
  },
  {
    id: 3,
    slug: 'logistics',
    title: 'Көлік және логистика',
    shortDesc: 'Оңтайлы маршруттарды есептеу және автономды көліктер басқару.',
    icon: Truck,
    color: 'from-cyan-500 to-blue-600',
    details: {
      advantages: [
        'Жанармай шығынын азайту және жеткізу жылдамдығын арттыру.',
        'Кептелістер мен ауа райын алдын ала есепке алу.',
        'Адрестерді тиімді топтастыру.'
      ],
      examples: [
        'UPS Orion жүйесі - бағыттарды оңтайландыру арқылы миллиондаған литр отын үнемдейді.',
        'Tesla, Waymo автопилоттары.',
        'Сұрыптау қоймаларындағы роботтандырылған логистика.'
      ],
      realWorldUse: 'Яндекс.Go немесе жеткізу қызметтері курьерлерге ең тиімді нүктелерді есептеп, тапсырысты автоматты түрде бөледі.'
    }
  },
  {
    id: 4,
    slug: 'finance',
    title: 'Қаржы және банк',
    shortDesc: 'Несиелік скоринг, алаяқтықты анықтау және автоматты сауда.',
    icon: Coins,
    color: 'from-amber-500 to-orange-600',
    details: {
      advantages: [
        'Клиенттің төлем қабілетін секунд ішінде есептеу (Несие скорингі).',
        'Картадан күдікті операцияларды тез анықтап, алаяқтықты бұғаттау.',
        'Биржалық сауданы робот-кеңесшілер арқылы орындау.'
      ],
      examples: [
        'Банктердегі кредит мақұлдау алгоритмдері.',
        'Күмәнді транзакцияларды автоматты бұғаттайтын Antifraud жүйелері.',
        'Қаржылық нарықтардағы жоғары жиілікті сауда боттары (HFT).'
      ],
      realWorldUse: 'Kaspi, Halyk Bank сияқты қазақстандық қосымшаларда несие беру шешімдері жасанды интеллект талдауы бойынша лезде қабылданады.'
    }
  },
  {
    id: 5,
    slug: 'agriculture',
    title: 'Ауыл шаруашылығы',
    shortDesc: 'Өнімділікті болжау және зақымдалған өсімдіктерді анықтау.',
    icon: Sprout,
    color: 'from-green-500 to-emerald-600',
    details: {
      advantages: [
        'Жер серіктері нен дрондар арқылы егістікті бақылау.',
        'Су және тыңайтқыш шығындарын оңтайландыру.',
        'Өсімдік аурулары мен арамшөптерді уақытылы табу.'
      ],
      examples: [
        'John Deere ақылды сепкіштері мен комбайндары.',
        'Дрон суреттері арқылы топырақ ылғалдылығын сызу.',
        'Ауа райы өзгерістеріне байланысты өнім көлемін болжау.'
      ],
      realWorldUse: 'Солтүстік Қазақстанның ірі агрохолдингтерінде спутниктен NDVI индекстерін талдап, егіс науқанын тиімді жоспарлайды.'
    }
  },
  {
    id: 6,
    slug: 'industry',
    title: 'Өнеркәсіп',
    shortDesc: 'Құрылғылардың бұзылуын болжау және зауыттарды ақылды талдау.',
    icon: Factory,
    color: 'from-slate-650 to-zinc-800',
    details: {
      advantages: [
        'Құрылғылардың ақауын алдын ала біліп, өндіріс тоқталуын болдырмау.',
        'Сапа бақылауын визуалды датчиктер арқылы автоматты жүргізу.',
        'Энергияны тиімді тұтыну балансын реттеу.'
      ],
      examples: [
        'Siemens MindSphere өндірістік платформасы.',
        'Конвейер бойынан зауыттық ақауы бар тауарларды камерамен сұрыптау.',
        'Мұнай бұрғылау қондырғыларындағы қысым датчиктерін нақты уақытта талдау.'
      ],
      realWorldUse: 'Мұнай-газ және металлургия кәсіпорындарында апатты жағдайларды алдын ала болжайтын «Индустрия 4.0» жобалары кеңінен басталды.'
    }
  },
  {
    id: 7,
    slug: 'marketing',
    title: 'Сауда және маркетинг',
    shortDesc: 'Ұсыныс жүйелері және сатып алушылардың мінез-құлқын талдау.',
    icon: ShoppingBag,
    color: 'from-pink-500 to-rose-650',
    details: {
      advantages: [
        'Клиентке дәл қазір керек тауарды дәл тауып ұсыну.',
        'Премиум бағаны сұраныс пен бәсекелестерге қарай динамикалық түрде өзгерту.',
        'Мақсатты топтарды дәл тауып, жарнама бюджетін тиімді орындау.'
      ],
      examples: [
        'Netflix, Amazon немесе Wildberries ұсыныстар алгоритмі.',
        'Әуе билеттерінің бағасын сұранысқа сай өзгертетін динамикалық прайсинг.',
        'Жарнамалық кампанияларды әлеуметтік медиада бағыттау (Targeting).'
      ],
      realWorldUse: 'Кез келген ірі ритейлер немесе маркетплейс сіз бұрын көрген заттар негізінде «Сізге ұсынылатын тауарлар» тізімін AI арқылы шығарады.'
    }
  },
  {
    id: 8,
    slug: 'security',
    title: 'Қауіпсіздік',
    shortDesc: 'Бет-әлпетті тану, бейнебақылаудағы қауіпті әрекеттерді белгілеу.',
    icon: ShieldCheck,
    color: 'from-red-500 to-rose-700',
    details: {
      advantages: [
        'Адамдар көп шоғырланған жерде іздеудегі тұлғаларды жылдам табу.',
        'Рұқсат етілмеген аумаққа кіруді немесе күдікті әрекетті тану.',
        'Киберқауіптер мен фишинг шабуылдарды жылдам тоқтату.'
      ],
      examples: [
        'Сергек немесе әуежайлардағы мемлекеттік бет тану камералары (FaceID).',
        'Банктердегі биометриялық сәйкестендіру.',
        'Вирустардың жаңа белсенділігін нейрондық желі көмегімен іздеу.'
      ],
      realWorldUse: 'Көшелерде орнатылған ақылды камера жүйелері жол ережесін бұзу, қауіпті апаттарды автоматты тіркеп отырады.'
    }
  },
  {
    id: 9,
    slug: 'ecology',
    title: 'Экология және қоршаған орта',
    shortDesc: 'Ауа мен судың сапасын, жаһандық жылыну қарқынын бағалау.',
    icon: Globe,
    color: 'from-emerald-600 to-green-700',
    details: {
      advantages: [
        'Экологиялық апаттарды (орман өрттері, тасқын) алдын ала болжау.',
        'Ауаның ластану индексін (AQI) талдап, себебін анықтау.',
        'Жабайы жануарлар популяциясын спутниктен бақылау.'
      ],
      examples: [
        'Орман өрттерінің ошақтарын дрон мен термо-камера көмегімен бақылау.',
        'Мұхиттағы пластик пен қоқыс дақтарының қозғалысын есептеу.',
        'Қалаларда су тұтынуды оңтайландыратын жүйелер.'
      ],
      realWorldUse: 'Қоршаған ортаны қорғау министрліктері ауадағы зиянды бөлшектерді есептейтін сенсорларды AI талдау орталықтарына біріктіреді.'
    }
  },
  {
    id: 10,
    slug: 'robotics',
    title: 'Робототехника',
    shortDesc: 'Кедергілерді айналып өту, манипуляторлар мен логистика роботтары.',
    icon: Bot,
    color: 'from-violet-500 to-purple-600',
    details: {
      advantages: [
        'Зауыттар мен қоймалардағы қауіпті физикалық жұмыстарды адамсыз атқару.',
        'Жинақтау кезіндегі жоғары миллиметрлік дәлдік.',
        '3D кеңістікті жылдам бағдарлау.'
      ],
      examples: [
        'Boston Dynamics роботтарының қозғалысы.',
        'Amazon қоймаларындағы сұрыптаушы роботтар командасы.',
        'Үй жинайтын ақылды робот-шаңсорғыштардың жол салуы.'
      ],
      realWorldUse: 'Қазіргі заманауи зауыттардағы конвейерлік дәнекерлеу, бөлшектерді тасымалдау жұмыстары түгелдей AI қолдайтын қолдарға жүктелген.'
    }
  },
  {
    id: 11,
    slug: 'space',
    title: 'Ғарыш саласы',
    shortDesc: 'Рельефті жіктеу, спутниктік суреттерді өңдеу, космосты зерттеу.',
    icon: Rocket,
    color: 'from-purple-700 to-indigo-900',
    details: {
      advantages: [
        'Алып телескоптар жинайтын терабайттаған деректерді өңдеу.',
        'Жаңа экзопланеталар мен астероидтарды автоматты сүзгіден өткізу.',
        'Басқа ғарыш денелерінің бетін жіктеп, талдау.'
      ],
      examples: [
        'NASA марсоходтарының кедергілерді жою навигациясы.',
        ' Kepler телескопының планеталарды анықтаушы нейрондық желілері.',
        'Спутниктік радарлық деректерді деформациялауды болжау.'
      ],
      realWorldUse: 'Ғарыштық агенттіктер басқа галактикалардан келетін радиосигналдар арасындағы заңды ауытқуларды AI көмегімен іздеп келеді.'
    }
  },
  {
    id: 12,
    slug: 'smartcity',
    title: 'Ақылды қалалар',
    shortDesc: 'Ақылды бағдаршамдар, ресурстарды басқару және кептелісті азайту.',
    icon: Building2,
    color: 'from-indigo-500 to-sky-650',
    details: {
      advantages: [
        'Көлік ағынына қарап бағдаршам уақытын өзгерту (Кептелісті 20%-ға азайту).',
        'Көше жарықтарын адам өткенде ғана жағып, қуатты үнемдеу.',
        'Қоқыстардың толу деңгейін бақылау.'
      ],
      examples: [
        'Сингапур мен Барселонаның ақылды қалалық инфрақұрылымы.',
        'Трафикті бейнебақылау камераларымен талдап, ақылды жасыл толқын құру.',
        'Электр желілеріндегі ақауларды лезде бағыттау.'
      ],
      realWorldUse: 'Алматы мен Астана сияқты қалаларда бағдаршамдардың жұмыс уақытын көлік тығыздығына қарай автоматты баптайтын цифрлық жобалар іске асып жатыр.'
    }
  },
  {
    id: 13,
    slug: 'media',
    title: 'Медиа және журналистика',
    shortDesc: 'Мәтіндерді генерациялау, қысқаша мазмұнын жасау, жаңалықтар жазу.',
    icon: Newspaper,
    color: 'from-orange-500 to-red-600',
    details: {
      advantages: [
        'Құрғақ фактілер мен статистика негізінде спорт не қаржы жаңалықтарын лезде жазу.',
        'Мәтіндерді басқа тілдерге жоғары дәлдікпен аудару.',
        'Видео мен аудио файлдарды автоматты мәтінге айналдыру (Транскрипция).'
      ],
      examples: [
        'Associated Press-тің қаржылық есептерін автоматты жазатын AI Боттары.',
        'Мәтінді дауыстаушы нейрожелі дикторлары.',
        'Мақалаларды автоматты түрде тақырыптар мен бөлімдерге жинақтау.'
      ],
      realWorldUse: 'Көптеген ақпараттық агенттіктер күнделікті ауа райы мен биржа бағамын автоматты түрде дайындайтын мазмұн роботтарын қолданады.'
    }
  },
  {
    id: 14,
    slug: 'design',
    title: 'Дизайн және шығармашылық',
    shortDesc: 'Сипаттама бойынша безендіру, логотиптер салу, кескіндер жасау.',
    icon: Palette,
    color: 'from-fuchsia-500 to-pink-650',
    details: {
      advantages: [
        'Дизайнердің креативті идеяларын сызба ретінде 5 секундта сынау.',
        'Тауарлардың жарнамалық фонын лезде ауыстырып безендіру.',
        'Ескі немесе сапасыз суреттерді айқындау (Upscaling).'
      ],
      examples: [
        'Midjourney, DALL-E, Stable Diffusion кескін жасау құралдары.',
        'Adobe Firefly арқылы суреттердің бөлшектерін жылдам өшіру мен толықтыру.',
        'Әдемі интерфейс прототиптерін автоматты дайындау.'
      ],
      realWorldUse: 'Маркетологтар мен графикалық дизайнерлер әлеуметтік желі постерлерінің алғашқы нобайларын AI арқылы тез дайындап алады.'
    }
  },
  {
    id: 15,
    slug: 'programming',
    title: 'Бағдарламалау',
    shortDesc: 'Код ұсыну, қателерді іздеу мен автоматты түзету, архитектуралау.',
    icon: Code2,
    color: 'from-indigo-600 to-blue-800',
    details: {
      advantages: [
        'Стандартты функциялар мен шаблонды блоктарды жылдам жазу.',
        'Код ішіндегі логикалық қателер мен қауіпсіздік саңылауларын табу.',
        'Жаңа бағдарламалау тіліне немесе фреймворкке қосымшаны жылдам көшіру.'
      ],
      examples: [
        'GitHub Copilot қосымшасы - кодты жаза отырып жалғастыру.',
        'Рефакторинг және код құрылымын автоматты оңтайландыратын IDE құралдары.',
        'Бүкіл техникалық құжаттама негізінде сұрақтарға жауап беретін боттар.'
      ],
      realWorldUse: 'Қазіргі кез келген бағдарламалық жасақтама жасаушы маман AI көмекшісін пайдаланып, күнделікті тиімділігін 2 есеге дейін арттырды.'
    }
  },
  {
    id: 16,
    slug: 'governing',
    title: 'Мемлекеттік басқару',
    shortDesc: 'Өтініштерді жіктеу, сұрақтарды өңдеу және ақылды бөлу.',
    icon: Briefcase,
    color: 'from-sky-600 to-slate-750',
    details: {
      advantages: [
        'Халықтан келетін мыңдаған ресми шағымдар мен өтініштерді салаларына автоматты сұрыптау.',
        'Бюрократиялық қағаз жұмыстарын барынша азайту.',
        'Бюджет шығындарын бақылайтын ақпараттық тақталар.'
      ],
      examples: [
        'Мемлекеттік чат-боттар арқылы анықтама беру.',
        'E-otinish платформасындағы өтінімдерді оңтайлы бөлу механикасы.',
        'Әлеуметтік көмек алушылардың тізімін автоматты бағалау.'
      ],
      realWorldUse: 'Мемлекеттік порталдарда азаматтардың мәселелерін тиісті басқармаларға жылдам бағыттау үшін AI жіктеуіші терең қолданылып келеді.'
    }
  }
];

const HUMAN_VS_AI_DATA = [
  { task: 'Мәтін кодын аудару немесе өңдеу', human: '15 минут', ai: '2 секунд', notes: 'AI секунд ішінде мыңдаған сөзді қатесіз аударып, қысқаша мазмұндай алады.' },
  { task: 'Рентген/МРТ суретінен аномалия іздеу', human: '25-40 минут', ai: '5 секунд', notes: 'Дәрігердің көзі байқамай қалуы мүмкін ұсақ пикселді ісіктерді AI сенімді табады.' },
  { task: 'Көлік курьер бағытын оңтайландыру', human: '30 минут (қолмен)', ai: '0.5 секунд', notes: 'AI миллиардтаған маршрут комбинацияларын лезде санап, ең қысқасын тауып береді.' },
  { task: 'Статистика деректерден график сызу', human: '10-20 минут', ai: '1 секунд', notes: 'Python немесе SQL көмегімен миллиондаған қатар мәліметтерден сәтті визуал жасайды.' },
  { task: 'Шағын логотип немесе постер нобайын салу', human: '2-4 сағат', ai: '5-10 секунд', notes: 'Графикалық бағдарламалардың көмегінсіз сипаттама арқылы бірнеше стиль нұсқасын ұсынады.' },
  { task: 'Бағдарламадан синтаксистік қате іздеу', human: '10-60 минут', ai: '0.8 секунд', notes: 'Код ішіндегі нүкте-үтірден бастап, логикалық логика тұйықталуын бірден көрсетеді.' },
  { task: 'Құжаттарды сканерлеп, деректер енгізу', human: '4-8 сағат (реттік)', ai: '3 минут (мыңдап)', notes: 'OCR технологиясы арқылы құжат нөмірлері мен атауларын кестеге лезде көшіреді.' }
];

export const AIApplicationsLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'catalog' | 'vs'>('catalog');
  const [selectedField, setSelectedField] = useState<ApplicationField | null>(null);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);

  // States for interactive simulations corresponding to domains:
  // 1. Education
  const [eduSubject, setEduSubject] = useState<string>('Математика');
  const [eduTopic, setEduTopic] = useState<string>('Квадрат теңдеулер');
  const [eduIsLoading, setEduIsLoading] = useState<boolean>(false);
  const [eduStep, setEduStep] = useState<number>(0);

  // 2. Healthcare
  const [healthSymptoms, setHealthSymptoms] = useState<{ [key: string]: boolean }>({
    fever: false,
    cough: false,
    headache: false,
    weakness: false,
  });
  const [healthAnalysisResult, setHealthAnalysisResult] = useState<string | null>(null);
  const [healthIsLoading, setHealthIsLoading] = useState<boolean>(false);

  // 3. Transport
  const [routeStart, setRouteStart] = useState<string>('Алматы');
  const [routeEnd, setRouteEnd] = useState<string>('Астана');
  const [routeResult, setRouteResult] = useState<{ path: string[]; dist: string; duration: string } | null>(null);
  const [routeIsLoading, setRouteIsLoading] = useState<boolean>(false);

  // 4. Finance
  const [finAge, setFinAge] = useState<number>(25);
  const [finIncome, setFinIncome] = useState<number>(350000); // Tenge
  const [finExp, setFinExp] = useState<number>(2); // Years
  const [finResult, setFinResult] = useState<{ risk: 'Төмен тәуекел' | 'Орташа тәуекел' | 'Жоғары тәуекел'; score: number; color: string; desc: string } | null>(null);
  const [finIsLoading, setFinIsLoading] = useState<boolean>(false);

  // 5. Agriculture
  const [agCrop, setAgCrop] = useState<string>('Бидай');
  const [agWeather, setAgWeather] = useState<string>('Жаңбырлы');
  const [agResult, setAgResult] = useState<{ yield: string; metric: string; notes: string } | null>(null);
  const [agIsLoading, setAgIsLoading] = useState<boolean>(false);

  // 6. Industry
  const [indSensorStatus, setIndSensorStatus] = useState<string>('Қалыпты');
  const [indFailureDetected, setIndFailureDetected] = useState<boolean>(false);
  const [indIsLoading, setIndIsLoading] = useState<boolean>(false);

  // 7. Commerce/Marketing
  const [comProduct, setComProduct] = useState<string>('Телефон');
  const [comResult, setComResult] = useState<{ suggested: string[]; pitch: string } | null>(null);
  const [comIsLoading, setComIsLoading] = useState<boolean>(false);

  // 8. Security
  const [secDetectionType, setSecDetectionType] = useState<'face' | 'suspicious'>('face');
  const [secResult, setSecResult] = useState<{ title: string; confidence: string; status: string; desc: string } | null>(null);
  const [secIsLoading, setSecIsLoading] = useState<boolean>(false);

  // 9. Ecology
  const [ecoAqi, setEcoAqi] = useState<number>(45);
  const [ecoWater, setEcoWater] = useState<number>(85); // %
  const [ecoTemp, setEcoTemp] = useState<number>(22); // C
  const [ecoResult, setEcoResult] = useState<{ status: string; color: string; desc: string } | null>(null);
  const [ecoIsLoading, setEcoIsLoading] = useState<boolean>(false);

  // 10. Robotics
  const [robotTask, setRobotTask] = useState<string>('Затты алу');
  const [robotSteps, setRobotSteps] = useState<string[]>([]);
  const [robotIsLoading, setRobotIsLoading] = useState<boolean>(false);

  // 11. Space
  const [spaceSatelliteInput, setSpaceSatelliteInput] = useState<string>('Сурет #104 (Шөл)');
  const [spaceResult, setSpaceResult] = useState<{ relief: string; confidence: string; desc: string } | null>(null);
  const [spaceIsLoading, setSpaceIsLoading] = useState<boolean>(false);

  // 12. Smart Cities
  const [smartTrafficDensity, setSmartTrafficDensity] = useState<number>(80); // %
  const [smartResult, setSmartResult] = useState<{ reduction: string; lightTiming: string; desc: string } | null>(null);
  const [smartIsLoading, setSmartIsLoading] = useState<boolean>(false);

  // 13. Media
  const [mediaKeywords, setMediaKeywords] = useState<string>('Астана ақылды қала, Көкшетау жаңбыр');
  const [mediaArticle, setMediaArticle] = useState<string | null>(null);
  const [mediaIsLoading, setMediaIsLoading] = useState<boolean>(false);

  // 14. Design
  const [designDescription, setDesignDescription] = useState<string>('Ай фонындағы ұшатын киіз үй');
  const [designSteps, setDesignSteps] = useState<{ step: string; output: string }[] | null>(null);
  const [designIsLoading, setDesignIsLoading] = useState<boolean>(false);

  // 15. Programming
  const [progTask, setProgTask] = useState<string>('Екі санның үлкенін анықтау');
  const [progResult, setProgResult] = useState<{ originalCode: string; bugFound: string; correctCode: string } | null>(null);
  const [progIsLoading, setProgIsLoading] = useState<boolean>(false);

  // 16. Governing
  const [govPetition, setGovPetition] = useState<string>('Аудандық аурухананың жолын жөндеу және жарық орнату');
  const [govResult, setGovResult] = useState<{ category: string; priority: string; autoRoute: string; status: string } | null>(null);
  const [govIsLoading, setGovIsLoading] = useState<boolean>(false);

  // Interactive flow implementations for each category
  const runEduSimulation = () => {
    setEduIsLoading(true);
    setEduStep(1);
    const intervals = [1000, 2200, 3400, 4600];
    
    intervals.forEach((time, index) => {
      setTimeout(() => {
        setEduStep(index + 2);
        if (index === intervals.length - 1) {
          setEduIsLoading(false);
        }
      }, time);
    });
  };

  const runHealthSimulation = () => {
    setHealthIsLoading(true);
    setHealthAnalysisResult(null);

    setTimeout(() => {
      const active = Object.keys(healthSymptoms).filter(k => healthSymptoms[k]);
      if (active.length === 0) {
        setHealthAnalysisResult('Ешқандай айқын симптом белгіленген жоқ. Денсаулық қалыпты көрінеді.');
      } else if (active.includes('fever') && active.includes('cough')) {
        setHealthAnalysisResult('Жедел респираторлық вирустық инфекция (ЖРВИ) немесе салқын тию белгілері. Ықтималдық: 89%. Тұмау мен иммундық реакция болуы мүмкін.');
      } else if (active.includes('headache') && active.includes('weakness')) {
        setHealthAnalysisResult('Созылмалы шаршау немесе ағзадағы ылғал жетіспеушілігі, қан қысымы аномалиясы. Ықтималдық: 76%. Демалыс және су теңгерімін сақтау ұсынылады.');
      } else if (active.includes('fever')) {
        setHealthAnalysisResult('Дене температурасының реакциялық көтерілуі. Белсенді қабыну процесі. Ықтималдық: 80%.');
      } else {
        setHealthAnalysisResult('Жеңіл физиологиялық әлсіздік немесе метеосезімталдық белгілері. Ықтималдық: 65%.');
      }
      setHealthIsLoading(false);
    }, 1200);
  };

  const runRouteSimulation = () => {
    setRouteIsLoading(true);
    setRouteResult(null);

    setTimeout(() => {
      if (routeStart === routeEnd) {
        setRouteResult({
          path: [routeStart],
          dist: '0 км',
          duration: '0 минут',
        });
      } else {
        // Mocking shortest paths
        let dist = '1200 км';
        let dur = '14 сағат';
        let steps = [routeStart, 'Қарағанды айналма жолы', routeEnd];

        if ((routeStart === 'Алматы' && routeEnd === 'Шымкент') || (routeStart === 'Шымкент' && routeEnd === 'Алматы')) {
          dist = '680 км';
          dur = '8 сағат 30 мин';
          steps = [routeStart, 'Тараз қаласы', routeEnd];
        } else if ((routeStart === 'Астана' && routeEnd === 'Ақтөбе') || (routeStart === 'Ақтөбе' && routeEnd === 'Астана')) {
          dist = '1400 км';
          dur = '16 сағат';
          steps = [routeStart, 'Қостанай-Әулиекөл', routeEnd];
        } else if ((routeStart === 'Шымкент' && routeEnd === 'Ақтөбе') || (routeStart === 'Ақтөбе' && routeEnd === 'Шымкент')) {
          dist = '1500 км';
          dur = '17 сағат';
          steps = [routeStart, 'Қызылорда', 'Байқоңыр', routeEnd];
        }

        setRouteResult({
          path: steps,
          dist,
          duration: dur,
        });
      }
      setRouteIsLoading(false);
    }, 1000);
  };

  const runFinanceSimulation = () => {
    setFinIsLoading(true);
    setFinResult(null);

    setTimeout(() => {
      let score = 50;
      // Simple risk scoring simulation
      if (finAge < 21) score -= 15;
      else if (finAge > 25 && finAge < 55) score += 20;

      if (finIncome < 150000) score -= 25;
      else if (finIncome > 400000) score += 25;

      if (finExp < 1) score -= 15;
      else if (finExp > 5) score += 20;

      let risk: 'Төмен тәуекел' | 'Орташа тәуекел' | 'Жоғары тәуекел' = 'Орташа тәуекел';
      let color = 'text-amber-600 bg-amber-50 border-amber-200';
      let desc = 'Несие мақұлдау ықтималдығы орташа. Қосымша растайтын құжаттар қажет болуы мүмкін.';

      if (score > 65) {
        risk = 'Төмен тәуекел';
        color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
        desc = 'Барынша сенімді клиент. Кепілсіз несиелерді ең төменгі мөлшерлемемен алу мүмкіндігі өте жоғары.';
      } else if (score < 30) {
        risk = 'Жоғары тәуекел';
        color = 'text-rose-600 bg-rose-50 border-rose-200';
        desc = 'Төлем қабілеті жеткіліксіз немесе жүктеме жоғары. Банк несие беруден бас тартуы ықтимал.';
      }

      setFinResult({ risk, score: Math.max(10, Math.min(100, score + 30)), color, desc });
      setFinIsLoading(false);
    }, 1100);
  };

  const runAgSimulation = () => {
    setAgIsLoading(true);
    setAgResult(null);

    setTimeout(() => {
      let yieldVal = 'Қалыпты өнім';
      let metric = '70%';
      let notes = '';

      if (agCrop === 'Бидай') {
        if (agWeather === 'Жаңбырлы') {
          yieldVal = 'Өте жоғары өнім';
          metric = '94%';
          notes = 'Ылғалды топырақ бидайдың сабақтану деңгейін едәуір жақсартып, өнімділікті арттырды.';
        } else if (agWeather === 'Ыстық') {
          yieldVal = 'Орташа өнімділік';
          metric = '75%';
          notes = 'Жақсы күн сәулесі сапаны сақтайды, бірақ дер кезінде суаруды талап етеді.';
        } else {
          yieldVal = 'Төмен өнімділік';
          metric = '35%';
          notes = 'Құрғақшылық дәнді дақылдың кеуіп қалу қаупін 3 есеге өсірді.';
        }
      } else if (agCrop === 'Картоп') {
        if (agWeather === 'Жаңбырлы') {
          yieldVal = 'Орташадан жоғары өнім';
          metric = '83%';
          notes = 'Артық ылғал шіру қаупін тудырғанымен, топырақ құнарлығы картоп салмағын арттырады.';
        } else if (agWeather === 'Ыстық') {
          yieldVal = 'Орташа төмен өнім';
          metric = '55%';
          notes = 'Ыстық температура өсімдік тамырының дамуын баяулатады.';
        } else {
          yieldVal = 'Өте төмен өнім';
          metric = '20%';
          notes = 'Құрғақшылық картоп түйнектерінің өсуін толықтай тоқтатуы мүмкін.';
        }
      } else { // Жүгері
        if (agWeather === 'Ыстық') {
          yieldVal = 'Жоғары өнім';
          metric = '90%';
          notes = 'Жүгері ыстыққа төзімді дақыл ретінде сәтті өседі.';
        } else if (agWeather === 'Жаңбырлы') {
          yieldVal = 'Орташа өнім';
          metric = '72%';
          notes = 'Тұрақты ылғал қолайлы, бірақ салқындық өсу циклін созады.';
        } else {
          yieldVal = 'Төмен өнім';
          metric = '30%';
          notes = 'Судың жоқтығы жүгерінің солуына және дән салмай қалуына әкеледі.';
        }
      }

      setAgResult({ yield: yieldVal, metric, notes });
      setAgIsLoading(false);
    }, 1100);
  };

  const runIndSimulation = () => {
    setIndIsLoading(true);
    setTimeout(() => {
      if (indSensorStatus === 'Жақсы') {
        setIndFailureDetected(false);
      } else {
        setIndFailureDetected(true);
      }
      setIndIsLoading(false);
    }, 900);
  };

  const runCommerceSimulation = () => {
    setComIsLoading(true);
    setComResult(null);

    setTimeout(() => {
      let suggested: string[] = [];
      let pitch = '';

      if (comProduct === 'Телефон') {
        suggested = ['🛡️ Сауыт пен Смарт-Шыны', '🎧 Сымсыз Құлаққап', '🔋 Көшпелі PowerBank'];
        pitch = 'Телефон сатып алған клиенттердің 82%-ы осы қосымша аксессуарларды бірге себетке қосады.';
      } else if (comProduct === 'Ноутбук') {
        suggested = ['🖱️ Оптикалық Сымсыз Тышқан', '💼 Ыңғайлы Портфель-Рюкзак', '💻 Суытушы Тұғыр'];
        pitch = 'Ноутбукпен бірге жұмыс уақытын ұзартуға және табалдырықты тасымалдауға бейімделген танымал жиынтық.';
      } else { // Құлаққап
        suggested = ['🎒 Силиконды Сәнді Қаптама', '🔌 Жылдам зарядтау кабелі', '🏷️ Өндіруші Кепілдік полисі'];
        pitch = 'Клиенттер құрылғыны соққыдан қорғау және ұзақ пайдалану үшін осы заттарға жиі тапсырыс береді.';
      }

      setComResult({ suggested, pitch });
      setComIsLoading(false);
    }, 1000);
  };

  const runSecSimulation = () => {
    setSecIsLoading(true);
    setSecResult(null);

    setTimeout(() => {
      if (secDetectionType === 'face') {
        setSecResult({
          title: 'Тұлға анықталды: Әлихан Н.',
          confidence: '99.2%',
          status: 'Сертификатталған рұқсат',
          desc: 'Қалалық биометриялық қауіпсіздік базасымен сәйкестігі расталды. Кіруге рұқсат берілді.'
        });
      } else {
        setSecResult({
          title: 'Күдікті белсенділік: Беймәлім қозғалыс',
          confidence: '88.5%',
          status: 'Ескерту жіберілді',
          desc: 'Сыртқы бейнекамера түн ортасында рұқсат етілмеген шекарадан секіріп өткен нысанды белгіледі.'
        });
      }
      setSecIsLoading(false);
    }, 1100);
  };

  const runEcoSimulation = () => {
    setEcoIsLoading(true);
    setEcoResult(null);

    setTimeout(() => {
      let status = 'Берекелі / Тамаша';
      let color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
      let desc = 'Ауа сапасы таза, су көрсеткіштері санитарлық нормаға толық сәйкес келеді. Экожүйе тұрақты дамуда.';

      if (ecoAqi > 100 || ecoWater < 50 || ecoTemp > 38) {
        status = 'Кризистік / Қауіпті';
        color = 'text-rose-600 bg-rose-50 border-rose-200';
        desc = 'Ауа ластануы шекті деңгейден асты немесе су ресурстары айтарлықтай төмендеді. Экологиялық қорғау шараларын енгізу қажет.';
      } else if (ecoAqi > 50 || ecoWater < 75) {
        status = 'Қанағаттанарлық';
        color = 'text-amber-600 bg-amber-50 border-amber-200';
        desc = 'Орташа норма сақталған. Қала сыртындағы түтін немесе қалдықтар деңгейінің бақылауын күшейту ұсынылады.';
      }

      setEcoResult({ status, color, desc });
      setEcoIsLoading(false);
    }, 1000);
  };

  const runRobotSimulation = () => {
    setRobotIsLoading(true);
    setRobotSteps([]);

    setTimeout(() => {
      if (robotTask === 'Затты алу') {
        setRobotSteps([
          '1. Камера арқылы нысанның 3D координатын есептеу.',
          '2. Тұрақты жақын бағытқа қол иінін аударып қозғалту.',
          '3. Белсенді қысқыш күшін өлшей отырып затты берік ұстау.',
          '4. Нысанды бастапқы қауіпсіз биіктікке орнату.'
        ]);
      } else if (robotTask === 'Жүкті тасу') {
        setRobotSteps([
          '1. Қоймадағы нысаналы орнату нүктесіне дейін оңтайлы жолды LiDAR арқылы табу.',
          '2. Кедергілерді (жаяу адамдарды, басқа сөрелерді) айналып өту.',
          '3. Белгіленген секторға дәл орналасып, жүкті түсіру.',
          '4. Тапсырма сәтті аяқталғанын жүйелік серверге хабарлау.'
        ]);
      } else { // Бөлмені тазалау
        setRobotSteps([
          '1. Бөлменің ультрадыбыстық картасын сызып, кір және лас аумақтарды анықтау.',
          '2. Тұйық бұрыштарды қалдырмай ирек-ирек сызықпен тазалауды бастау.',
          '3. Батарея қуаты төмендеген жағдайда қуаттау станциясына автоматты оралу.',
          '4. Ластану деңгейінің толық жойылуын тексеріп, жұмысты аяқтау.'
        ]);
      }
      setRobotIsLoading(false);
    }, 1200);
  };

  const runSpaceSimulation = () => {
    setSpaceIsLoading(true);
    setSpaceResult(null);

    setTimeout(() => {
      if (spaceSatelliteInput.includes('Шөл')) {
        setSpaceResult({
          relief: 'Desert (Құмды шөлейт рельеф)',
          confidence: '97.4%',
          desc: 'Спектралды талдау төмен ылғалдылық пен құм бархандарының бар екенін, өсімдік жамылғысының мүлдем жоқтығын айқындады.'
        });
      } else if (spaceSatelliteInput.includes('Орман')) {
        setSpaceResult({
          relief: 'Forest (Қалың жасыл не қылқан жапырақты орман)',
          confidence: '95.1%',
          desc: 'Жоғары хлорофилл индексі және ылғалдылық деңгейі белсенді ағаш массивтерін нақты көрсетеді.'
        });
      } else {
        setSpaceResult({
          relief: 'Water Basin (Аралдар немесе су ресурстары)',
          confidence: '98.8%',
          desc: 'Алгоритм толқын ұзындығының сіңірілу қабілетіне қарап, ашық терең су айдыны мен су жағалау сызығын ажыратып шықты.'
        });
      }
      setSpaceIsLoading(false);
    }, 1100);
  };

  const runSmartCitySimulation = () => {
    setSmartIsLoading(true);
    setSmartResult(null);

    setTimeout(() => {
      let reduction = '5% - 8%';
      let lightWith = 'Оңтайлы 50 сек / 35 сек';
      let desc = 'Жеңіл тығыздық жағдайында бағдаршамдар негізгі ағындарды үзіліссіз өткізеді.';

      if (smartTrafficDensity > 80) {
        reduction = '28% кептелісті азайту';
        lightWith = 'Жедел реттелетін жасыл толқын: 110 сек басты бағытқа';
        desc = 'Ақылды AI камералар тоғысында тұрған көлік ұзындығын бағалап, екінші дәрежелі жолдардың күту уақытын 25 секундқа уақытша ұзартты.';
      } else if (smartTrafficDensity > 40) {
        reduction = '18% кептелісті азайту';
        lightWith = 'Динамикалық: 75 сек / 40 сек';
        desc = 'Бағдаршамдар кезектілікті нақты уақыттағы қарқындылыққа сай реттеп отыр.';
      }

      setSmartResult({ reduction, lightTiming: lightWith, desc });
      setSmartIsLoading(false);
    }, 1000);
  };

  const runMediaSimulation = () => {
    setMediaIsLoading(true);
    setMediaArticle(null);

    setTimeout(() => {
      if (!mediaKeywords.trim()) {
        setMediaArticle('Мақала дайындау үшін ең құрығанда бірер кілт сөз жазыңыз.');
      } else {
        setMediaArticle(`Жасанды Интеллект Жаңалықтары:\n\nБүгінгі ресми баяндамада атап көрсетілгендей, "${mediaKeywords}" тақырыбы бойынша белсенді өзгерістер басталды. Тәуелсіз сарапшылардың пікірінше, бұл бағытта тиімді технологиялық шешімдерді жедел енгізу қала тұрғындары мен мамандар үшін жаңа мүмкіндіктер ашады. Мәселенің өзектілігі алдағы уақытта үкімет отырысында қаралады деп жоспарлануда.\n\n(AI Медиа-Роботы дайындаған қысқаша ақпарат)`);
      }
      setMediaIsLoading(false);
    }, 1200);
  };

  const runDesignSimulation = () => {
    setDesignIsLoading(true);
    setDesignSteps(null);

    setTimeout(() => {
      setDesignSteps([
        { step: '1. Клиенттің мәтін сипаттамасын талдау', output: `Аударма: "${designDescription}" сұлбасын визуалды маркерларға айырбастау.` },
        { step: '2. Шуылдан (Denoising) бейне құру', output: 'Гаусс кездейсоқ шуылынан бастап, 50 қадам бойы кескінді пикселдермен нақтылау.' },
        { step: '3. Контраст және Нысандарды біріктіру', output: 'Ай фонын, киіз үй пішіні мен оның түсін толық көркемдеу.' },
        { step: '4. Дайын Сызбаны 4K деңгейіне арттыру', output: 'Нәтиже ретінде бірегей жаңа туынды дайындалып, экранға ұсынылды.' }
      ]);
      setDesignIsLoading(false);
    }, 1300);
  };

  const runProgSimulation = () => {
    setProgIsLoading(true);
    setProgResult(null);

    setTimeout(() => {
      if (progTask.includes('үлкен') || progTask.includes('салыстыру')) {
        setProgResult({
          originalCode: 'function getMax(a, b) {\n  return a < b ? a : b; // ❌ ҚАТЕ логика\n}',
          bugFound: 'Логикалық ауытқу: Кіші болу ретін тексеріп, бірақ керісінше кіші санды қайтарып тұр.',
          correctCode: 'function getMax(a, b) {\n  return a > b ? a : b; // ✅ ТҮЗЕТІЛГЕН нұсқа\n}'
        });
      } else {
        setProgResult({
          originalCode: 'let items = [10, 20, 30];\nfor (let i = 0; i <= items.length; i++) {\n  console.log(items[i]); // ❌ ҚАТЕ: шектен шығу\n}',
          bugFound: 'Массив индексінің шектен тыс асып кетуі (Out of Bounds). i <= items.length қолданылған, бірақ соңғы индекс items.length-1 болуы тиіс.',
          correctCode: 'let items = [10, 20, 30];\nfor (let i = 0; i < items.length; i++) {\n  console.log(items[i]); // ✅ ТҮЗЕТІЛГЕН нұсқа\n}'
        });
      }
      setProgIsLoading(false);
    }, 1100);
  };

  const runGovSimulation = () => {
    setGovIsLoading(true);
    setGovResult(null);

    setTimeout(() => {
      let category = 'Тұрғын үй-коммуналдық шаруашылығы (ТҮКШ)';
      let priority = 'Жоғары басымдық';
      let autoRoute = 'Қалалық инфрақұрылым және жол басқармасы';

      if (govPetition.includes('аурухана') || govPetition.includes('дәрігер')) {
        category = 'Денсаулық сақтау';
        priority = 'Шұғыл басымдық';
        autoRoute = 'Облыстық денсаулық сақтау департаменті';
      } else if (govPetition.includes('сабақ') || govPetition.includes('мектеп')) {
        category = 'Білім беру саласы';
        priority = 'Орташа басымдық';
        autoRoute = 'Білім басқармасы және Сапа бақылау министрлігі';
      }

      setGovResult({
        category,
        priority,
        autoRoute,
        status: 'Автоматты жіктелді және жауапты тұлғаға жолданды'
      });
      setGovIsLoading(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner Navigation */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-850 to-blue-900 text-white rounded-3xl p-6 md:p-8 border border-blue-800 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="px-3 py-1 bg-white/10 text-white border border-white/20 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 w-max">
              <Sparkles size={12} className="text-blue-300 animate-pulse" />
              Жаңа модуль
            </span>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight">
              AI қолдану зертханасы
            </h2>
            <p className="text-blue-100 text-xs md:text-sm max-w-2xl font-medium">
              Жасанды интеллекттің мемлекеттік басқарудан бастап, ғарыш саласы мен ауыл шаруашылығына дейінгі 16 негізгі қолданылу бағытын зерттейтін интерактивті бағдарлама.
            </p>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => {
                setActiveTab('catalog');
                setSelectedField(null);
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                activeTab === 'catalog'
                  ? 'bg-white text-slate-900 shadow'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/10'
              }`}
            >
              Бағыттар каталогы (16 сала)
            </button>
            <button
              onClick={() => setActiveTab('vs')}
              className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                activeTab === 'vs'
                  ? 'bg-white text-slate-900 shadow'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/10'
              }`}
            >
              Адам vs AI
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 16 SECTORS CATALOG */}
      {/* ========================================================================= */}
      {activeTab === 'catalog' && !selectedField && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-white border border-slate-200 rounded-2xl p-4">
            <span className="text-xs font-black text-slate-500 uppercase tracking-wider flex items-center gap-2">
              <Layers size={15} className="text-blue-600" />
              Талдауға қолжетімді салалық зертхана карточкалары:
            </span>
            <span className="px-2.5 py-1 bg-blue-50 text-blue-700 font-bold rounded-lg text-xs">
              Балығы: 16 бағыт
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FIELDS_DATA.map((field) => {
              const IconComp = field.icon;
              return (
                <div
                  key={field.id}
                  className="bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${field.color} text-white flex items-center justify-center shadow-sm`}>
                      <IconComp size={22} strokeWidth={2.3} />
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-blue-600 transition-colors">
                        {field.title}
                      </h4>
                      <p className="text-slate-500 text-[11px] font-semibold leading-relaxed">
                        {field.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 flex gap-2">
                    <button
                      onClick={() => setSelectedField(field)}
                      className="flex-1 py-2 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all border border-blue-100 flex items-center justify-center gap-1"
                    >
                      Зерттеу
                      <ChevronRight size={12} strokeWidth={3} />
                    </button>
                    
                    <button
                      onClick={() => {
                        setSelectedField(field);
                        setIsHelpOpen(true);
                      }}
                      className="p-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800 rounded-xl transition-all"
                      title="AI қалай көмектеседі?"
                    >
                      <HelpCircle size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SINGLE EXPLORATION FIELD DETAIL PAGE OR SIMULATION STAGE */}
      {/* ========================================================================= */}
      {activeTab === 'catalog' && selectedField && (
        <div className="space-y-6">
          
          {/* Header and Go-back Navigation */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  setSelectedField(null);
                  setIsHelpOpen(false);
                }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all"
              >
                ◀ Артқа оралу
              </button>

              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${selectedField.color} text-white flex items-center justify-center shrink-0`}>
                  {React.createElement(selectedField.icon, { size: 20 })}
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">
                    {selectedField.title} саласының зертханасы
                  </h3>
                  <p className="text-slate-500 text-[11px] font-medium hidden sm:block">
                    Тәжірибелік симулятор мен салалық AI қызметтерін зерттеңіз
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setIsHelpOpen(!isHelpOpen)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider border transition-all flex items-center gap-1.5 ${
                  isHelpOpen 
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-blue-600 border-blue-200 hover:bg-blue-50'
                }`}
              >
                <HelpCircle size={13} fill={isHelpOpen ? 'white' : 'transparent'} />
                AI қалай көмектеседі?
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* LEFT COLUMN: INTERACTIVE SIMULATION CABINET */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 space-y-6">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block pb-2.5 border-b border-slate-150">
                ⚙️ Интерактивті симуляция шкафы
              </span>

              {/* EDUCATION SIMULATOR */}
              {selectedField.slug === 'education' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Пән түрі:</label>
                      <select 
                        value={eduSubject}
                        onChange={(e) => { setEduSubject(e.target.value); setEduStep(0); }}
                        className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-black text-slate-800 outline-none"
                      >
                        <option>Математика</option>
                        <option>Қазақ тілі</option>
                        <option>Информатика</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Сабақ тақырыбы:</label>
                      <input 
                        type="text" 
                        value={eduTopic}
                        onChange={(e) => { setEduTopic(e.target.value); setEduStep(0); }}
                        className="w-full border border-slate-200 rounded-xl p-2 text-xs font-semibold text-slate-800 outline-none"
                        placeholder="Тақырып атауы..."
                      />
                    </div>
                  </div>

                  <button
                    onClick={runEduSimulation}
                    disabled={eduIsLoading}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {eduIsLoading ? 'Цифрлық жоспар әзірленуде...' : 'AI көмек сұрау'}
                  </button>

                  {/* Flow Steps Rendering */}
                  {eduStep > 0 && (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-3 font-semibold text-[11px] text-slate-705">
                      <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">Бейімді оқыту құрылымы:</span>
                      
                      <div className="space-y-2">
                        {/* Step 1 */}
                        <div className={`p-2 rounded-xl border transition-all ${eduStep >= 1 ? 'bg-blue-50/80 border-blue-200 text-blue-900' : 'bg-white text-slate-400 opacity-50'}`}>
                          <span className="font-black text-[9px] uppercase tracking-wider filter group-hover:blur">1-Сұраныс:</span>
                          <p>Пән: {eduSubject} «{eduTopic}» бағытынан жеке деңгейлі жоспар сұралды.</p>
                        </div>

                        {/* Step 2 */}
                        <div className={`p-2 rounded-xl border transition-all ${eduStep >= 2 ? 'bg-indigo-50/80 border-indigo-200 text-indigo-900' : 'bg-white text-slate-400 opacity-50'}`}>
                          <span className="font-black text-[9px] uppercase tracking-wider">2-AI Өңдеу:</span>
                          <p>Әдістемелік алгоритмдер оқушы белсенділігіне қарай сәйкес салмақтарды анықтады.</p>
                        </div>

                        {/* Step 3 */}
                        <div className={`p-2 rounded-xl border transition-all ${eduStep >= 3 ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950' : 'bg-white text-slate-400 opacity-50'}`}>
                          <span className="font-black text-[9px] uppercase tracking-wider">3-Сабақ материалы:</span>
                          <p>{eduSubject === 'Математика' ? 'Теориялық есептер мысалдары және интерактивті формула анимациясы құрылды.' : 'Тілдік ережелер мен жаттығу блоктары жүктелді.'}</p>
                        </div>

                        {/* Step 4 */}
                        <div className={`p-2 rounded-xl border transition-all ${eduStep >= 4 ? 'bg-amber-50/80 border-amber-200 text-amber-950' : 'bg-white text-slate-400 opacity-50'}`}>
                          <span className="font-black text-[9px] uppercase tracking-wider">4-Тапсырма & Бағалау:</span>
                          <p>Күрделілік деңгейі «Орташа». Тарау соңында 3 тест сұрағы және баллдық дескриптор автоматты белгіленді.</p>
                        </div>
                      </div>

                      <p className="text-[10px] italic text-slate-400">
                        * Түсіндіру: AI мұғалімге сабақ жоспарын жасауға, тапсырма құруға және оқушы деңгейіне қарай бағалауға айтарлықтай көмектеседі.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* HEALTHCARE SIMULATOR */}
              {selectedField.slug === 'healthcare' && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">Симптомдарды белгілеңіз:</span>
                    <div className="grid grid-cols-2 gap-3.5">
                      <label className="flex items-center gap-2.5 p-3 border border-slate-250 rounded-xl bg-slate-50/50 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={healthSymptoms.fever} 
                          onChange={(e) => setHealthSymptoms(prev => ({ ...prev, fever: e.target.checked }))}
                          className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 accent-emerald-600"
                        />
                        <span className="text-xs font-black text-slate-800">Қызу (Дене қызуы)</span>
                      </label>

                      <label className="flex items-center gap-2.5 p-3 border border-slate-250 rounded-xl bg-slate-50/50 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={healthSymptoms.cough} 
                          onChange={(e) => setHealthSymptoms(prev => ({ ...prev, cough: e.target.checked }))}
                          className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 accent-emerald-600"
                        />
                        <span className="text-xs font-black text-slate-800">Жөтел</span>
                      </label>

                      <label className="flex items-center gap-2.5 p-3 border border-slate-250 rounded-xl bg-slate-50/50 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={healthSymptoms.headache} 
                          onChange={(e) => setHealthSymptoms(prev => ({ ...prev, headache: e.target.checked }))}
                          className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 accent-emerald-600"
                        />
                        <span className="text-xs font-black text-slate-800">Бас ауруы</span>
                      </label>

                      <label className="flex items-center gap-2.5 p-3 border border-slate-250 rounded-xl bg-slate-50/50 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={healthSymptoms.weakness} 
                          onChange={(e) => setHealthSymptoms(prev => ({ ...prev, weakness: e.target.checked }))}
                          className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 accent-emerald-600"
                        />
                        <span className="text-xs font-black text-slate-800">Әлсіздік</span>
                      </label>
                    </div>
                  </div>

                  <button
                    onClick={runHealthSimulation}
                    disabled={healthIsLoading}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {healthIsLoading ? 'Деректер сарапталуда...' : 'Талдау (AI анализ)'}
                  </button>

                  {healthAnalysisResult && (
                    <div className="p-4 bg-emerald-50/40 border border-emerald-150 rounded-2xl space-y-3">
                      <div className="flex items-center gap-2 text-emerald-800">
                        <CheckCircle size={15} />
                        <span className="text-xs font-black uppercase">Ықтимал қорытынды:</span>
                      </div>
                      <p className="text-xs font-semibold text-slate-700 leading-normal">{healthAnalysisResult}</p>
                      
                      <div className="p-2.5 bg-rose-50 border border-rose-100 rounded-xl text-[10px] text-rose-700 font-bold flex gap-1.5 items-start">
                        <ShieldAlert size={14} className="shrink-0 mt-0.5" />
                        <p>
                          * Ескерту: Бұл медициналық ресми диагноз емес. Тек AI жұмысын түсіндіруге және алгоритмдердің жұмысын көрсетуге арналған симуляция.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TRANSPORT SIMULATOR */}
              {selectedField.slug === 'logistics' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Бастапқы қала:</label>
                      <select 
                        value={routeStart}
                        onChange={(e) => { setRouteStart(e.target.value); setRouteResult(null); }}
                        className="w-full border border-slate-200 rounded-xl p-2 text-xs font-bold text-slate-800 outline-none"
                      >
                        <option>Алматы</option>
                        <option>Астана</option>
                        <option>Шымкент</option>
                        <option>Ақтөбе</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Бағытталған қала:</label>
                      <select 
                        value={routeEnd}
                        onChange={(e) => { setRouteEnd(e.target.value); setRouteResult(null); }}
                        className="w-full border border-slate-200 rounded-xl p-2 text-xs font-bold text-slate-800 outline-none"
                      >
                        <option>Астана</option>
                        <option>Алматы</option>
                        <option>Шымкент</option>
                        <option>Ақтөбе</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={runRouteSimulation}
                    disabled={routeIsLoading}
                    className="w-full py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {routeIsLoading ? 'Оңтайлы бағыттар салыстырылуда...' : 'Маршрутты есептеу'}
                  </button>

                  {routeResult && (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-3 text-xs font-semibold">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">AI оңтайлы бағыт шешімі:</span>
                        <span className="text-cyan-700 bg-cyan-50 border border-cyan-100 rounded-lg px-2 py-0.5 font-bold text-[10px]">
                          Ең қысқа жол табылды
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="flex gap-2 items-center text-slate-705">
                          <span className="text-[10px] font-black uppercase text-slate-400">Ұзақтығы:</span>
                          <span className="text-slate-900 font-extrabold">{routeResult.duration}</span>
                          <span className="text-slate-300">|</span>
                          <span className="text-[10px] font-black uppercase text-slate-400">Қашықтық:</span>
                          <span className="text-slate-900 font-extrabold">{routeResult.dist}</span>
                        </div>

                        <div className="flex items-center gap-1.5 pt-1">
                          {routeResult.path.map((step, idx) => (
                            <React.Fragment key={idx}>
                              <span className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-extrabold text-slate-800">
                                {step}
                              </span>
                              {idx < routeResult.path.length - 1 && (
                                <ChevronRight size={13} strokeWidth={3} className="text-slate-400" />
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* FINANCE SIMULATOR */}
              {selectedField.slug === 'finance' && (
                <div className="space-y-4">
                  <div className="space-y-3.5">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-850">
                        <span>Үміткердің жасы:</span>
                        <span className="font-black text-blue-600">{finAge} жаста</span>
                      </div>
                      <input 
                        type="range" 
                        min={18} 
                        max={75}
                        value={finAge}
                        onChange={(e) => { setFinAge(Number(e.target.value)); setFinResult(null); }}
                        className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-850">
                        <span>Айлық тұрақты табыс (Теңге):</span>
                        <span className="font-black text-blue-600">{finIncome.toLocaleString()} ₸</span>
                      </div>
                      <input 
                        type="range" 
                        min={80000} 
                        max={1000000}
                        step={10000}
                        value={finIncome}
                        onChange={(e) => { setFinIncome(Number(e.target.value)); setFinResult(null); }}
                        className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-850">
                        <span>Жұмыс тәжірибесі (Өтілі):</span>
                        <span className="font-black text-blue-600">{finExp} жыл</span>
                      </div>
                      <input 
                        type="range" 
                        min={0} 
                        max={20}
                        value={finExp}
                        onChange={(e) => { setFinExp(Number(e.target.value)); setFinResult(null); }}
                        className="w-full accent-blue-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>

                  <button
                    onClick={runFinanceSimulation}
                    disabled={finIsLoading}
                    className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {finIsLoading ? 'Тәуекел скорингы есептелуде...' : 'Тәуекелді Бағалау'}
                  </button>

                  {finResult && (
                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-3.5 text-xs font-semibold">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Несие скоринг нәтижесі:</span>
                        <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase border ${finResult.color}`}>
                          {finResult.risk}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-bold text-slate-500">
                          <span>Бағалау ұпайы (Credit Score):</span>
                          <span>{finResult.score} / 100</span>
                        </div>
                        <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-blue-600 h-full rounded-full transition-all duration-300" 
                            style={{ width: `${finResult.score}%` }}
                          />
                        </div>
                      </div>

                      <p className="text-[11px] leading-relaxed text-slate-600 border-t border-slate-200/50 pt-2 font-medium">
                        {finResult.desc}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* AGRICULTURE SIMULATOR */}
              {selectedField.slug === 'agriculture' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Экпелі дақыл:</label>
                      <select 
                        value={agCrop}
                        onChange={(e) => { setAgCrop(e.target.value); setAgResult(null); }}
                        className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-black text-slate-800 outline-none"
                      >
                        <option>Бидай</option>
                        <option>Картоп</option>
                        <option>Жүгері</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Болжамды ауа райы:</label>
                      <select 
                        value={agWeather}
                        onChange={(e) => { setAgWeather(e.target.value); setAgResult(null); }}
                        className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-black text-slate-800 outline-none"
                      >
                        <option>Жаңбырлы</option>
                        <option>Ыстық</option>
                        <option>Құрғақшылық</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={runAgSimulation}
                    disabled={agIsLoading}
                    className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {agIsLoading ? 'Агро-алгоритмдер өнімділік есептеуде...' : 'Өнімін болжау'}
                  </button>

                  {agResult && (
                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-3 text-xs font-semibold">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Болжамды даму пайызы:</span>
                        <span className="text-green-700 bg-green-50 border border-green-100 rounded-lg px-2.5 py-0.5 font-black">
                          {agResult.yield} ({agResult.metric})
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-600 leading-normal border-t border-slate-200/50 pt-2 font-medium">
                        {agResult.notes}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* INDUSTRY SIMULATOR */}
              {selectedField.slug === 'industry' && (
                <div className="space-y-4">
                  <div className="p-4 bg-slate-55 shadow-inner border border-slate-200 rounded-2xl space-y-3 text-xs font-bold">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Өндірістік конвейер аймағы (Датчиктер):</span>
                    
                    <div className="flex justify-around items-center pt-2">
                      <div className="flex flex-col items-center">
                        <span className="text-[9px] text-slate-400 uppercase font-black mb-1">Температура</span>
                        <div className={`w-8 h-8 rounded-full border-2 transition-all ${indSensorStatus === 'Жақсы' ? 'bg-green-500 border-green-200' : 'bg-red-500 border-red-200 animate-pulse'}`} />
                      </div>

                      <div className="flex flex-col items-center">
                        <span className="text-[9px] text-slate-400 uppercase font-black mb-1">Қысым</span>
                        <div className={`w-8 h-8 rounded-full border-2 transition-all ${indSensorStatus === 'Жақсы' ? 'bg-green-500 border-green-200' : 'bg-red-500 border-red-200 animate-pulse'}`} />
                      </div>

                      <div className="flex flex-col items-center">
                        <span className="text-[9px] text-slate-400 uppercase font-black mb-1">Діріл (Вибрация)</span>
                        <div className="w-8 h-8 rounded-full bg-green-500 border-2 border-green-200" />
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2 justify-center">
                      <button 
                        onClick={() => { setIndSensorStatus('Жақсы'); setIndFailureDetected(false); }}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase border transition-all ${indSensorStatus === 'Жақсы' ? 'bg-green-600 text-white' : 'bg-white'}`}
                      >
                        Норма сақтау
                      </button>
                      <button 
                        onClick={() => { setIndSensorStatus('Ақаулы'); setIndFailureDetected(false); }}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase border transition-all ${indSensorStatus === 'Ақаулы' ? 'bg-red-650 text-white' : 'bg-white'}`}
                      >
                        Қысымның асуы
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={runIndSimulation}
                    disabled={indIsLoading}
                    className="w-full py-3 bg-slate-700 hover:bg-slate-805 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {indIsLoading ? 'Датчиктер талданып жатыр...' : 'Ақауды анықтау'}
                  </button>

                  {!indIsLoading && indSensorStatus !== 'Жақсы' && indFailureDetected && (
                    <div className="p-4 bg-red-50 border border-red-200 text-red-900 rounded-2xl font-semibold text-xs space-y-2">
                      <span className="font-black text-rose-700 uppercase text-[10px] tracking-wider block">⚠️ Апаттық сигнал береді:</span>
                      <p>Датчиктер - AI талдау орталығы жабдықтың шектен тыс қызғанын, қысым аномалиясын тапты. Ақаулы бөлшекті ауыстыру ұсынылады.</p>
                    </div>
                  )}

                  {!indIsLoading && indSensorStatus === 'Жақсы' && indFailureDetected === false && (
                    <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-2xl font-semibold text-xs">
                      <span>✓ Желі тұрақты. Барлық датчиктер қалыпты нормада жұмыс істеп жатыр.</span>
                    </div>
                  )}
                </div>
              )}

              {/* COMMERCE AND MARKETING */}
              {selectedField.slug === 'marketing' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Сатылған басты құрылғы:</label>
                    <select 
                      value={comProduct}
                      onChange={(e) => { setComProduct(e.target.value); setComResult(null); }}
                      className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-black text-slate-800 outline-none"
                    >
                      <option>Телефон</option>
                      <option>Ноутбук</option>
                      <option>Құлаққап</option>
                    </select>
                  </div>

                  <button
                    onClick={runCommerceSimulation}
                    disabled={comIsLoading}
                    className="w-full py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {comIsLoading ? 'Ұсыныс жүйесі есептеуде...' : 'Клиентке ұсыныс дайындау'}
                  </button>

                  {comResult && (
                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-3 text-xs font-semibold">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Recommendation жүйесі:</span>
                        <span className="text-pink-600 bg-pink-50 border border-pink-100 rounded-lg px-2 py-0.5 font-bold text-[10px]">
                          Ұсыныстар тізімі
                        </span>
                      </div>

                      <div className="space-y-2">
                        {comResult.suggested.map((item, idx) => (
                          <div key={idx} className="flex gap-2 items-center bg-white border border-slate-100 p-2 rounded-xl">
                            <span className="w-5 h-5 bg-pink-100 text-pink-700 font-bold rounded-full flex items-center justify-center text-[10px]">
                              {idx+1}
                            </span>
                            <span className="text-slate-800 font-extrabold">{item}</span>
                          </div>
                        ))}
                      </div>

                      <p className="text-[10px] italic text-slate-500 mt-2">
                        {comResult.pitch}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* SECURITY SIMULATOR */}
              {selectedField.slug === 'security' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => { setSecDetectionType('face'); setSecResult(null); }}
                      className={`py-2 px-3 border rounded-xl text-[10px] font-black uppercase transition-all ${secDetectionType === 'face' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white'}`}
                    >
                      Бет тану
                    </button>
                    <button
                      onClick={() => { setSecDetectionType('suspicious'); setSecResult(null); }}
                      className={`py-2 px-3 border rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${secDetectionType === 'suspicious' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white'}`}
                    >
                      Күдікті әрекет
                    </button>
                  </div>

                  <button
                    onClick={runSecSimulation}
                    disabled={secIsLoading}
                    className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {secIsLoading ? 'Бейнебақылау өңделуде...' : 'Бет/Күдікті Әрекет Есептеу'}
                  </button>

                  {secResult && (
                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-3.5 text-xs font-semibold">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Бейнекамера аналитикасы:</span>
                        <span className="px-2 py-0.5 bg-rose-100 text-rose-800 rounded-lg text-[10px] font-black">
                          Дәлдігі: {secResult.confidence}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <p className="font-extrabold text-slate-900">{secResult.title}</p>
                        <p className="text-slate-500 text-[11px] leading-relaxed font-semibold">{secResult.desc}</p>
                      </div>

                      <div className="p-2 bg-emerald-50 text-emerald-800 rounded-xl font-bold flex gap-1.5 items-center">
                        <Check size={14} className="text-emerald-600 shrink-0" />
                        <span>Күй: {secResult.status}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ECOLOGY SIMULATOR */}
              {selectedField.slug === 'ecology' && (
                <div className="space-y-4">
                  <div className="space-y-3.5">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-850">
                        <span>Ауа сапасының индексі (AQI):</span>
                        <span className="font-black text-indigo-600">{ecoAqi} AQI</span>
                      </div>
                      <input 
                        type="range" 
                        min={10} 
                        max={300}
                        value={ecoAqi}
                        onChange={(e) => { setEcoAqi(Number(e.target.value)); setEcoResult(null); }}
                        className="w-full accent-indigo-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-850">
                        <span>Су ресурсының тазалық деңгейі:</span>
                        <span className="font-black text-indigo-600">{ecoWater}%</span>
                      </div>
                      <input 
                        type="range" 
                        min={10} 
                        max={100}
                        value={ecoWater}
                        onChange={(e) => { setEcoWater(Number(e.target.value)); setEcoResult(null); }}
                        className="w-full accent-indigo-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-slate-850">
                        <span>Орташа температура (°C):</span>
                        <span className="font-black text-indigo-600">{ecoTemp} °C</span>
                      </div>
                      <input 
                        type="range" 
                        min={0} 
                        max={45}
                        value={ecoTemp}
                        onChange={(e) => { setEcoTemp(Number(e.target.value)); setEcoResult(null); }}
                        className="w-full accent-indigo-600 h-1 bg-slate-200 rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>

                  <button
                    onClick={runEcoSimulation}
                    disabled={ecoIsLoading}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {ecoIsLoading ? 'Қоршаған орта жағдайы бағалануда...' : 'Экологиялық мониторинг'}
                  </button>

                  {ecoResult && (
                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-2 text-xs font-semibold">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Атмосфералық бағалау:</span>
                        <span className={`px-2 py-0.5 rounded-lg border text-[10px] font-black ${ecoResult.color}`}>
                          {ecoResult.status}
                        </span>
                      </div>

                      <p className="text-[11px] leading-relaxed text-slate-600 font-semibold">{ecoResult.desc}</p>
                    </div>
                  )}
                </div>
              )}

              {/* ROBOTICS SIMULATOR */}
              {selectedField.slug === 'robotics' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Робот тапсырмасы:</label>
                    <select 
                      value={robotTask}
                      onChange={(e) => { setRobotTask(e.target.value); setRobotSteps([]); }}
                      className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-black text-slate-800 outline-none"
                    >
                      <option>Затты алу</option>
                      <option>Жүкті тасу</option>
                      <option>Бөлмені тазалау</option>
                    </select>
                  </div>

                  <button
                    onClick={runRobotSimulation}
                    disabled={robotIsLoading}
                    className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {robotIsLoading ? 'Робот траекториясы жоспарлануда...' : 'Роботка мақсат беру'}
                  </button>

                  {robotSteps.length > 0 && (
                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-3 text-xs font-semibold">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">AI шешім баспалдақтары:</span>
                      
                      <div className="space-y-2">
                        {robotSteps.map((step, idx) => (
                          <div key={idx} className="p-2.5 bg-white border border-slate-100 rounded-xl text-slate-800">
                            {step}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* SPACE FIELD SIMULATOR */}
              {selectedField.slug === 'space' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Спутниктік сканерленген сурет:</label>
                    <select 
                      value={spaceSatelliteInput}
                      onChange={(e) => { setSpaceSatelliteInput(e.target.value); setSpaceResult(null); }}
                      className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-black text-slate-800 outline-none"
                    >
                      <option>Сурет #104 (Шөл)</option>
                      <option>Сурет #702 (Орман массивтері)</option>
                      <option>Сурет #992 (Теңіз аралдары)</option>
                    </select>
                  </div>

                  <button
                    onClick={runSpaceSimulation}
                    disabled={spaceIsLoading}
                    className="w-full py-3 bg-indigo-700 hover:bg-indigo-805 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {spaceIsLoading ? 'Жер бедері алгоритмдермен өңделуде...' : 'Спутник дерегін шешу (AI)'}
                  </button>

                  {spaceResult && (
                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-3 text-xs font-semibold">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Анықталған рельеф типі:</span>
                        <span className="text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-lg px-2.5 py-0.5 font-bold">
                          {spaceResult.relief}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-600 leading-normal font-semibold">
                        {spaceResult.desc}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* SMART CITIES SIMULATOR */}
              {selectedField.slug === 'smartcity' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-slate-850">
                      <span>Ағымдағы көлік тығыздығы:</span>
                      <span className="font-black text-indigo-600">{smartTrafficDensity}%</span>
                    </div>
                    <input 
                      type="range" 
                      min={10} 
                      max={100}
                      value={smartTrafficDensity}
                      onChange={(e) => { setSmartTrafficDensity(Number(e.target.value)); setSmartResult(null); }}
                      className="w-full accent-indigo-650 h-1 bg-slate-200 rounded-lg cursor-pointer"
                    />
                  </div>

                  <button
                    onClick={runSmartCitySimulation}
                    disabled={smartIsLoading}
                    className="w-full py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {smartIsLoading ? 'Бағдаршам фазалары есептелуде...' : 'Қозғалысты реттеу'}
                  </button>

                  {smartResult && (
                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-3 text-xs font-semibold">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Қалалық тиімділік:</span>
                        <span className="text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-lg px-2.5 py-0.5 font-black">
                          {smartResult.reduction}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <p className="text-slate-900 font-extrabold">{smartResult.lightTiming}</p>
                        <p className="text-[11px] text-slate-400 leading-normal font-semibold mt-1">
                          {smartResult.desc}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* MEDIA & JOURNALISM SIMULATOR */}
              {selectedField.slug === 'media' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Мақалаға керекті оқиғалар / фактілер:</label>
                    <textarea 
                      value={mediaKeywords}
                      onChange={(e) => { setMediaKeywords(e.target.value); setMediaArticle(null); }}
                      rows={3}
                      className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-800 outline-none resize-none"
                      placeholder="Оқиға басы, фактілерді үтір арқылы жазыңыз..."
                    />
                  </div>

                  <button
                    onClick={runMediaSimulation}
                    disabled={mediaIsLoading}
                    className="w-full py-3 bg-orange-600 hover:bg-orange-755 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {mediaIsLoading ? 'Редакторлық шаблон жасалуда...' : 'Жаңалық мәтінін құрастыру'}
                  </button>

                  {mediaArticle && (
                    <div className="p-4 bg-slate-100/70 border border-slate-200 rounded-2xl space-y-2">
                      <span className="text-[9px] font-black text-orange-600 uppercase tracking-widest">Дайын ұсынылған мақала:</span>
                      <p className="text-xs text-slate-800 leading-relaxed font-semibold whitespace-pre-line bg-white p-3 rounded-xl border border-slate-200/60 shadow-sm">
                        {mediaArticle}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* DESIGN & CREATIVITY */}
              {selectedField.slug === 'design' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Сурет салу желісі сипаттамасы (Prompt):</label>
                    <input 
                      type="text" 
                      value={designDescription}
                      onChange={(e) => { setDesignDescription(e.target.value); setDesignSteps(null); }}
                      className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-800 outline-none"
                    />
                  </div>

                  <button
                    onClick={runDesignSimulation}
                    disabled={designIsLoading}
                    className="w-full py-3 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {designIsLoading ? 'Кескін диффузиясы генерациялануда...' : 'Кескін процесін іске қосу'}
                  </button>

                  {designSteps && (
                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-3.5 text-xs font-semibold">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">AI сурет салу процесінің қадамдары:</span>
                      
                      <div className="space-y-2.5">
                        {designSteps.map((step, idx) => (
                          <div key={idx} className="p-2.5 bg-white border border-slate-100 rounded-xl">
                            <p className="font-extrabold text-fuchsia-700">{step.step}</p>
                            <p className="text-slate-500 text-[11px] font-semibold mt-0.5">{step.output}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* PROGRAMMING SIMULATOR */}
              {selectedField.slug === 'programming' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-505 uppercase tracking-wider">Орындалатын тапсырма атауы:</label>
                    <select 
                      value={progTask}
                      onChange={(e) => { setProgTask(e.target.value); setProgResult(null); }}
                      className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-black text-slate-850 outline-none"
                    >
                      <option>Екі санның үлкенін анықтау</option>
                      <option>Массив элементтерін циклмен орналастыру</option>
                    </select>
                  </div>

                  <button
                    onClick={runProgSimulation}
                    disabled={progIsLoading}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {progIsLoading ? 'Кері байланыс талдануда...' : 'Код талдау'}
                  </button>

                  {progResult && (
                    <div className="p-4 bg-slate-55 border border-slate-200 rounded-2xl space-y-3.5 text-xs font-semibold">
                      <div>
                        <span className="text-[10px] font-black text-rose-600 uppercase tracking-widest block mb-1">Бастапқы код (Қатесі бар):</span>
                        <pre className="p-3 bg-slate-900 text-slate-200 rounded-xl text-[11px] font-mono whitespace-pre overflow-x-auto">
                          {progResult.originalCode}
                        </pre>
                      </div>

                      <div className="p-2.5 bg-rose-50 border border-rose-100 text-rose-800 rounded-xl">
                        <span className="font-black text-[9px] uppercase block">Табылған қате:</span>
                        <p className="text-[11px]">{progResult.bugFound}</p>
                      </div>

                      <div>
                        <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest block mb-1">AI ұсынған түзетілген код:</span>
                        <pre className="p-3 bg-slate-900 text-emerald-400 rounded-xl text-[11px] font-mono whitespace-pre overflow-x-auto">
                          {progResult.correctCode}
                        </pre>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* PUBLIC GOVERNING */}
              {selectedField.slug === 'governing' && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Халықтан түскен өтініш мәтіні:</label>
                    <textarea 
                      value={govPetition}
                      onChange={(e) => { setGovPetition(e.target.value); setGovResult(null); }}
                      rows={2}
                      className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-semibold text-slate-800 outline-none resize-none"
                    />
                  </div>

                  <button
                    onClick={runGovSimulation}
                    disabled={govIsLoading}
                    className="w-full py-3 bg-sky-600 hover:bg-sky-750 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {govIsLoading ? 'Өтініштер классификаторы сұрыптауды қосуда...' : 'Өтінішті жіктеу (Сұрыптау)'}
                  </button>

                  {govResult && (
                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl space-y-3 text-xs font-semibold">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-200/50">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ақылды сараптама:</span>
                        <span className="text-sky-700 bg-sky-50 border border-sky-100 rounded-lg px-2 py-0.5 font-bold">
                          {govResult.priority}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                        <div>
                          <span className="text-[9px] font-black text-slate-400 uppercase">Жүйелік Санат:</span>
                          <p className="font-extrabold text-slate-800">{govResult.category}</p>
                        </div>
                        <div>
                          <span className="text-[9px] font-black text-slate-400 uppercase">Жолданған орган:</span>
                          <p className="font-extrabold text-slate-850">{govResult.autoRoute}</p>
                        </div>
                      </div>

                      <div className="p-2.5 bg-emerald-50 text-emerald-800 rounded-xl font-bold text-[10px] flex gap-1 items-center">
                        <CheckCircle size={13} className="text-emerald-600" />
                        <span>Күй: {govResult.status}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* RIGHT COLUMN: REVEAL HOW AI HELPS */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-200 rounded-3xl p-6 space-y-5">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block pb-2 border-b border-slate-200/50">
                  💡 Нақты өмірде қолданылуы
                </span>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-slate-400">Шешім мысалдары:</span>
                    <ul className="space-y-1.5 pt-1">
                      {selectedField.details.examples.map((ex, idx) => (
                        <li key={idx} className="text-xs font-extrabold text-slate-800 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1 pt-3 border-t border-slate-250">
                    <span className="text-xs font-bold text-slate-400">Артықшылықтары мен себебі:</span>
                    <ul className="space-y-1.5 pt-1">
                      {selectedField.details.advantages.map((adv, idx) => (
                        <li key={idx} className="text-xs font-semibold text-slate-700 flex items-start gap-2 leading-relaxed">
                          <Check size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                          <span>{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 bg-white border border-slate-200 rounded-2xl text-[11px] text-slate-600 leading-relaxed font-semibold">
                    <span className="font-extrabold text-slate-800 block mb-1">Өндірістік факт:</span>
                    {selectedField.details.realWorldUse}
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* HUMAN VS AI matrix (vs) */}
      {/* ========================================================================= */}
      {activeTab === 'vs' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Zap size={18} className="text-amber-500 fill-amber-300" />
              Адам және Жасанды Интеллект (Салыстыру)
            </h3>
            <p className="text-slate-500 text-xs font-semibold max-w-2xl">
              Кейбір тапсырмаларды орындау жылдамдығын салыстыру. Бұл жерде AI-дың адамды алмастыруы емес, керісінше күнделікті рутина жұмысында уақытты қаншалықты үнемдейтіні көрсетіледі.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-205">
            <table className="w-full text-left border-collapse text-xs font-bold text-slate-700">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-205">
                  <th className="p-4">Орындалатын тапсырма / Операция</th>
                  <th className="p-4 text-center">Адам уақыты</th>
                  <th className="p-4 text-center text-blue-600">AI уақыты</th>
                  <th className="p-4">Тиімділік мағынасы</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150">
                {HUMAN_VS_AI_DATA.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70 transition-all">
                    <td className="p-4 font-extrabold text-slate-900">{row.task}</td>
                    <td className="p-4 text-center whitespace-nowrap text-slate-500 flex justify-center items-center gap-1">
                      <Clock size={12} />
                      {row.human}
                    </td>
                    <td className="p-4 text-center text-blue-700 font-black whitespace-nowrap">
                      <span className="px-2.5 py-1 bg-blue-50 border border-blue-100 rounded-lg flex inline-flex items-center gap-1 justify-center">
                        <Zap size={11} className="text-blue-500 fill-blue-300 animate-pulse" />
                        {row.ai}
                      </span>
                    </td>
                    <td className="p-4 text-[11px] text-slate-505 font-medium leading-relaxed">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
