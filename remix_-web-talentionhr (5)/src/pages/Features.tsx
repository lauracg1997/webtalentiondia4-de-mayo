import { motion } from 'motion/react';
import { 
  Users, 
  Calendar, 
  Clock, 
  FileText, 
  ShieldCheck, 
  Zap, 
  ArrowRight,
  LayoutDashboard,
  Smartphone,
  BarChart3,
  Search,
  Bell
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
};

export default function Features() {
  const allFeatures = [
    { icon: <Users />, t: "Portal del Empleado", d: "Espacio centralizado para perfiles, beneficios y documentos personales." },
    { icon: <Calendar />, t: "Gestión de Ausencias", d: "Flujos de aprobación automatizados para vacaciones y permisos médicos." },
    { icon: <Clock />, t: "Control Horario", d: "Fichaje multiplataforma conforme a la normativa legal (Ley de Control Horario)." },
    { icon: <FileText />, t: "Gestión Documental", d: "Almacenamiento de nóminas, contratos y certificados con firma digital." },
    { icon: <BarChart3 />, t: "Informes de RR. HH.", d: "Dashboards en tiempo real sobre rotación, diversidad y costes salariales." },
    { icon: <Zap />, t: "Firma Electrónica", d: "Envía y firma documentos legalmente vinculantes sin salir de la plataforma." },
    { icon: <LayoutDashboard />, t: "Visualizador de Organigrama", d: "Explora la estructura de tu organización de forma dinámica y visual." },
    { icon: <Smartphone />, t: "App Móvil Nativa", d: "Toda la potencia de TalentionHR en la palma de la mano de tus empleados." },
    { icon: <Search />, t: "Buscador de Talento", d: "Encuentra habilidades y expertos internos rápidamente con nuestro motor de búsqueda." },
    { icon: <Bell />, t: "Comunicación Interna", d: "Notificaciones push y anuncios segmentados para mantener a todos informados." },
    { icon: <ShieldCheck />, t: "Seguridad y Roles", d: "Permisos granulares para asegurar que cada uno vea solo lo que necesita." },
    { icon: <Clock />, t: "Histórico de Cambios", d: "Auditoría completa de cada modificación realizada en el sistema." }
  ];

  return (
    <div className="bg-white min-h-screen text-slate-900">
      {/* Hero */}
      <section className="pt-40 pb-20 bg-white">
        <div className="container-tight">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-3 px-4 py-2 bg-brand-blue/10 rounded-full font-mono text-[9px] tracking-widest text-brand-blue mb-10 uppercase"
            >
              INFRAESTRUCTURA PREMIUM
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl lg:text-[100px] font-bold text-slate-900 mb-8 tracking-tighter leading-[0.85]"
            >
              Potencia de <br/>
              <span className="text-brand-blue serif italic font-normal">Nivel Corporativo.</span>
            </motion.h1>
            <p className="text-xl text-slate-400 max-w-2xl font-light leading-relaxed serif italic">
              Explora las capacidades tácticas que convertirán tu departamento de RR. HH. en un centro de excelencia operativa.
            </p>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 bg-slate-50 relative">
        <div className="absolute top-0 left-0 right-0 h-32 bg-linear-to-b from-white to-transparent"></div>
        <div className="container-tight">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {allFeatures.map((f, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.05 }}
                className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 group"
              >
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-brand-blue group-hover:text-white transition-all duration-500">
                  {f.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight leading-none">{f.t}</h3>
                <p className="text-slate-400 leading-relaxed text-sm font-light">{f.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Highlight */}
      <section className="py-40 bg-white">
        <div className="container-tight">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="absolute -left-10 top-0 bottom-0 w-24 bg-brand-blue/10 rounded-r-[60px] -z-10"></div>
              <h2 className="text-5xl font-bold mb-8 text-slate-900 tracking-tighter">Integraciones <br/><span className="text-brand-blue serif italic font-normal">sin fricciones.</span></h2>
              <p className="text-lg text-slate-400 mb-12 leading-relaxed font-light">
                TalentionHR no es una isla. Se conecta con las herramientas que ya utilizas para que los datos fluyan donde se necesitan.
              </p>
              <div className="flex flex-wrap gap-4">
                {["Slack", "Google Workspace", "Microsoft 365", "Zoom", "Sage", "A3 Innuva"].map((brand) => (
                  <div key={brand} className="px-6 py-3 bg-white border border-slate-100 rounded-2xl font-black text-slate-300 text-[10px] tracking-widest uppercase hover:text-brand-blue hover:border-brand-blue transition-all cursor-default">
                    {brand}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative lg:pl-12">
               <div className="bg-slate-50 rounded-[80px] aspect-square flex items-center justify-center border border-slate-100 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-brand-blue opacity-0 group-hover:opacity-5 transition-opacity duration-1000"></div>
                  <div className="w-48 h-48 bg-white rounded-full shadow-2xl flex items-center justify-center relative z-10 border border-slate-50">
                     <Zap className="text-brand-blue" size={64} />
                  </div>
                  {/* Decorative Elements */}
                  <div className="absolute top-10 right-10 w-4 h-4 bg-brand-blue rounded-full"></div>
                  <div className="absolute bottom-20 left-10 w-2 h-2 bg-slate-200 rounded-full"></div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
