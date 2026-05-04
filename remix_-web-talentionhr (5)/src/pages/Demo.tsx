import { motion } from 'motion/react';
import { Video, Calendar as CalendarIcon, Clock, ArrowUpRight, CheckCircle as CheckCircle2 } from 'lucide-react';
import ContactSection from '../components/ContactSection';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8 }
};

export default function Demo() {
  const points = [
    "Cómo se adapta TalentionHR a tu organización",
    "Qué funcionalidades encajan mejor con tus procesos",
    "Cómo mejorar la autogestión del empleado",
    "Qué modalidad puede ajustarse mejor a tu empresa",
    "Qué pasos seguir para una implantación ágil"
  ];

  return (
    <div className="bg-white min-h-screen text-slate-900">
      {/* Hero Section */}
      <section className="pt-48 pb-32 bg-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-[120px] -mr-32 -mt-32"></div>
        <div className="container-tight relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-4 py-2 bg-brand-blue/10 rounded-full font-mono text-[9px] tracking-widest text-brand-blue mb-10 uppercase"
          >
            <div className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-ping"></div>
            AGENDA UNA SESIÓN
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl lg:text-[100px] mb-12 text-slate-900 tracking-tighter leading-[0.85]"
          >
            Agenda una demo <br/>
            <span className="serif italic text-brand-blue font-normal">de TalentionHR.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed serif italic"
          >
            Descubre cómo funciona nuestro portal del empleado y conoce de primera mano cómo puede ayudarte a automatizar procesos y ganar eficiencia.
          </motion.p>
        </div>
      </section>

      {/* Demo Main Content */}
      <section className="py-24 bg-slate-50 relative">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-transparent"></div>
        <div className="container-tight">
          <div className="grid lg:grid-cols-2 gap-24 items-start">
            <div className="space-y-8">
              <h4 className="micro-label mb-12 text-brand-blue">En la demo podrás ver</h4>
              <div className="space-y-4">
                {points.map((point, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-6 p-8 rounded-[48px] bg-white border border-slate-100 hover:border-brand-blue transition-all group shadow-sm"
                  >
                    <div className="w-12 h-12 shrink-0 bg-slate-50 border border-slate-100 text-brand-blue rounded-2xl flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-all duration-500">
                      <CheckCircle2 size={20} />
                    </div>
                    <p className="text-lg font-light text-slate-400 leading-snug group-hover:text-slate-900 transition-colors py-1">{point}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="lg:sticky lg:top-24">
              <motion.div 
                {...fadeIn}
                className="bg-white rounded-[80px] border border-slate-100 p-12 lg:p-20 text-center relative overflow-hidden shadow-2xl shadow-slate-200/50"
              >
                <div className="relative z-10">
                  <div className="w-24 h-24 bg-slate-50 border border-slate-100 text-slate-300 rounded-[40px] flex items-center justify-center mx-auto mb-12">
                    <CalendarIcon size={48} className="text-brand-blue" />
                  </div>
                  <h3 className="text-4xl font-bold mb-6 tracking-tighter text-slate-900">Reserva tu espacio</h3>
                  <p className="text-slate-400 mb-12 text-sm font-light max-w-xs mx-auto leading-relaxed italic serif">Elige el día y la hora que mejor te encajen y reserva tu videollamada directamente desde nuestro calendario.</p>
                  
                  <div className="p-12 rounded-[56px] bg-slate-50 border border-slate-100 space-y-10 group hover:border-brand-blue transition-all duration-500">
                    <div className="text-[9px] font-black tracking-[0.4em] text-slate-200 uppercase">CALENDARIO ACTIVO</div>
                    <button className="w-full py-6 bg-slate-900 text-white rounded-3xl font-black text-[10px] tracking-widest uppercase hover:bg-brand-blue transition-all shadow-xl shadow-slate-900/10 flex items-center justify-center gap-4">
                      RESERVAR VIDEOLLAMADA <ArrowUpRight size={18} />
                    </button>
                    <div className="flex items-center justify-center gap-8 pt-4">
                      <div className="flex items-center gap-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                         <Clock size={16} className="text-brand-blue" /> 30 MIN
                      </div>
                      <div className="flex items-center gap-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                         <Video size={16} className="text-brand-blue" /> VIRTUAL
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
