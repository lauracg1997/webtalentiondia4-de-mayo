import { motion } from 'motion/react';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <div className="bg-white min-h-screen text-slate-900">
      <section className="pt-48 pb-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-[120px] -ml-32 -mt-32"></div>
        <div className="container-tight text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-4 py-2 bg-brand-blue/10 rounded-full font-mono text-[9px] tracking-widest text-brand-blue mb-10 uppercase"
          >
            SOPORTE Y ATENCIÓN
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl lg:text-[100px] font-bold mb-12 tracking-tighter leading-[0.85]"
          >
            Cuéntanos qué <br/>
            <span className="serif italic text-brand-blue font-normal text-[0.8em]">necesita tu organización.</span>
          </motion.h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed serif italic">
            Estamos aquí para ayudarte a simplificar procesos, ahorrar tiempo y ofrecer una mejor experiencia a tus empleados.
          </p>
        </div>
      </section>

      <section className="py-24 bg-slate-50 relative">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-transparent"></div>
        <div className="container-tight">
          <div className="max-w-4xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
