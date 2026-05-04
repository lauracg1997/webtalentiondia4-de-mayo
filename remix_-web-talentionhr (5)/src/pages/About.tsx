import { motion } from 'motion/react';
import { Target, Lightbulb, Heart, Zap, Send, Smile, Globe, ArrowUpRight, Cpu, Shield, Activity, ArrowRight } from 'lucide-react';
import Magnetic from '../components/Magnetic';
import ContactSection from '../components/ContactSection';

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" as any }
};

export default function About() {
  const values = [
    { icon: <Smile size={32} />, title: "Cercanía", desc: "Escuchamos a cada cliente para ofrecer soluciones que respondan a necesidades reales." },
    { icon: <Zap size={32} />, title: "Innovación útil", desc: "Creemos en la tecnología que simplifica, no en la complejidad necesaria." },
    { icon: <Shield size={32} />, title: "Confianza", desc: "Trabajamos con compromiso, rigor y vocación de largo plazo." },
    { icon: <Activity size={32} />, title: "Mejora continua", desc: "Evolucionamos nuestra plataforma para acompañar el crecimiento de cada organización." },
    { icon: <Heart size={32} />, title: "Orientación a las personas", desc: "Ponemos la experiencia del usuario en el centro de cada decisión." },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="pt-56 pb-40 border-b border-slate-100 bg-white relative overflow-hidden tech-grid">
        <div className="container-tight relative z-10">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="micro-label mb-10 text-brand-blue"
              >
                UNIDAD DE PROPÓSITO
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-7xl lg:text-[110px] font-bold mb-14 text-slate-900 tracking-tighter leading-[0.8] uppercase"
              >
                HUMAN <br/>
                <span className="text-brand-blue italic font-normal lowercase">Engineering.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="text-2xl text-slate-400 leading-relaxed font-light italic max-w-xl"
              >
                En TalentionHR no solo construimos software; diseñamos ecosistemas donde la eficiencia tecnológica y la empatía humana operan en perfecta sincronía.
              </motion.p>
            </div>
            
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="aspect-square bg-slate-50 rounded-[80px] border border-slate-100 flex items-center justify-center relative overflow-hidden shadow-premium group"
            >
               <div className="absolute inset-0 bg-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
               <Cpu size={200} className="text-brand-blue opacity-10 group-hover:rotate-45 transition-transform duration-1000 scale-125" />
               <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-3xl border border-slate-100 flex items-center justify-center text-brand-blue shadow-xl animate-float">
                  <Shield size={32} />
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-40 bg-slate-50 tech-grid">
        <div className="container-tight">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div 
              {...fadeIn}
              className="bg-slate-900 p-20 rounded-[64px] text-white shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue opacity-10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:opacity-20 transition-opacity duration-1000"></div>
              <h2 className="micro-label text-brand-blue mb-10">MISIÓN OPERATIVA</h2>
              <p className="text-4xl lg:text-5xl leading-[0.95] tracking-tighter font-bold uppercase mb-8">
                Ayudamos a las <br/> organizaciones a <span className="text-brand-blue italic font-normal lowercase">evolucionar.</span>
              </p>
              <p className="text-white/40 font-light italic leading-relaxed text-lg max-w-sm">
                 Digitalización profunda y optimización del capital humano mediante arquitectura intuitiva.
              </p>
            </motion.div>

            <motion.div 
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="bg-white border border-slate-100 p-20 rounded-[64px] text-slate-900 shadow-premium relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue opacity-5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:opacity-10 transition-opacity duration-1000"></div>
              <h2 className="micro-label text-brand-blue mb-10">VISIÓN SISTÉMICA</h2>
              <p className="text-4xl lg:text-5xl leading-[0.95] tracking-tighter font-bold uppercase mb-8 text-slate-900">
                Ser el núcleo de <br/> la <span className="text-brand-blue italic font-normal lowercase">conexión humana.</span>
              </p>
              <p className="text-slate-400 font-light italic leading-relaxed text-lg max-w-sm">
                 Referente global en experiencias de talento conectadas, ágiles y profundamente humanas.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-56 bg-brand-dark text-white relative tech-grid shadow-inner-glow">
        <div className="container-tight">
          <div className="text-center max-w-3xl mx-auto mb-32">
            <h4 className="micro-label text-brand-blue mb-10">VALORES ESTRUCTURALES</h4>
            <h2 className="text-6xl lg:text-[100px] font-bold tracking-tighter leading-[0.8] uppercase mb-12">ADN <br/> <span className="text-brand-blue italic font-normal lowercase">Talention.</span></h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {values.map((v, i) => (
              <motion.div 
                key={i} 
                {...fadeIn} 
                transition={{ delay: i * 0.1 }}
                className="p-12 rounded-[56px] bg-white/5 border border-white/10 hover:border-brand-blue/40 transition-all duration-700 group shadow-premium"
              >
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-brand-blue mb-12 border border-white/10 group-hover:bg-brand-blue group-hover:text-white transition-all duration-700 scale-110">
                  {v.icon}
                </div>
                <h4 className="text-3xl font-bold mb-6 tracking-tight uppercase">{v.title}</h4>
                <p className="text-lg font-light text-white/30 leading-relaxed italic">{v.desc}</p>
                <div className="mt-10 opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0">
                   <ArrowRight size={24} className="text-brand-blue" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-56 bg-white tech-grid">
        <div className="container-tight">
          <div className="grid lg:grid-cols-2 gap-32 items-center">
            <div>
              <h4 className="micro-label mb-10 text-brand-blue">CAPACIDAD HUMANA</h4>
              <h2 className="text-6xl lg:text-[100px] font-bold tracking-tighter leading-[0.8] uppercase mb-14 text-slate-900">
                NUESTRO <br/>
                <span className="text-brand-blue italic font-normal lowercase">equipo.</span>
              </h2>
              <p className="text-2xl text-slate-400 font-light leading-relaxed mb-14 italic max-w-xl">
                Detrás de TalentionHR hay un equipo que combina ingeniería tecnológica con visión antropológica del talento.
              </p>
              <Magnetic strength={0.2}>
                 <button className="px-12 py-6 bg-slate-900 text-white rounded-3xl font-black text-[11px] tracking-widest uppercase hover:bg-brand-blue transition-all shadow-2xl flex items-center gap-6">
                    CONOCE LA HISTORIA <ArrowUpRight size={20} />
                 </button>
              </Magnetic>
            </div>
            
            <div className="grid grid-cols-2 gap-8 relative">
               <div className="absolute -inset-10 bg-brand-blue/5 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
              {[1, 2, 3, 4].map((m) => (
                <div key={m} className={`aspect-square rounded-[48px] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 border border-slate-100 group shadow-premium ${m % 2 === 0 ? 'translate-y-12' : ''}`}>
                   <img src={`https://i.pravatar.cc/800?u=talention-team-${m}`} alt="Team member" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Work with us */}
      <section className="py-56 bg-slate-50 border-t border-slate-100 tech-grid">
        <div className="container-tight text-center relative">
           <h4 className="micro-label mb-10 text-brand-blue uppercase">TALENTO EXTERNO</h4>
           <h2 className="text-6xl lg:text-[100px] font-bold tracking-tighter text-slate-900 mb-14 uppercase leading-[0.8]">¿Quieres <br/><span className="text-brand-blue italic font-normal lowercase">evolucionar</span> con nosotros?</h2>
           <p className="text-2xl text-slate-400 font-light leading-relaxed max-w-2xl mx-auto mb-20 italic">
             Buscamos ingenieros de personas con iniciativa y visión disruptiva. Si te motiva el impacto a escala, queremos conocerte.
           </p>
           <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <Magnetic strength={0.1}>
                <button className="px-16 py-8 bg-brand-blue text-white rounded-[40px] font-black text-[11px] tracking-widest uppercase hover:bg-[#2ea0e6] transition-all shadow-2xl shadow-brand-blue/20 flex items-center gap-6">
                  OPORTUNIDADES <ArrowRight size={20} />
                </button>
              </Magnetic>
              <button className="px-12 py-6 border border-slate-200 text-slate-400 hover:text-slate-900 rounded-[40px] font-black text-[11px] tracking-widest uppercase hover:bg-white transition-all flex items-center gap-6">
                ENVÍANOS TU CV <Send size={20} />
              </button>
           </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
