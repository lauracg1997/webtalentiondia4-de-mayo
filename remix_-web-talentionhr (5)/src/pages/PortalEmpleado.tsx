import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle as CheckCircle2, 
  Smartphone, 
  Clock, 
  MessageSquare, 
  ArrowUpRight, 
  Layout, 
  Eye, 
  Target,
  Zap,
  ShieldCheck,
  Cpu,
  ChevronLeft,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import Magnetic from '../components/Magnetic';
import PhotoClothesline from '../components/PhotoClothesline';

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" as any }
};

export default function PortalEmpleado() {
  const [activeTab, setActiveTab] = useState(0);

  const showcase = [
    {
      title: "Gestión Operativa",
      desc: "Control total sobre la jornada y el rendimiento individual.",
      img: "https://images.unsplash.com/photo-1551288049-bb1c0044bdc9?q=80&w=2400&auto=format&fit=crop",
      labels: ["OPERATIVA", "REAL-TIME"]
    },
    {
      title: "Cultura Digital",
      desc: "Sincroniza los valores de la empresa con la experiencia del empleado.",
      img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2340&auto=format&fit=crop",
      labels: ["CULTURA", "CONEXIÓN"]
    },
    {
      title: "Eficiencia Estratégica",
      desc: "Transforma datos en decisiones inteligentes para tu equipo.",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
      labels: ["STRATEGY", "INSIGHTS"]
    }
  ];

  return (
    <div className="bg-white min-h-screen text-slate-900">
      {/* Hero Header Overhaul */}
      <section className="pt-64 pb-48 bg-white overflow-hidden relative tech-grid">
        <PhotoClothesline />
        <div className="container-tight relative z-10">
          <div className="flex flex-col lg:flex-row gap-24 items-center">
             <div className="lg:w-1/2">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-3 px-4 py-2 bg-brand-blue/10 rounded-full font-mono text-[10px] tracking-widest text-brand-blue mb-10 uppercase font-black"
                >
                  <Cpu size={14} /> PORTAL DEL EMPLEADO v2.0
                </motion.div>
                <motion.h1 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, ease: "easeOut" as any }}
                  className="text-7xl lg:text-[140px] font-bold mb-12 text-slate-900 tracking-tighter leading-[0.8] uppercase"
                >
                  NÚCLEO <br/> <span className="text-brand-blue italic font-normal lowercase">vital.</span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl text-slate-400 mb-20 leading-relaxed font-light italic max-w-xl"
                >
                  No es solo una herramienta, es el centro de gravedad donde convergen el talento y la tecnología.
                </motion.p>
                <div className="flex gap-4">
                   <button 
                    onClick={() => setActiveTab((prev) => (prev - 1 + showcase.length) % showcase.length)}
                    className="w-16 h-16 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all group"
                  >
                    <ChevronLeft className="group-hover:scale-125 transition-transform" />
                  </button>
                   <button 
                    onClick={() => setActiveTab((prev) => (prev + 1) % showcase.length)}
                    className="w-16 h-16 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all group"
                  >
                    <ChevronRight className="group-hover:scale-125 transition-transform" />
                  </button>
                </div>
             </div>

             <div className="lg:w-1/2 relative group">
                <div className="absolute -inset-10 bg-brand-blue/5 rounded-full blur-[100px] opacity-50 group-hover:opacity-100 transition-opacity duration-1000"></div>
                <div className="relative aspect-[4/5] lg:aspect-[3/4] bg-slate-50 rounded-[80px] p-4 border border-slate-100 shadow-premium overflow-hidden">
                   <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full relative overflow-hidden rounded-[64px]"
                      >
                         <img 
                          src={showcase[activeTab].img} 
                          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-100" 
                          alt="Showcase"
                        />
                        <div className="absolute inset-0 bg-brand-dark/20 mix-blend-overlay"></div>
                        
                        {/* Interactive Floating Indicators */}
                        <div className="absolute inset-0 flex flex-col justify-end p-16">
                           <div className="flex gap-4 mb-8">
                             {showcase[activeTab].labels.map((l, i) => (
                               <span key={i} className="px-5 py-2 bg-white/20 backdrop-blur-xl border border-white/30 rounded-full text-[10px] font-black tracking-widest text-white uppercase">{l}</span>
                             ))}
                           </div>
                           <h3 className="text-4xl font-bold text-white tracking-tighter mb-4 leading-none">{showcase[activeTab].title}</h3>
                           <p className="text-white/60 font-light italic text-sm max-w-xs">{showcase[activeTab].desc}</p>
                        </div>
                      </motion.div>
                   </AnimatePresence>
                </div>
                
                {/* Visual Arrow Decoration */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-blue rounded-full border-[10px] border-white shadow-2xl flex items-center justify-center text-white animate-float z-20">
                    <ArrowUpRight size={48} className="rotate-0 group-hover:rotate-45 transition-transform duration-700" />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Pillars Overhaul with Interactive Previews */}
      <section className="py-56 bg-slate-50 relative tech-grid">
        <div className="container-tight">
          <div className="text-center mb-32">
             <h4 className="micro-label mb-8 text-brand-blue">ARQUITECTURA DE DATOS</h4>
             <h2 className="text-6xl lg:text-[110px] font-bold tracking-tighter text-slate-900 leading-[0.8] uppercase mb-12">
                GESTIÓN <br/> <span className="text-brand-blue italic font-normal lowercase">transparente.</span>
             </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {[
              { 
                title: "Personal", 
                desc: "Gestión autónoma del talento individual. Libertad operativa total.", 
                icon: <CheckCircle2 size={32} />,
                img: "https://images.unsplash.com/photo-1551288049-bb1c0044bdc9?q=80&w=2400&auto=format&fit=crop"
              },
              { 
                title: "Tactical", 
                desc: "Visibilidad y control para líderes de equipo. Sincronía en tiempo real.", 
                icon: <Eye size={32} />,
                img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"
              },
              { 
                title: "Strategic", 
                desc: "Analítica industrial del capital humano. Decisiones basadas en datos.", 
                icon: <Target size={32} />,
                img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2340&auto=format&fit=crop"
              }
            ].map((tier, i) => (
              <motion.div 
                key={i} 
                {...fadeIn} 
                className="group relative h-[600px] rounded-[64px] overflow-hidden border border-slate-100 shadow-premium cursor-pointer"
              >
                {/* Background Image - Transparent on default, reveals on hover */}
                <div className="absolute inset-0 z-0">
                   <img 
                    src={tier.img} 
                    className="w-full h-full object-cover grayscale opacity-0 group-hover:opacity-40 group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100" 
                    alt={tier.title}
                  />
                   <div className="absolute inset-0 bg-white group-hover:bg-brand-dark/20 transition-colors duration-1000"></div>
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 h-full p-16 flex flex-col justify-between">
                   <div>
                      <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-12 group-hover:bg-brand-blue transition-all duration-700 shadow-sm border border-slate-100 text-brand-blue group-hover:text-white group-hover:scale-110 group-hover:-rotate-6">
                        {tier.icon}
                      </div>
                      <h3 className="text-5xl font-bold mb-8 tracking-tighter text-slate-900 group-hover:text-white transition-colors">{tier.title}</h3>
                      <p className="text-slate-400 text-lg font-light leading-relaxed italic group-hover:text-white/60 transition-colors">{tier.desc}</p>
                   </div>

                   <Link to="/demo" className="opacity-0 group-hover:opacity-100 translate-y-10 group-hover:translate-y-0 transition-all duration-700">
                      <Magnetic strength={0.2}>
                         <div className="px-10 py-6 bg-white text-slate-900 rounded-3xl font-black text-[10px] tracking-widest uppercase flex items-center justify-center gap-4 shadow-2xl">
                            INICIAR DEMO <ArrowUpRight size={18} className="text-brand-blue" />
                         </div>
                      </Magnetic>
                   </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Action Section Modern Overhaul */}
      <section className="py-56 bg-brand-dark text-white relative overflow-hidden tech-grid shadow-inner-glow">
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-brand-blue/5 to-transparent"></div>
        <div className="container-tight relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-32">
            <div className="lg:w-1/2">
              <h4 className="micro-label mb-10 text-brand-blue">CALL TO ACTION</h4>
              <h2 className="text-6xl lg:text-9xl font-bold tracking-tighter text-white leading-[0.85] mb-12 uppercase">
                Domina tu <br/> <span className="text-brand-blue italic font-normal">entorno.</span>
              </h2>
              <p className="text-2xl text-white/40 mb-16 leading-relaxed font-light italic max-w-lg">
                La digitalización de RR. HH. comienza aquí. Implementa la tecnología que tu equipo merece.
              </p>
              <div className="flex flex-col sm:flex-row gap-8">
                <Magnetic strength={0.2}>
                  <Link to="/demo" className="px-16 py-8 bg-brand-blue text-white rounded-[40px] font-black text-[11px] tracking-widest uppercase hover:bg-[#2ea0e6] transition-all shadow-2xl shadow-brand-blue/20 inline-flex items-center gap-6 group">
                     DESPLEGAR AHORA <ArrowUpRight size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </Magnetic>
              </div>
            </div>
            <div className="lg:w-1/2 relative group">
               <div className="w-full aspect-square bg-white/5 rounded-[80px] flex items-center justify-center border border-white/10 relative overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 bg-brand-blue/10 rounded-full animate-slow-spin"></div>
                  <Cpu size={200} className="text-brand-blue opacity-10 scale-150 rotate-12 group-hover:rotate-45 transition-transform duration-1000" />
                  
                  {/* Floating Icons Decor */}
                  <motion.div animate={{ y: [0, -40, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute top-20 right-20 w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex items-center justify-center text-brand-blue">
                     <Zap size={24} />
                  </motion.div>
                  <motion.div animate={{ y: [0, 40, 0] }} transition={{ duration: 7, repeat: Infinity, delay: 1 }} className="absolute bottom-20 left-20 w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex items-center justify-center text-brand-blue">
                     <ShieldCheck size={24} />
                  </motion.div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
