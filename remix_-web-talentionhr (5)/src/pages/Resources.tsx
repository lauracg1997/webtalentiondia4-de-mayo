import { motion } from 'motion/react';
import { BookOpen, Play, Video, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import ContactSection from '../components/ContactSection';

export default function Resources() {
  const categories = [
    { name: 'Todos los recursos', icon: <BookOpen size={18} /> },
    { name: 'Casos de éxito', icon: <CheckCircle size={18} /> },
    { name: 'Challenge', icon: <CheckCircle size={18} /> },
    { name: 'Demos', icon: <Video size={18} /> },
    { name: 'Guías y Plantillas', icon: <FileText size={18} /> },
    { name: 'Webinars', icon: <Play size={18} /> },
  ];

  const featured = [
    { title: "Talento, cultura y tecnología: los grandes desafíos de RRHH en 2026", type: "WEBINAR" },
    { title: "Comunidad de Sesame", type: "DEMO" },
    { title: "50 acciones prácticas para transformar tu comunicación interna", type: "GUIDE" },
    { title: "Cómo construir un plan de Comunicación interna", type: "GUIDE" },
  ];

  return (
    <div className="bg-white min-h-screen text-slate-900 pt-24">
      {/* Hero */}
      <section className="relative px-6 py-24 text-white overflow-hidden rounded-[40px] mx-4 mb-20 shadow-2xl">
        <div className="absolute inset-0 bg-slate-900 z-0">
          <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=2000" alt="Recursos RRHH" className="w-full h-full object-cover opacity-60"/>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-transparent"></div>
        </div>
        <div className="container-tight relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-7xl font-bold mb-6 tracking-tighter"
          >
            Centro de recursos
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.2 } }}
            className="text-xl text-slate-200 mb-12 max-w-xl font-light"
          >
            Acceso exclusivo a material educativo descargable para profesionales de RRHH
          </motion.p>
          
          <div className="flex flex-nowrap gap-3 overflow-x-auto pb-4 whitespace-nowrap">
            {categories.map((cat, i) => (
              <button 
                key={cat.name}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all ${
                  i === 0 ? 'bg-indigo-900 text-white shadow-lg' : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="container-tight pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((item, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">{item.title}</h3>
              </div>
              <div className="mt-8 px-4 py-2 bg-slate-100 rounded-xl w-max text-[10px] font-bold text-slate-600 tracking-wider">
                {item.type}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
