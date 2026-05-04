import { motion } from 'motion/react';
import { ArrowUpRight, Target, Users, Zap, Shield, Heart, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ContactSection from '../components/ContactSection';
import Magnetic from '../components/Magnetic';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8 }
};

export default function AboutUs() {
  const { t } = useTranslation();

  const values = [
    { icon: <Heart size={32} />, title: "Cercanía", desc: "Escuchamos a cada cliente para ofrecer soluciones que respondan a necesidades reales." },
    { icon: <Zap size={32} />, title: "Innovación útil", desc: "Creemos en la tecnología que simplifica, no en la complejidad innecesaria." },
    { icon: <Shield size={32} />, title: "Confianza", desc: "Trabajamos con compromiso, rigor y vocación de largo plazo." },
    { icon: <Target size={32} />, title: "Mejora continua", desc: "Evolucionamos nuestra plataforma para acompañar el crecimiento de cada organización." },
    { icon: <Users size={32} />, title: "Orientación a las personas", desc: "Ponemos la experiencia del usuario en el centro de cada decisión." },
  ];

  return (
    <div className="bg-white min-h-screen text-slate-900 overflow-hidden">
      {/* Hero Section */}
      <section className="pt-64 pb-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-blue/5 rounded-full blur-[140px] -mr-40 -mt-40 pointer-events-none"></div>
        <div className="container-tight relative z-10 px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-3 px-4 py-2 bg-brand-blue/5 border border-brand-blue/10 rounded-full font-mono text-[10px] tracking-widest text-brand-blue mb-12 uppercase"
          >
            Sobre Nosotros
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl lg:text-7xl xl:text-8xl font-bold mb-10 tracking-tighter leading-[0.95]"
          >
            Tecnología para RR. HH. <br/>
            <span className="serif italic text-brand-orange font-normal">pensada para personas.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="text-xl lg:text-2xl text-slate-500 max-w-4xl font-medium leading-relaxed"
          >
            En TalentionHR creemos que la transformación digital de Recursos Humanos debe hacer la gestión más simple, más cercana y más útil. Por eso desarrollamos soluciones que ayudan a las empresas a conectar mejor con sus equipos y a gestionar sus procesos con mayor eficiencia.
          </motion.p>
        </div>
      </section>

      {/* Visión, Misión y Valores Section */}
      <section className="py-40 bg-slate-50/50 relative">
        <div className="container-tight px-6">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tighter text-slate-900 mb-6">
              Nuestra visión, misión y valores
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-24">
            <motion.div 
              {...fadeIn}
              className="bg-white p-12 rounded-[48px] border border-slate-100 shadow-premium flex flex-col justify-between group hover:border-brand-blue/20 transition-all"
            >
              <div>
                <div className="w-14 h-14 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue mb-8">
                  <Target size={28} />
                </div>
                <h3 className="text-3xl font-bold mb-6 tracking-tight">Misión</h3>
                <p className="text-lg text-slate-500 font-medium leading-relaxed italic">
                  Ayudar a las organizaciones a digitalizar y optimizar su gestión de personas mediante una plataforma intuitiva, escalable y orientada a resultados.
                </p>
              </div>
            </motion.div>

            <motion.div 
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="bg-slate-900 p-12 rounded-[48px] text-white shadow-2xl flex flex-col justify-between relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange opacity-10 rounded-full blur-3xl pointer-events-none group-hover:opacity-20 transition-opacity"></div>
              <div>
                <div className="w-14 h-14 bg-brand-orange rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-brand-orange/20">
                  <Zap size={28} />
                </div>
                <h3 className="text-3xl font-bold mb-6 tracking-tight">Visión</h3>
                <p className="text-lg text-white/70 font-medium leading-relaxed italic">
                  Ser un referente en soluciones de RR. HH. que impulsen una experiencia de empleado más ágil, conectada y humana.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {values.map((v, i) => (
              <motion.div 
                key={i} 
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-slate-100 hover:shadow-lg transition-all"
              >
                <div className="text-brand-blue mb-6">{v.icon}</div>
                <h4 className="text-xl font-bold mb-3 tracking-tight">{v.title}</h4>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Nuestro equipo Section */}
      <section className="py-40 bg-white">
        <div className="container-tight px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-5xl lg:text-6xl font-bold tracking-tighter text-slate-900 mb-8">
                Nuestro <span className="text-brand-blue">equipo</span>
              </h2>
              <p className="text-xl text-slate-500 font-medium leading-relaxed mb-12 italic">
                Detrás de TalentionHR hay un equipo que combina conocimiento tecnológico, visión de negocio y experiencia en gestión de personas. Trabajamos junto a nuestros clientes para entender sus necesidades, acompañar la implantación de la solución y asegurar que la tecnología aporte valor real desde el primer día.
              </p>
              <div className="flex -space-x-4 mb-10">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-16 h-16 rounded-full border-4 border-white overflow-hidden shadow-md">
                    <img src={`https://i.pravatar.cc/150?u=talention-team-${i}`} alt="Team Member" />
                  </div>
                ))}
                <div className="w-16 h-16 rounded-full border-4 border-white bg-slate-100 flex items-center justify-center text-slate-400 font-bold text-sm shadow-md">
                  +12
                </div>
              </div>
            </motion.div>
            <div className="relative">
              <div className="absolute -inset-10 bg-brand-blue/5 rounded-[100px] blur-3xl pointer-events-none opacity-50"></div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="aspect-square relative rounded-[40px] overflow-hidden shadow-premium group"
              >
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2340&auto=format&fit=crop" className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105" alt="Team meeting" />
                <div className="absolute inset-0 bg-brand-blue/10 mix-blend-multiply group-hover:bg-transparent transition-all"></div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Quieres trabajar con nosotros? Section */}
      <section className="py-40 bg-slate-900 text-white relative">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        <div className="container-tight px-6 text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-5xl lg:text-7xl font-bold tracking-tighter mb-8 max-w-4xl mx-auto leading-tight">
              ¿Quieres trabajar <br/> <span className="text-brand-orange serif italic font-normal">con nosotros?</span>
            </h2>
            <p className="text-xl lg:text-2xl text-white/60 max-w-3xl mx-auto font-medium leading-relaxed mb-20 italic">
              Buscamos personas con iniciativa, talento y ganas de construir soluciones que mejoren el día a día de miles de profesionales. Si te motiva la tecnología, la innovación y el impacto en la experiencia del empleado, queremos conocerte.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <Magnetic strength={0.1}>
                <Link to="/trabaja-con-nosotros" className="px-12 py-6 bg-brand-orange text-white rounded-full font-bold text-xs tracking-widest uppercase hover:bg-white hover:text-slate-900 transition-all shadow-xl shadow-brand-orange/20 flex items-center gap-4">
                  Ver oportunidades <ArrowUpRight size={20} />
                </Link>
              </Magnetic>
              <button 
                className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-full font-bold text-xs tracking-widest uppercase hover:bg-white/10 transition-all flex items-center gap-4 group"
              >
                Envíanos tu CV <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}

