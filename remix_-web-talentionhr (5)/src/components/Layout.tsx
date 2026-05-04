import React, { useState, useEffect, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { 
  Menu, X, Instagram, Linkedin, Twitter, ArrowUpRight, Cpu, Users, Smartphone, ArrowUpDown, 
  BarChart3, FileText, Info, BookOpen, ChevronDown, Clock, CreditCard, Heart, Shield, MessageSquare, 
  Book, Play, Calendar, Briefcase, User, Tablet, Database, PenTool, Globe, Search 
} from 'lucide-react';
import Magnetic from './Magnetic';
import Logo from './Logo';

const NoiseOverlay = () => (
  <div className="fixed inset-0 z-[9999] pointer-events-none opacity-[0.035] mix-blend-overlay">
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <filter id="noiseFilter">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noiseFilter)" />
    </svg>
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const navLinks: { 
    name: string; 
    path: string; 
    megaMenu?: { categories: { name: string; icon: ReactNode; items: { name: string; path: string; icon: ReactNode; }[]; }[] }; 
    items?: { name: string; desc: string; icon: ReactNode; }[] 
  }[] = [
    { 
      name: 'Funcionalidades', 
      path: '/funcionalidades',
      megaMenu: {
        categories: [
          {
            name: 'Gestión del tiempo',
            icon: <Clock size={20} className="text-brand-blue" />,
            items: [
              { name: 'Control horario', path: '#', icon: <Clock size={16} /> },
              { name: 'Gestor de vacaciones y ausencias', path: '#', icon: <BookOpen size={16} /> },
              { name: 'Planificación de turnos', path: '#', icon: <Calendar size={16} /> },
              { name: 'Kioskos de fichaje', path: '#', icon: <Tablet size={16} /> },
              { name: 'Bolsa de Horas', path: '#', icon: <CreditCard size={16} /> },
            ]
          },
          {
            name: 'Gestión de personal',
            icon: <Users size={20} className="text-brand-blue" />,
            items: [
              { name: 'BBDD de Empleados', path: '#', icon: <Database size={16} /> },
              { name: 'Informes y estadísticas', path: '#', icon: <BarChart3 size={16} /> },
              { name: 'Gestión documental', path: '#', icon: <FileText size={16} /> },
              { name: 'Alertas y aprobaciones', path: '#', icon: <MessageSquare size={16} /> },
              { name: 'Firma digital', path: '#', icon: <PenTool size={16} /> },
            ]
          }
        ]
      }
    },
    { 
      name: 'Sobre Nosotros', 
      path: '/nosotros',
      megaMenu: {
        categories: [
          {
            name: '',
            icon: <></>,
            items: [
              { name: 'Quiénes somos', path: '/nosotros', icon: <Info size={16} /> },
              { name: 'Trabaja con nosotros', path: '/trabaja-con-nosotros', icon: <Briefcase size={16} /> },
              { name: 'Programa partners', path: '/partners', icon: <Heart size={16} /> },
            ]
          }
        ]
      }
    },
    { 
      name: 'Recursos', 
      path: '/recursos',
    },
    { name: 'Precios', path: '/precios' },
  ];

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-auto">
        <div className="bg-transparent px-3 py-1.5 flex items-center gap-4">
            <Link 
            to="/" 
            className={`p-1.5 px-3 rounded-full transition-all duration-300 flex items-center gap-2 whitespace-nowrap ${
              location.pathname === '/' 
                ? 'bg-slate-900 text-white shadow-md' 
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Logo size={20} />
          </Link>
    
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div 
                key={link.name} 
                className="relative group/item"
                onMouseEnter={() => (link.items || link.megaMenu) && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link 
                  to={link.path} 
                  className={`px-5 py-2.5 rounded-full text-base lg:text-lg font-sans font-bold transition-all duration-300 flex items-center gap-1.5 whitespace-nowrap ${
                    location.pathname === link.path 
                      ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20' 
                      : 'text-slate-600 hover:text-brand-blue hover:bg-brand-blue/5'
                  }`}
                >
                  {link.name}
                  {(link.items || link.megaMenu) && <ChevronDown size={10} className="opacity-40 group-hover/item:rotate-180 transition-transform group-hover/item:opacity-100" />}
                </Link>

                {(link.items || link.megaMenu) && activeDropdown === link.name && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="absolute top-full left-0 pt-4 w-max max-w-[95vw]"
                  >
                    <div className="bg-white rounded-[32px] p-6 shadow-[0_40px_80px_rgba(0,0,0,0.12)] border border-slate-100 overflow-hidden relative">
                      {link.megaMenu ? (
                        <div className={`grid ${link.megaMenu.categories.length === 1 ? 'grid-cols-1' : 'grid-cols-2'} gap-6 relative z-10`}>
                          {link.megaMenu.categories.map((cat) => (
                            <div key={cat.name || 'default'} className="space-y-3">
                              {cat.name && (
                                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 pb-2 border-b border-slate-100">
                                  {cat.icon}
                                  {cat.name}
                                </div>
                              )}
                              <div className="space-y-1">
                                {cat.items.map((item) => (
                                  <Link 
                                    key={item.name} 
                                    to={item.path} 
                                    className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-50 transition-all group/sub"
                                  >
                                    <div className="w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover/sub:bg-brand-blue group-hover/sub:text-white transition-colors">
                                      {item.icon}
                                    </div>
                                    <span className="text-[12px] font-medium text-slate-600 group-hover/sub:text-slate-900">{item.name}</span>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="space-y-1 relative z-10">
                          {link.items?.map((item, idx) => (
                            <Link 
                              key={item.name} 
                              to="#" 
                              className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-slate-50 transition-all group/sub"
                            >
                              <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                                idx % 2 === 0 ? 'bg-brand-blue/5 text-brand-blue group-hover/sub:bg-brand-blue group-hover/sub:text-white' : 'bg-brand-orange/5 text-brand-orange group-hover/sub:bg-brand-orange group-hover/sub:text-white'
                              }`}>
                                {item.icon}
                              </div>
                              <div>
                                <div className="text-[12px] font-bold text-slate-900">{item.name}</div>
                                <div className="text-[10px] text-slate-400 font-medium leading-tight">{item.desc}</div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
    
          <div className="flex items-center gap-4">
            {/* Language Switcher - Moved to right corner */}
            <div className="hidden sm:flex items-center gap-1 px-1.5 py-1 bg-slate-900/5 backdrop-blur-md rounded-full border border-slate-200/50">
              <button 
                onClick={() => changeLanguage('es')}
                className={`text-[9px] font-black tracking-widest px-2.5 py-1.5 rounded-full transition-all ${i18n.language.startsWith('es') ? 'bg-white text-brand-blue shadow-sm' : 'text-slate-400 hover:text-slate-600 uppercase'}`}
              >
                ES
              </button>
              <button 
                onClick={() => changeLanguage('en')}
                className={`text-[9px] font-black tracking-widest px-2.5 py-1.5 rounded-full transition-all ${i18n.language.startsWith('en') ? 'bg-white text-brand-blue shadow-sm' : 'text-slate-400 hover:text-slate-600 uppercase'}`}
              >
                EN
              </button>
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <Link 
                to="/login" 
                className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-full font-bold text-sm tracking-wide transition-all whitespace-nowrap"
              >
                {t('nav.login')}
              </Link>
              <Link 
                to="/demo" 
                className="px-8 py-2.5 bg-brand-blue text-white rounded-full font-bold text-sm tracking-wide transition-all hover:scale-105 active:scale-95 shadow-xl shadow-brand-blue/20 whitespace-nowrap"
              >
                {t('nav.demo')}
              </Link>
            </div>
            <button className="lg:hidden p-2 text-slate-900 bg-slate-100 rounded-full" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 bg-white z-[60] p-12 flex flex-col justify-between overflow-hidden tech-grid"
          >
            <div className="flex justify-between items-center mb-20">
              <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3">
                 <Logo size={48} />
                 <span className="font-black text-xl tracking-[0.2em] text-slate-900 uppercase">TALENTION</span>
              </Link>
              <button 
                className="p-4 bg-slate-100 rounded-full text-slate-800"
                onClick={() => setIsOpen(false)}
              >
                <X size={32} />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link 
                    to={link.path} 
                    onClick={() => setIsOpen(false)}
                    className={`text-6xl font-black tracking-tighter uppercase transition-all duration-500 hover:tracking-widest ${
                      location.pathname === link.path ? 'text-brand-blue' : 'text-slate-200 hover:text-brand-blue'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="pt-12 border-t border-slate-100">
               <Magnetic strength={0.1}>
                <Link 
                  to="/demo" 
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-slate-900 text-white p-8 rounded-[40px] font-black tracking-widest text-xs flex items-center justify-center gap-4 uppercase"
                >
                  AGENDA UNA DEMO <ArrowUpRight size={24} />
                </Link>
               </Magnetic>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </nav>
    </>
  );
};

const Footer = () => {
  const socialLinks = [
    { Icon: Linkedin, href: '#', label: 'LinkedIn' },
    { Icon: Twitter, href: '#', label: 'Twitter' },
    { Icon: Instagram, href: '#', label: 'Instagram' }
  ];

  return (
    <footer className="relative pt-48 pb-16 overflow-hidden">
      {/* Organic Dark Background using Clip Path */}
      <div 
        className="absolute inset-0 bg-[#0A1121] z-0"
        style={{ 
          clipPath: 'polygon(0 15%, 100% 0, 100% 100%, 0% 100%)' 
        }}
      />
      
      {/* Decorative Gradient Blob */}
      <div className="absolute top-[10%] right-[-5%] w-[400px] h-[400px] bg-brand-blue/10 rounded-full blur-[100px] pointer-events-none z-1" />

      <div className="container-tight relative z-20 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          
          {/* Column 1: Brand */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-3">
              <Logo size={48} />
              <div className="flex flex-col">
                <span className="font-black text-2xl tracking-tighter text-white leading-none uppercase">Talention</span>
                <span className="text-[10px] font-bold tracking-[0.4em] text-brand-blue uppercase">Portal HR</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-sm">
              Simplificamos la gestión de personas con tecnologia avanzada y un diseño centrado en el empleado.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-blue transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Platform */}
          <div>
            <h4 className="text-[10px] font-black tracking-[0.4em] text-brand-blue uppercase mb-8">Plataforma</h4>
            <ul className="space-y-4">
              {['Funcionalidades', 'Seguridad', 'Precios', 'Casos de Éxito'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-slate-400 hover:text-white text-sm font-bold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-[10px] font-black tracking-[0.4em] text-slate-500 uppercase mb-8">Compañía</h4>
            <ul className="space-y-4">
              {['Sobre nosotros', 'Blog', 'Contacto', 'Partners', 'Aviso Legal'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-slate-400 hover:text-white text-sm font-bold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter/CTA */}
          <div className="bg-white/[0.03] backdrop-blur-sm border border-white/10 p-8 rounded-[40px]">
            <h4 className="text-[10px] font-black tracking-[0.4em] text-white/40 uppercase mb-4">¿Preparado?</h4>
            <p className="text-white text-lg font-black tracking-tight mb-6 leading-tight">
              Lleva tu gestión <br /> al siguiente nivel
            </p>
            <Link to="/demo" className="inline-flex items-center gap-2 px-6 py-3 bg-brand-blue text-white rounded-full font-black text-[10px] tracking-widest uppercase hover:bg-white hover:text-slate-900 transition-all shadow-xl">
              Agenda Demo <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-bold tracking-[0.2em] text-slate-600 uppercase">
            © {new Date().getFullYear()} talention hr. todos los derechos reservados.
          </p>
          <div className="flex items-center gap-8">
            <span className="text-[9px] font-black tracking-widest text-slate-600 uppercase">Cloud Enterprise Ready</span>
            <div className="flex gap-1.5 opacity-30">
              {[1, 2, 3].map(i => <div key={i} className="w-1.5 h-1.5 bg-white rounded-full" />)}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden bg-white selection:bg-brand-blue/10">
      {/* Global Theme Lines - Subtly more prominent organic movement */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <svg className="w-full h-full opacity-[0.12]" viewBox="0 0 1440 2400" fill="none" preserveAspectRatio="xMidYMid slice">
          {/* Decorative Flowing Lines - Asymmetrical distribution */}
          <motion.path 
            d="M -100 150 C 300 50, 600 450, 1540 250" 
            stroke="#38b6ff" strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 8, ease: "easeInOut" }}
          />
          <motion.path 
            d="M 1600 400 C 1100 600, 800 200, -200 500" 
            stroke="#ff914d" strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 10, delay: 1, ease: "easeInOut" }}
          />
          <motion.path 
            d="M -50 800 C 400 1000, 1000 700, 1500 900" 
            stroke="#38b6ff" strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 12, delay: 2, ease: "easeInOut" }}
          />
          <motion.path 
            d="M 1550 1300 C 1200 1100, 600 1600, -100 1400" 
            stroke="#ff914d" strokeWidth="1.8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 14, delay: 3, ease: "easeInOut" }}
          />
          <motion.path 
            d="M -150 1800 C 200 1600, 800 2200, 1600 1900" 
            stroke="#38b6ff" strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 16, delay: 4, ease: "easeInOut" }}
          />
          {/* Added more paths for density */}
          <motion.path 
            d="M 1440 2100 C 1100 2000, 500 2400, -100 2200" 
            stroke="#38b6ff" strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 20, delay: 5, ease: "easeInOut" }}
          />
          <motion.path 
            d="M 1400 2200 C 900 2400, 400 2000, 0 2300" 
            stroke="#ff914d" strokeWidth="2.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 18, delay: 5, ease: "easeInOut" }}
          />

          {/* Animated Glow Particles following the paths casually - Cascading scroll effect */}
          <circle r="4" fill="#38b6ff" filter="blur(2px)">
            <animateMotion dur="25s" repeatCount="indefinite" path="M -100 150 C 300 50, 600 450, 1540 250" />
          </circle>
          <circle r="3" fill="#ff914d" filter="blur(1.5px)">
            <animateMotion dur="30s" repeatCount="indefinite" path="M 1600 400 C 1100 600, 800 200, -200 500" />
          </circle>
          <circle r="5" fill="#38b6ff" filter="blur(2.5px)">
            <animateMotion dur="35s" repeatCount="indefinite" path="M -50 800 C 400 1000, 1000 700, 1500 900" />
          </circle>
          <circle r="3" fill="#ff914d" filter="blur(1.5px)">
            <animateMotion dur="40s" repeatCount="indefinite" path="M 1550 1300 C 1200 1100, 600 1600, -100 1400" />
          </circle>
          <circle r="4" fill="#38b6ff" filter="blur(2px)">
            <animateMotion dur="45s" repeatCount="indefinite" path="M -150 1800 C 200 1600, 800 2200, 1600 1900" />
          </circle>
          <circle r="3.5" fill="#ff914d" filter="blur(2px)">
            <animateMotion dur="50s" repeatCount="indefinite" path="M 1400 2200 C 900 2400, 400 2000, 0 2300" />
          </circle>
        </svg>
      </div>

      <NoiseOverlay />
      <Navbar />
      <main className="flex-grow transition-[padding] duration-500 relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
