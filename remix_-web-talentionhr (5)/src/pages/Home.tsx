import { useState, lazy, Suspense, useMemo } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { 
  Users, 
  FileCheck, 
  Calendar, 
  Clock, 
  GitBranch, 
  Megaphone, 
  Network, 
  BarChart3, 
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
  Zap,
  Target,
  ArrowRight,
  CheckCircle as CheckCircle2,
  ChevronLeft,
  Cpu,
  Heart,
  Shield,
  X,
  Check,
  Search
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import ContactSection from '../components/ContactSection';
import Magnetic from '../components/Magnetic';
import PhotoGarland from '../components/PhotoGarland';

const ThreeDAppModel = lazy(() => import('../components/ThreeDAppModel'));

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1, ease: "easeOut" as any }
};

const FuncBlock = ({ icon: Icon, title, desc, delay = 0, styleIndex = 0 }: any) => {
  const shapes = [
    "rounded-[60px_20px_100px_40px]",
    "rounded-[40px_120px_30%_50%]",
    "rounded-[100px_40px_40px_120px]",
    "rounded-[30%_50%_120px_40px]"
  ];
  
  return (
    <motion.div 
      {...fadeIn}
      transition={{ delay, duration: 1.2 }}
      className={`group relative p-10 bg-white border border-slate-100 ${shapes[styleIndex % 4]} hover:shadow-premium hover:-translate-y-2 transition-all duration-700 overflow-hidden`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-brand-blue/10 transition-colors"></div>
      <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-blue group-hover:rotate-12 transition-all duration-500">
        <Icon size={24} className="text-brand-blue group-hover:text-white transition-all" />
      </div>
      <h3 className="text-xl font-bold mb-4 tracking-tighter text-slate-900 leading-none">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-[13px] font-light italic">{desc}</p>
    </motion.div>
  );
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  const [activeSlide, setActiveSlide] = useState(0);
  const { t, i18n } = useTranslation();

  const functionalities = [
    { 
      title: t('homeFeatures.f1_title'), 
      desc: t('homeFeatures.f1_desc'), 
      icon: Users, 
      details: t('homeFeatures.f1_details'), 
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800",
      blobStyle: "rounded-[40%_60%_70%_30%/40%_40%_60%_50%]"
    },
    { 
      title: t('homeFeatures.f2_title'), 
      desc: t('homeFeatures.f2_desc'), 
      icon: FileCheck, 
      details: t('homeFeatures.f2_details'), 
      img: "https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=800",
      blobStyle: "rounded-[60%_40%_30%_70%/60%_30%_70%_40%]"
    },
    { 
      title: t('homeFeatures.f3_title'), 
      desc: t('homeFeatures.f3_desc'), 
      icon: Calendar, 
      details: t('homeFeatures.f3_details'), 
      img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=800",
      blobStyle: "rounded-[30%_70%_40%_60%/50%_60%_30%_60%]"
    },
    { 
      title: t('homeFeatures.f4_title'), 
      desc: t('homeFeatures.f4_desc'), 
      icon: Clock, 
      details: t('homeFeatures.f4_details'), 
      img: "https://images.unsplash.com/photo-1551288049-bb1c0044bdc9?q=80&w=800",
      blobStyle: "rounded-[50%_50%_30%_70%/40%_70%_30%_60%]"
    },
    { 
      title: t('homeFeatures.f5_title'), 
      desc: t('homeFeatures.f5_desc'), 
      icon: GitBranch, 
      details: t('homeFeatures.f5_details'), 
      img: "https://images.unsplash.com/photo-1454165833767-02aeb8bc266e?q=80&w=800",
      blobStyle: "rounded-[70%_30%_50%_50%/30%_30%_70%_70%]"
    },
    { 
      title: t('homeFeatures.f6_title'), 
      desc: t('homeFeatures.f6_desc'), 
      icon: Megaphone, 
      details: t('homeFeatures.f6_details'), 
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800",
      blobStyle: "rounded-[40%_60%_60%_40%/70%_30%_70%_30%]"
    },
    { 
      title: t('homeFeatures.f7_title'), 
      desc: t('homeFeatures.f7_desc'), 
      icon: Network, 
      details: t('homeFeatures.f7_details'), 
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800",
      blobStyle: "rounded-[60%_40%_70%_30%/40%_60%_40%_60%]"
    },
    { 
      title: t('homeFeatures.f8_title'), 
      desc: t('homeFeatures.f8_desc'), 
      icon: BarChart3, 
      details: t('homeFeatures.f8_details'), 
      img: "https://images.unsplash.com/photo-1551288049-bb1c0044bdc9?q=80&w=800",
      blobStyle: "rounded-[30%_70%_50%_50%/50%_40%_60%_50%]"
    },
  ];

  const benefits = [
    { 
      t: t('benefits.f1_title'), 
      d: t('benefits.f1_desc'),
      icon: CheckCircle2,
    },
    { 
      t: t('benefits.f2_title'), 
      d: t('benefits.f2_desc'),
      icon: Heart,
    },
    { 
      t: t('benefits.f3_title'), 
      d: t('benefits.f3_desc'),
      icon: FileCheck,
    },
    { 
      t: t('benefits.f4_title'), 
      d: t('benefits.f4_desc'),
      icon: Zap,
    },
    { 
      t: t('benefits.f5_title'), 
      d: t('benefits.f5_desc'),
      icon: BarChart3,
    },
    { 
      t: t('benefits.f6_title'), 
      d: t('benefits.f6_desc'),
      icon: ArrowUpRight,
    }
  ];

  const [selectedFeature, setSelectedFeature] = useState<typeof functionalities[0] | null>(null);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    const results = [];

    // Search functionalities
    functionalities.forEach((f) => {
      if (f.title.toLowerCase().includes(query) || f.desc.toLowerCase().includes(query) || f.details.toLowerCase().includes(query)) {
        results.push({ type: i18n.language.startsWith('es') ? 'Funcionalidad' : 'Feature', title: f.title, desc: f.desc, link: '#funcionalidades' });
      }
    });

    // Search benefits
    benefits.forEach((b) => {
      if (b.t.toLowerCase().includes(query) || b.d.toLowerCase().includes(query)) {
        results.push({ type: i18n.language.startsWith('es') ? 'Beneficio' : 'Benefit', title: b.t, desc: b.d, link: '#beneficios' });
      }
    });

    return results;
  }, [searchQuery, functionalities, benefits, i18n.language]);

  // Reusable background lines component for sections - MORE VISIBLE AND DENSE
  const SectionLines = ({ color1 = "#38b6ff", color2 = "#ff914d", opacity = 0.25 }: { color1?: string, color2?: string, opacity?: number }) => (
    <div className="absolute inset-0 pointer-events-none z-0" style={{ opacity }}>
      <svg className="w-full h-full" viewBox="0 0 1440 800" fill="none" preserveAspectRatio="none">
        <motion.path 
          d="M -100 200 C 200 100, 500 500, 800 300 S 1200 600, 1540 400" 
          stroke={color1} strokeWidth="1.5" 
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, ease: "easeInOut" }}
        />
        <motion.path 
          d="M 1540 100 C 1200 300, 900 0, 720 250 S 300 500, -100 400" 
          stroke={color2} strokeWidth="1.2" 
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 4, delay: 0.5, ease: "easeInOut" }}
        />
        {/* Extra lines for texture */}
        <motion.path 
          d="M -50 400 Q 400 200, 720 500 T 1500 300" 
          stroke={color1} strokeWidth="0.8" strokeDasharray="12 12"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.4 }}
          transition={{ duration: 5, delay: 1 }}
        />
        <motion.path 
          d="M 1440 600 Q 1000 800, 720 500 T 0 700" 
          stroke={color2} strokeWidth="0.6" strokeDasharray="8 8"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.3 }}
          transition={{ duration: 6, delay: 1.5 }}
        />
      </svg>
    </div>
  );

  return (
    <div className="bg-white min-h-screen text-slate-900">
      {/* Lateral Watermark - Persistent on scroll */}
      <div className="fixed top-1/2 left-2 -translate-y-1/2 z-[100] hidden xl:flex items-center justify-center pointer-events-none opacity-[0.06]" style={{ writingMode: 'vertical-rl' }}>
        <span className="text-2xl font-display font-semibold tracking-[1em] text-slate-900 uppercase select-none whitespace-nowrap rotate-180">
          TalentionHR
        </span>
      </div>

      {/* Hero Section - Open Scheme Professional Style */}
      <section className="relative pt-24 lg:pt-32 pb-12 lg:pb-16 overflow-hidden bg-white z-10">
        <SectionLines opacity={0.1} />
        {/* Organic Background Blobs */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] bg-brand-blue/15 rounded-full blur-[140px]" 
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, -45, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute top-[10%] right-[5%] w-[45%] h-[50%] bg-brand-orange/15 rounded-full blur-[120px]" 
          />
          <motion.div 
            animate={{ 
              scale: [1.1, 1, 1.1],
              x: [0, 50, 0],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[10%] left-[20%] w-[40%] h-[40%] bg-brand-blue/8 rounded-full blur-[100px]" 
          />
          {/* New Orange Accent Blob */}
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              y: [0, -40, 0],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-[-10%] right-[10%] w-[50%] h-[40%] bg-brand-orange/10 rounded-full blur-[130px]" 
          />
        </div>

        <div className="container-tight relative z-20">
          {/* Intelligent Search Bar - Moved to top */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 max-w-2xl mx-auto w-full"
          >
            <div className="relative group/search z-50">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-blue/30 to-brand-orange/30 rounded-full blur opacity-50 group-hover/search:opacity-75 transition duration-1000 group-hover/search:duration-200"></div>
              <div className="relative flex items-center bg-white border border-slate-100 rounded-full px-8 py-4 shadow-sm hover:shadow-md transition-all">
                <Search className="text-slate-400 group-focus-within/search:text-brand-blue transition-colors mr-3" size={24} />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                  placeholder={t('search.placeholder', 'Busca cursos, funciones o ayuda...')}
                  className="w-full bg-transparent border-none outline-none text-[15px] font-medium text-slate-700 placeholder:text-slate-400"
                />
              </div>
              
              {/* Search Results Dropdown */}
              <AnimatePresence>
              {isSearchFocused && searchQuery.trim().length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 right-0 mt-4 bg-white rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.15)] border border-slate-100 overflow-hidden text-left z-[100]"
                >
                  {searchResults.length > 0 ? (
                    <div className="max-h-96 overflow-y-auto p-3">
                        {searchResults.map((result, idx) => (
                          <a key={idx} href={result.link} className="block p-5 hover:bg-slate-50 rounded-xl transition-colors">
                            <span className="text-[10px] font-black tracking-widest text-brand-orange uppercase mb-2 block">{result.type}</span>
                            <h4 className="text-base font-bold text-slate-900 mb-1.5">{result.title}</h4>
                            <p className="text-sm text-slate-500 line-clamp-2">{result.desc}</p>
                          </a>
                        ))}
                    </div>
                  ) : (
                    <div className="p-10 text-center">
                      <Search className="w-10 h-10 text-slate-300 mx-auto mb-4" />
                      <p className="text-base font-medium text-slate-500">{t('search.noResults')} "{searchQuery}"</p>
                    </div>
                  )}
                </motion.div>
               )}
              </AnimatePresence>
            </div>
          </motion.div>

          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 text-left relative z-30">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-4xl lg:text-[52px] font-bold leading-[1.1] tracking-tight mb-10 text-slate-900"
              >
                {t('hero.title').split(' ').map((word, i) => (
                  <span key={i} className="inline-block mr-[0.2em] last:mr-0">
                    {word === 'equipo' || word === 'talent' || word === 'RR.' || word === 'HH.' ? <span className="text-brand-blue">{word}</span> : word}
                  </span>
                ))}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-slate-500 max-w-xl font-medium leading-relaxed mb-14"
              >
                {t('hero.subtitle')}
              </motion.p>
              
              <div className="flex flex-col sm:flex-row items-center justify-start gap-5 mb-10 relative z-50">
                <Link to="/demo" id="hero-agenda-btn" className="relative group px-8 py-4 sm:px-10 sm:py-5 w-full sm:w-auto text-center rounded-[2rem] overflow-hidden shadow-xl shadow-brand-blue/30 transition-all hover:shadow-2xl hover:shadow-brand-blue/40">
                  <div className="absolute inset-0 bg-brand-blue group-hover:bg-slate-900 transition-colors duration-500"></div>
                  <div className="absolute -inset-[2px] bg-gradient-to-r from-brand-blue via-brand-orange to-brand-blue rounded-[2rem] opacity-0 group-hover:opacity-30 blur-lg transition duration-500"></div>
                  <span className="relative z-10 flex items-center justify-center gap-3 font-bold text-[15px] sm:text-base text-white tracking-wide uppercase">
                    {t('hero.cta', 'Empezar ahora')} <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
                  </span>
                </Link>
                <Link to="/contacto" className="relative group px-8 py-4 sm:px-10 sm:py-5 w-full sm:w-auto text-center rounded-[2rem] border-2 border-slate-200/80 bg-white/50 backdrop-blur-sm hover:bg-white hover:border-brand-blue transition-all shadow-sm">
                  <span className="relative z-10 font-bold text-[15px] sm:text-base text-slate-700 tracking-wide uppercase group-hover:text-brand-blue transition-colors">
                    {t('nav.contact', 'Contacto')}
                  </span>
                </Link>
              </div>
            </div>
 
            <div className="lg:w-1/2 relative h-[600px] lg:h-[750px] flex items-center justify-center">
              {/* GLOBAL SVG NAVIGATION PATHS - Moved here for better anchoring between cols */}
              <svg className="absolute -left-[100%] top-0 w-[200%] h-full hidden xl:block pointer-events-none overflow-visible z-10" viewBox="0 0 1200 800">
                <defs>
                  <linearGradient id="gradHero1" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#38b6ff" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#38b6ff" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="gradHero2" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#9370db" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#9370db" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="gradHero3" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#66cdaa" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#66cdaa" stopOpacity="0" />
                  </linearGradient>
                </defs>
                
                {/* Path 1: From Top-Right Image to Button area */}
                <motion.path 
                  d="M 1000 150 Q 600 50, 150 500" 
                  fill="none" 
                  stroke="url(#gradHero1)" 
                  strokeWidth="1.5" 
                  strokeDasharray="8 8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: 0.5 }}
                />
                
                {/* Path 2: From Mid-Right Image to Button area */}
                <motion.path 
                  d="M 1100 450 Q 850 400, 180 520" 
                  fill="none" 
                  stroke="url(#gradHero2)" 
                  strokeWidth="1.5" 
                  strokeDasharray="8 8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: 0.7 }}
                />
                
                {/* Path 3: From Bottom-Left Right-Col Image to Button area */}
                <motion.path 
                  d="M 750 650 Q 400 650, 160 540" 
                  fill="none" 
                  stroke="url(#gradHero3)" 
                  strokeWidth="1.5" 
                  strokeDasharray="8 8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: 0.9 }}
                />

                {/* Animated Particles flowing toward the button */}
                <motion.circle r="3.5" fill="#38b6ff" filter="blur(1px)">
                  <animateMotion dur="4s" repeatCount="indefinite" path="M 1000 150 Q 600 50, 150 500" />
                </motion.circle>
                <motion.circle r="3.5" fill="#9370db" filter="blur(1px)">
                  <animateMotion dur="5s" repeatCount="indefinite" path="M 1100 450 Q 850 400, 180 520" />
                </motion.circle>
                <motion.circle r="3.5" fill="#66cdaa" filter="blur(1px)">
                  <animateMotion dur="6s" repeatCount="indefinite" path="M 750 650 Q 400 650, 160 540" />
                </motion.circle>
              </svg>

              {/* Floating App Screenshots with Interactive Mobility */}
              <motion.div 
                initial={{ opacity: 0, x: 100, rotate: -2 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
                whileHover={{ rotateY: -10, rotateX: 5, z: 50, scale: 1.02 }}
                className="absolute top-0 right-0 w-[85%] aspect-video bg-white rounded-[40px] shadow-premium overflow-hidden border border-slate-100 group z-10 perspective-1000"
              >
                 <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105" alt="Control Panel" />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 150, rotate: 5 }}
                animate={{ opacity: 1, x: 50, rotate: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
                whileHover={{ x: 20, rotateY: 15, scale: 1.05, zIndex: 30 }}
                className="absolute top-[35%] right-0 w-[65%] aspect-square bg-white rounded-[40px] shadow-premium overflow-hidden border border-slate-100 group z-20"
              >
                 <img src="https://images.unsplash.com/photo-1551288049-bb1c0044bdc9?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110" alt="Interface Analytics" />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 100, rotate: -10 }}
                animate={{ opacity: 1, y: 0, rotate: -8 }}
                transition={{ duration: 1, delay: 1 }}
                whileHover={{ rotate: 0, rotateX: -10, scale: 1.08, zIndex: 40 }}
                className="absolute bottom-[15%] left-[5%] w-[60%] aspect-video bg-white rounded-[40px] shadow-2xl overflow-hidden border-4 border-white transform z-30"
              >
                <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover" alt="Mobile Experience" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Clientes (TEXTURED & LINE DESIGN) */}
      <section className="py-32 relative overflow-hidden z-10 border-t border-slate-100" id="clientes">
        <div className="absolute inset-0 -z-10 bg-white">
          <div className="absolute inset-0 opacity-[0.9] bg-[radial-gradient(#38b6ff_0.5px,transparent_0.5px)] [background-size:24px_24px]" />
          <SectionLines opacity={0.7} color1="#38b6ff" color2="#ff914d" />
          <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-white/80 via-white/40 to-white/80" />
        </div>

        <div className="container-tight px-4 text-center mb-16 relative z-10">
          <motion.h2 {...fadeIn} className="text-3xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tighter">
            {t('clients.title')}
          </motion.h2>
          <p className="text-lg text-slate-500 max-w-3xl mx-auto font-medium">
            {t('clients.description')}
          </p>
        </div>

        {/* ORNAMENTOS EN SECCION CLIENTES */}
        <div className="absolute top-[20%] left-[5%] w-12 h-12 border-2 border-brand-blue/5 rounded-full animate-slow-spin" />
        <div className="absolute bottom-[20%] right-[10%] w-8 h-20 bg-brand-orange/5 rounded-full backdrop-blur-sm -rotate-45" />

        {/* Clientes Logo Strip (RESTORED INFINITE SCROLL) */}
        <div className="border-y border-slate-50 py-16 bg-slate-50/30 overflow-hidden relative z-10 backdrop-blur-xs">
          <div className="flex gap-20 lg:gap-32 items-center whitespace-nowrap animate-infinite-scroll opacity-50 hover:opacity-100 transition-all duration-700">
            {[
              { name: "SANTANDER", icon: ShieldCheck },
              { name: "IBERDROLA", icon: Zap },
              { name: "TELEFÓNICA", icon: Network },
              { name: "REPSOL", icon: Cpu },
              { name: "FERROVIAL", icon: Target },
              { name: "INDITEX", icon: Users }
            ].map((logo, i) => (
              <div key={i} className="flex flex-col items-center gap-4 group">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-300 group-hover:text-brand-blue group-hover:bg-brand-blue/5 border border-slate-100 group-hover:border-brand-blue/20 transition-all duration-500 shadow-sm group-hover:shadow-md group-hover:scale-110">
                   <logo.icon size={32} strokeWidth={1.5} />
                </div>
                <div className="text-xl lg:text-2xl font-black tracking-tighter text-slate-400 group-hover:text-slate-900 transition-colors">
                  {logo.name}
                </div>
              </div>
            ))}
            {[
              { name: "SANTANDER", icon: ShieldCheck },
              { name: "IBERDROLA", icon: Zap },
              { name: "TELEFÓNICA", icon: Network },
              { name: "REPSOL", icon: Cpu },
              { name: "FERROVIAL", icon: Target },
              { name: "INDITEX", icon: Users }
            ].map((logo, i) => (
              <div key={`dup-${i}`} className="flex flex-col items-center gap-4 group">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-300 group-hover:text-brand-blue group-hover:bg-brand-blue/5 border border-slate-100 group-hover:border-brand-blue/20 transition-all duration-500 shadow-sm group-hover:shadow-md group-hover:scale-110">
                   <logo.icon size={32} strokeWidth={1.5} />
                </div>
                <div className="text-xl lg:text-2xl font-black tracking-tighter text-slate-400 group-hover:text-slate-900 transition-colors">
                  {logo.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección: Una solución pensada para conectar personas (SATURATED ORANGE DESIGN WITH CURVED TOP & BOTTOM AND LAYERED WAVES) */}
      <section className="pt-24 pb-20 bg-[#FFE5D0] relative z-20" id="solucion">
        {/* Content clipping wrapper so elements don't spill, but section itself can */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <SectionLines opacity={0.15} color1="#38b6ff" color2="#ff914d" />
          <div className="absolute top-0 left-0 w-[45%] h-[45%] bg-brand-orange/[0.08] rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-0 w-[35%] h-[35%] bg-brand-blue/[0.05] rounded-full blur-[80px]" />
        </div>
        
        {/* Irregular Wave Top Divider (Overlaps UP over previous white section) */}
        <div className="absolute left-0 w-full leading-none pointer-events-none z-30" style={{ bottom: '100%', transform: 'translateY(2px)' }}>
          <svg className="absolute bottom-0 left-0 w-full h-[80px] md:h-[180px] text-[#FFF5ED] fill-current" viewBox="0 0 1440 120" preserveAspectRatio="none">
             <path d="M0,60 C288,120 576,0 864,60 C1152,120 1440,0 1440,0 L1440,120 L0,120 Z" />
          </svg>
          <svg className="absolute bottom-0 left-0 w-full h-[60px] md:h-[130px] text-[#FFECD9] fill-current" viewBox="0 0 1440 120" preserveAspectRatio="none">
             <path d="M0,80 C288,0 576,120 864,40 C1152,0 1440,80 1440,80 L1440,120 L0,120 Z" />
          </svg>
          <svg className="relative block w-full h-[40px] md:h-[80px] text-[#FFE5D0] fill-current" viewBox="0 0 1440 120" preserveAspectRatio="none">
             <path d="M0,40 C288,120 576,120 864,40 C1152,0 1440,60 1440,60 L1440,120 L0,120 Z" />
          </svg>
        </div>

        <div className="container-tight px-4 text-center relative z-10 pt-4">
          <motion.div {...fadeIn}>
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-10 max-w-3xl mx-auto leading-[1.2] tracking-tight">
              Una solución pensada para conectar personas, procesos y organización
            </h2>
            <p className="text-lg lg:text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-20 font-medium opacity-90">
              TalentionHR ayuda a las empresas a digitalizar la gestión de personas, reducir la carga administrativa y ofrecer una experiencia más fluida a empleados, managers y equipos de RR. HH. Desde una única plataforma, tu organización puede centralizar gestiones, comunicaciones y procesos clave del día a día.
            </p>
          </motion.div>
          
          <div className="max-w-5xl mx-auto relative">
             {/* THE "MANCHA" (Organic Stain) IMAGE CONTAINER */}
            <div className="relative z-10 aspect-video rounded-[60%_40%_70%_30%/40%_50%_60%_50%] overflow-hidden shadow-2xl border-[12px] border-white transform hover:scale-[1.02] transition-transform duration-700 mb-8">
               <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2340&auto=format&fit=crop" className="w-full h-full object-cover" alt="Team connection" />
            </div>
            
            {/* Decoration */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-blue/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-brand-orange/10 rounded-full blur-2xl -z-10" />

            {/* CTA */}
            <div className="flex justify-center relative z-30 mb-0">
               <Link to="/demo" className="px-10 py-4 bg-brand-blue text-white rounded-full font-bold text-xs tracking-widest uppercase hover:bg-slate-900 transition-all shadow-2xl shadow-brand-blue/20 flex items-center gap-3">
                 Empieza ahora <ArrowRight size={16} />
               </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Funcionalidades (LIGHT SPLIT SCREEN) */}
      <section className="relative overflow-hidden bg-white pt-24 lg:pt-32" id="funcionalidades">
        {/* Full width split backgrounds */}
        <div className="absolute inset-0 z-0 flex flex-col lg:flex-row">
          <div className="w-full lg:w-1/2 h-full bg-slate-50 relative overflow-hidden hidden lg:block">
            <div className="absolute inset-0 bg-[radial-gradient(#38b6ff_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.06]" />
            <div className="absolute top-0 left-0 w-full h-[50%] bg-gradient-to-b from-white to-transparent" />
          </div>
          <div className="w-full lg:w-1/2 h-full bg-slate-900 relative overflow-hidden hidden lg:block">
            {/* The right side will be dark to contrast and show the image better */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.04]" />
            <div className="absolute top-0 left-0 w-full h-[50%] bg-gradient-to-b from-brand-orange/5 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Full width image sub-background with better mix-blend and opacity */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-slate-900/90 z-10 hidden lg:block" />
          <div className="absolute inset-0 bg-white/95 z-10 lg:hidden" />
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000" className="w-full h-full object-cover opacity-30 lg:opacity-60 mix-blend-overlay" alt="" />
        </div>
        
        <div className="w-full relative z-20 flex flex-col lg:flex-row h-auto">
           {/* Mobile backgrounds (only visible on mobile layout) */}
          <div className="absolute inset-0 lg:hidden pointer-events-none">
             <div className="w-full h-1/2 bg-brand-blue/[0.02] relative overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(#38b6ff_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-[0.04]" />
             </div>
             <div className="w-full h-1/2 bg-brand-orange/[0.02] relative overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(#ff914d_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-[0.04]" />
             </div>
          </div>

          <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row">
            {/* Left Column: Title Box & Feature List (BLUE TINT) */}
            <div className="w-full lg:w-1/2 flex flex-col h-full lg:pr-12 p-8 lg:py-20 relative z-10 lg:bg-transparent bg-brand-blue/[0.02]">
              <div className="relative z-10 mb-8 pb-8 border-b border-brand-blue/10">
                <motion.h2 {...fadeIn} className="text-2xl lg:text-4xl font-bold text-slate-900 mb-4 tracking-tight leading-tight max-w-lg">
                  {t('features.title')}
                </motion.h2>
                <motion.p {...fadeIn} className="text-base lg:text-lg text-slate-500 font-medium leading-relaxed max-w-lg">
                  {t('features.description')}
                </motion.p>
              </div>

              <div className="flex flex-col gap-2 relative z-10">
                {functionalities.map((f, i) => {
                  const isActive = activeFeatureIdx === i;
                  return (
                    <button
                      key={i}
                      onMouseEnter={() => setActiveFeatureIdx(i)}
                      onClick={() => setActiveFeatureIdx(i)}
                      className={`flex justify-between items-center p-3.5 lg:p-4 rounded-xl transition-all duration-300 text-left border ${isActive ? 'bg-white border-brand-blue/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transform lg:scale-[1.02]' : 'bg-transparent border-transparent hover:bg-white/50 hover:border-slate-200'}`}
                    >
                      <div className="flex items-center gap-4 lg:gap-5">
                        <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-xl flex items-center justify-center transition-colors shadow-sm shrink-0 ${isActive ? 'bg-brand-blue text-white' : 'bg-white text-slate-400 border border-slate-100'}`}>
                          <f.icon size={22} strokeWidth={isActive ? 2 : 1.5} />
                        </div>
                        <span className={`font-semibold text-sm lg:text-base tracking-tight transition-colors line-clamp-2 ${isActive ? 'text-brand-blue' : 'text-slate-600'}`}>
                          {f.title}
                        </span>
                      </div>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isActive ? 'bg-brand-blue/5 text-brand-blue' : 'bg-transparent text-slate-300'}`}>
                        <ArrowRight size={18} className={`transition-all duration-300 ${isActive ? 'transform translate-x-0 opacity-100' : '-translate-x-2 opacity-0 lg:opacity-50 lg:-translate-x-1'}`} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Orange Box Display */}
            <div className="w-full lg:w-1/2 h-auto lg:pl-16 p-8 lg:py-20 flex flex-col relative z-10 lg:bg-transparent bg-brand-orange/[0.02]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeatureIdx}
                    initial={{ opacity: 0, scale: 0.98, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: -15 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="flex flex-col h-full relative z-10 w-full"
                  >
                    <div className="flex-grow flex flex-col">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-orange mb-8 shadow-sm border border-brand-orange/10">
                        {(() => {
                          const Icon = functionalities[activeFeatureIdx].icon;
                          return <Icon size={28} strokeWidth={1.5} />
                        })()}
                      </div>
                      <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-4 tracking-tight leading-[1.2]">
                        {functionalities[activeFeatureIdx].title}
                      </h3>
                      <p className="text-base lg:text-lg text-slate-600 font-medium mb-6 leading-relaxed max-w-xl">
                        {functionalities[activeFeatureIdx].desc}
                      </p>
                      <div className="bg-white border border-brand-orange/10 rounded-2xl p-6 mb-10 max-w-xl shadow-[0_4px_20px_rgb(0,0,0,0.02)]">
                        <p className="text-sm lg:text-base text-slate-500 font-medium leading-relaxed">
                          {functionalities[activeFeatureIdx].details}
                        </p>
                      </div>
                      
                      <div className="mt-auto pb-10">
                        <button 
                          onClick={() => setSelectedFeature(functionalities[activeFeatureIdx])}
                          className="inline-flex items-center justify-center gap-3 px-8 py-3.5 bg-white border border-slate-200 text-brand-orange rounded-full font-bold text-[11px] lg:text-xs uppercase tracking-widest hover:border-brand-orange hover:bg-brand-orange/5 transition-all shadow-sm group/btn"
                        >
                          {t('features.discover')} 
                          <div className="w-6 h-6 rounded-full bg-brand-orange/10 flex items-center justify-center transition-colors">
                            <ArrowRight size={12} className="transform group-hover/btn:translate-x-0.5 transition-transform" />
                          </div>
                        </button>
                      </div>
                    </div>
                    
                    {/* Image section floating at bottom */}
                    <div className="h-[250px] lg:h-[300px] w-full relative mt-auto overflow-hidden rounded-3xl border border-slate-200/60 shadow-lg group">
                      <div className="absolute inset-0 bg-brand-orange/5 mix-blend-multiply z-10 transition-opacity duration-500 group-hover:opacity-0" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent z-10" />
                      <img 
                        src={functionalities[activeFeatureIdx].img} 
                        alt={functionalities[activeFeatureIdx].title} 
                        className="w-full h-full object-cover object-top opacity-95 transform group-hover:scale-105 transition-all duration-[1.5s]"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Modal Detail */}
      <AnimatePresence>
        {selectedFeature && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 py-12 lg:p-12 overflow-y-auto overflow-x-hidden">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFeature(null)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-md" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 50, rotateX: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20, rotateX: -10 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-5xl bg-white rounded-[40px] shadow-[0_40px_100px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col lg:flex-row group border border-slate-100"
            >
              <button 
                onClick={() => setSelectedFeature(null)}
                className="absolute top-6 right-6 z-20 w-12 h-12 bg-white/50 backdrop-blur-lg border border-slate-200/50 rounded-full flex items-center justify-center text-slate-900 hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-all shadow-xl hover:scale-110 active:scale-95"
              >
                <X size={24} />
              </button>
              
              <div className="lg:w-1/2 min-h-[300px] lg:min-h-auto bg-slate-100 overflow-hidden relative">
                 <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange/30 to-brand-blue/30 mix-blend-multiply pointer-events-none z-10" />
                 <motion.img 
                   initial={{ scale: 1.2 }}
                   animate={{ scale: 1 }}
                   transition={{ duration: 1.5, ease: "easeOut" }}
                   src={selectedFeature.img} 
                   alt={selectedFeature.title} 
                   className="w-full h-full object-cover" 
                 />
                 <div className="absolute inset-0 z-20 bg-gradient-to-t from-slate-900/60 to-transparent lg:hidden" />
              </div>
              
              <div className="lg:w-1/2 p-10 lg:p-16 flex flex-col bg-white/95 backdrop-blur-xl relative">
                {/* Decorative background element in text side */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-[80px] pointer-events-none" />
                
                <motion.div 
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: 0.2 }}
                   className="w-20 h-20 bg-gradient-to-br from-brand-blue/10 to-brand-orange/10 border border-slate-100 rounded-3xl flex items-center justify-center text-brand-blue mb-10 shadow-sm relative z-10"
                >
                  <selectedFeature.icon size={36} className="text-brand-orange" />
                </motion.div>
                <motion.h3 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.3 }}
                   className="text-4xl font-black text-slate-900 mb-6 tracking-tighter leading-tight relative z-10"
                >
                  {selectedFeature.title}
                </motion.h3>
                <motion.p 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.4 }}
                   className="text-lg text-slate-500 font-medium leading-relaxed mb-12 relative z-10"
                >
                  {selectedFeature.details}
                </motion.p>
                
                <motion.div 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   transition={{ delay: 0.5 }}
                   className="mt-auto flex items-center justify-between relative z-10"
                >
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-[3px] bg-gradient-to-r from-brand-blue to-brand-orange rounded-full" />
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] whitespace-nowrap">{t('features.optimize')}</span>
                   </div>
                   
                   <Link to="/demo" onClick={() => setSelectedFeature(null)} className="flex items-center gap-2 text-xs font-bold text-brand-orange hover:text-brand-blue uppercase tracking-widest transition-colors">
                     {t('features.try')} <ArrowRight size={14} />
                   </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sección: Soporte y Atención Personalizada (CLEAN RECTANGULAR DESIGN) */}
      <section className="relative w-full overflow-hidden py-0 border-t border-slate-100 min-h-[700px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2400&auto=format&fit=crop" 
            className="w-full h-full object-cover" 
            alt="Soporte técnico" 
          />
          {/* Overlay sutil general */}
          <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-linear-to-r from-slate-900/80 via-slate-900/40 to-transparent" />
          
          {/* Left Side Glass Overlay - NOW REACHES TOP TO BOTTOM */}
          <div className="absolute inset-y-0 left-0 w-full lg:w-1/2 bg-slate-900/40 backdrop-blur-md border-r border-white/10 hidden lg:block" />
        </div>
        
        <div className="container-tight px-4 relative z-10 flex flex-col lg:flex-row items-center gap-20 py-16">
          <div className="lg:w-1/2 text-white">
              <motion.div {...fadeIn}>
                <span className="inline-block py-2 px-4 bg-brand-orange text-white rounded-full text-[10px] font-black tracking-widest uppercase mb-6">
                  {t('support.badge')}
                </span>
                <h2 className="text-5xl lg:text-7xl font-bold mb-8 leading-[0.95] tracking-tighter">
                  <span className="text-brand-orange">{t('support.title1')}</span> {t('support.title2')} <br /> <span className="serif italic font-normal text-brand-orange">{t('support.title3')}</span> <br /> {t('support.title4')}
                </h2>
                <p className="text-xl text-white/80 max-w-md leading-relaxed mb-10 font-medium">
                  {t('support.description')}
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="px-10 py-5 bg-brand-blue text-white rounded-full font-black text-xs tracking-widest uppercase hover:bg-slate-900 transition-all shadow-2xl">
                    {t('support.cta')}
                  </button>
                </div>
              </motion.div>
            </div>

            <div className="lg:w-1/2 flex justify-center lg:justify-end">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="bg-brand-orange/90 backdrop-blur-xl p-12 rounded-[100px_40px_120px_20px] text-white max-w-md shadow-3xl border border-white/20 relative"
              >
                {/* Adornos flotantes dentro del contenedor */}
                <div className="absolute -top-6 -right-6 w-12 h-12 bg-brand-blue/40 rounded-full blur-xl animate-pulse" />
                <div className="absolute -bottom-6 -left-6 w-8 h-8 bg-white/20 rounded-full blur-lg" />
                
                <h3 className="text-3xl font-bold mb-6 leading-tight">{t('support.boxTitle')}</h3>
                <p className="text-white/80 mb-8 font-medium">
                  {t('support.boxDesc')}
                </p>
                <div className="space-y-4">
                  {[t('support.item1'), t('support.item2'), t('support.item3')].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center">
                        <Check size={12} />
                      </div>
                      <span className="text-sm font-bold tracking-tight">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

      {/* Sección: Beneficios (HUMAN-CENTERED EDITORIAL LAYOUT) */}
      <section className="py-24 lg:py-32 bg-white relative overflow-hidden" id="beneficios">
        <div className="absolute inset-0 z-0">
          <SectionLines opacity={0.3} color1="#38b6ff" color2="#ff914d" />
        </div>
        
        <div className="container-tight px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            {/* Left Column: Title & Human Photos */}
            <div className="w-full lg:w-1/2">
              <div className="lg:sticky lg:top-32 relative">
                <motion.div {...fadeIn}>
                  <h2 className="text-5xl lg:text-6xl xl:text-7xl font-black tracking-tighter text-brand-orange mb-8 uppercase leading-[1.05]">
                    Beneficios
                  </h2>
                  <h3 className="text-3xl lg:text-4xl font-bold tracking-tighter text-slate-900 mb-6 leading-tight">
                    {t('benefits.title')}
                  </h3>
                </motion.div>
                
                {/* Natural Photo Single */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative hidden lg:block mt-12 w-[90%]"
                >
                  <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-50">
                     <img 
                       src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop" 
                       className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" 
                       alt="Team collaborating" 
                     />
                  </div>
                  {/* Decoraciones suaves */}
                  <div className="absolute -top-6 -left-6 w-24 h-24 bg-brand-orange/20 rounded-full blur-2xl -z-10" />
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-blue/20 rounded-full blur-2xl -z-10" />
                </motion.div>
              </div>
            </div>

            {/* Right Column: Simple Ticks List */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <div className="space-y-8 lg:space-y-12">
                {benefits.map((benefit, i) => (
                   <motion.div 
                     key={i}
                     initial={{ opacity: 0, x: 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true, margin: "-100px" }}
                     transition={{ delay: i * 0.1, duration: 0.5 }}
                     className="flex items-start gap-4 lg:gap-6 group"
                   >
                      <div className="mt-1 flex-shrink-0 text-brand-blue group-hover:scale-110 transition-transform duration-300">
                        <CheckCircle2 size={32} strokeWidth={2} />
                      </div>
                      <div>
                        <h4 className="text-xl lg:text-2xl font-bold text-slate-900 mb-2">
                          {benefit.t}
                        </h4>
                        <p className="text-slate-600 font-medium text-base lg:text-lg leading-relaxed">
                          {benefit.d}
                        </p>
                      </div>
                   </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Formulario de contacto */}
      <ContactSection />
    </div>
  );
}
