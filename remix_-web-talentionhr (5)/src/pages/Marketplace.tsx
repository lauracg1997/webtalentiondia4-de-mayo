import { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Check, X, ArrowUpDown, Calendar, User, Clock, Filter, Search } from 'lucide-react';
import confetti from 'canvas-confetti';
import ContactSection from '../components/ContactSection';

const swapRequests = [
  {
    id: 1,
    employee: "Alex Rivera",
    role: "Senior Architect",
    avatar: "https://i.pravatar.cc/150?u=alex",
    offerType: "OPCIONAL",
    dates: {
      from: "12 MAY",
      to: "15 MAY"
    },
    status: "PENDIENTE",
    reason: "Cambio por evento familiar en Valencia.",
    color: "bg-blue-500"
  },
  {
    id: 2,
    employee: "Sarah Chen",
    role: "Lead Developer",
    avatar: "https://i.pravatar.cc/150?u=sarah",
    offerType: "URGENTE",
    dates: {
      from: "20 MAY",
      to: "21 MAY"
    },
    status: "PENDIENTE",
    reason: "Necesito swap para cita médica especialista.",
    color: "bg-rose-500"
  },
  {
    id: 3,
    employee: "Marc Soler",
    role: "UI Designer",
    avatar: "https://i.pravatar.cc/150?u=marc",
    offerType: "OPCIONAL",
    dates: {
      from: "01 JUN",
      to: "05 JUN"
    },
    status: "PENDIENTE",
    reason: "Paso de turno de mañana a tarde.",
    color: "bg-amber-500"
  },
  {
    id: 4,
    employee: "Elena Bosch",
    role: "HR Manager",
    avatar: "https://i.pravatar.cc/150?u=elena",
    offerType: "INTERCAMBIO",
    dates: {
      from: "10 JUN",
      to: "12 JUN"
    },
    status: "PENDIENTE",
    reason: "Busco relevo para puente de Junio.",
    color: "bg-emerald-500"
  },
  {
    id: 5,
    employee: "Daniel Grau",
    role: "DevOps Engineer",
    avatar: "https://i.pravatar.cc/150?u=daniel",
    offerType: "OPCIONAL",
    dates: {
      from: "15 JUN",
      to: "16 JUN"
    },
    status: "PENDIENTE",
    reason: "Cambio de jornada por formación externa.",
    color: "bg-indigo-500"
  },
  {
    id: 6,
    employee: "Carla Sans",
    role: "Product Owner",
    avatar: "https://i.pravatar.cc/150?u=carla",
    offerType: "URGENTE",
    dates: {
      from: "22 JUN",
      to: "23 JUN"
    },
    status: "PENDIENTE",
    reason: "Imprevisto logístico doméstico.",
    color: "bg-orange-500"
  }
];

const RequestCard = ({ request, onAccept, onDeny }: any) => {
  const [localStatus, setLocalStatus] = useState(request.status);

  const handleAction = (status: string) => {
    setLocalStatus(status);
    if (status === 'APROBADO') {
      onAccept();
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#38b6ff', '#00d1c1', '#ffffff']
      });
    } else {
      onDeny();
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative overflow-hidden bg-white border border-slate-100 rounded-[32px] p-8 shadow-sm hover:shadow-xl transition-all duration-500 group ${
        localStatus === 'APROBADO' ? 'border-emerald-200 bg-emerald-50/10' : 
        localStatus === 'DENEGADO' ? 'border-rose-100 bg-rose-50/10 opacity-60' : ''
      }`}
    >
      <div className={`absolute top-0 right-0 w-32 h-32 opacity-10 blur-3xl rounded-full -mr-16 -mt-16 transition-all duration-700 group-hover:scale-150 ${request.color}`}></div>
      
      <div className="flex justify-between items-start mb-8 relative z-10">
        <div className="flex items-center gap-4">
          <div className="relative w-14 h-14">
            <img src={request.avatar} alt={request.employee} className="w-full h-full rounded-2xl object-cover border-2 border-white shadow-md" />
            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${request.color}`}></div>
          </div>
          <div>
            <h4 className="text-lg font-bold text-text-main tracking-tight leading-none mb-1">{request.employee}</h4>
            <span className="text-[9px] font-bold tracking-widest text-slate-400 uppercase">{request.role}</span>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-[8px] font-black tracking-widest uppercase ${
          request.offerType === 'URGENTE' ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-500'
        }`}>
          {request.offerType}
        </div>
      </div>

      <div className="bg-slate-50 rounded-2xl p-6 mb-8 relative z-10 border border-slate-100 flex items-center justify-between group-hover:bg-white transition-colors">
        <div className="text-center">
          <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-2">DESDE</span>
          <span className="text-xl font-bold text-text-main tracking-tighter">{request.dates.from}</span>
        </div>
        <div className="h-px bg-slate-200 flex-grow mx-6 relative">
          <ArrowUpDown size={12} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-brand-blue" />
        </div>
        <div className="text-center">
          <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-2">HASTA</span>
          <span className="text-xl font-bold text-text-main tracking-tighter">{request.dates.to}</span>
        </div>
      </div>

      <p className="text-xs text-text-muted font-light leading-relaxed mb-10 italic serif">
        "{request.reason}"
      </p>

      {localStatus === 'PENDIENTE' ? (
        <div className="grid grid-cols-2 gap-4 relative z-10">
          <button
            onClick={() => handleAction('DENEGADO')}
            className="flex items-center justify-center gap-2 py-4 bg-slate-100 text-slate-500 rounded-xl font-bold text-[9px] tracking-widest hover:bg-rose-100 hover:text-rose-600 transition-all uppercase"
          >
            <X size={14} /> DENEGAR
          </button>
          <button
            onClick={() => handleAction('APROBADO')}
            className="flex items-center justify-center gap-2 py-4 bg-brand-blue text-white rounded-xl font-bold text-[9px] tracking-widest hover:bg-brand-blue/90 transition-all uppercase shadow-lg shadow-brand-blue/10"
          >
            <Check size={14} /> APROBAR
          </button>
        </div>
      ) : (
        <div className={`text-center py-4 rounded-xl font-bold text-[9px] tracking-widest uppercase flex items-center justify-center gap-2 ${
          localStatus === 'APROBADO' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-500'
        }`}>
          {localStatus === 'APROBADO' ? <Check size={14} /> : <X size={14} />}
          {localStatus}
        </div>
      )}
    </motion.div>
  );
};

export default function Marketplace() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div className="bg-white min-h-screen relative overflow-hidden">
      {/* Background Parallax Elements */}
      <motion.div style={{ y: y1 }} className="absolute top-1/4 right-[10%] w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-[120px] pointer-events-none" />
      <motion.div style={{ y: y2 }} className="absolute bottom-1/4 left-[5%] w-[400px] h-[400px] bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Hero Section */}
      <section className="pt-48 pb-24 bg-white relative z-10">
        <div className="container-tight text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-4 py-2 border border-slate-100 rounded-full font-mono text-[9px] tracking-widest text-brand-blue mb-10 uppercase bg-slate-50"
          >
            <ArrowUpDown size={12} /> MERCADO DE TURNOS ACTIVO
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl lg:text-[100px] font-bold mb-8 text-slate-900 tracking-tighter leading-[0.85]"
          >
            Cambios <span className="serif italic text-brand-blue font-normal">Propuestos.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed serif italic"
          >
            Gestiona las solicitudes de swap de tu equipo con un solo clic. Un sistema de intercambio autónomo diseñado para la flexibilidad organizacional.
          </motion.p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-8 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 lg:top-[0px] z-30">
        <div className="container-tight">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-8 text-[9px] font-black tracking-[0.3em] text-slate-300 uppercase">
              <button className="text-brand-blue border-b-2 border-brand-blue pb-1">TODOS [24]</button>
              <button className="hover:text-slate-900 transition-colors">PENDIENTES [6]</button>
              <button className="hover:text-slate-900 transition-colors">HISTORIAL</button>
            </div>
            
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative flex-grow md:w-64">
                <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" />
                <input 
                  type="text" 
                  placeholder="FILTRAR POR NOMBRE..." 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-10 pr-6 py-3 text-[9px] font-bold tracking-widest outline-none focus:border-brand-blue transition-all"
                />
              </div>
              <button className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-brand-blue transition-all shadow-sm">
                <Filter size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Content */}
      <section className="section-padding relative z-10">
        <div className="container-tight">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {swapRequests.map((req, i) => (
              <RequestCard 
                key={req.id} 
                request={req} 
                onAccept={() => console.log('Aceptado', req.id)}
                onDeny={() => console.log('Denegado', req.id)}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-24 p-16 rounded-[64px] border border-slate-100 bg-white text-center shadow-sm"
          >
            <h3 className="text-2xl font-bold mb-6 text-text-main">¿Sin nuevas solicitudes?</h3>
            <p className="text-sm text-text-muted font-light max-w-sm mx-auto mb-10 leading-relaxed italic serif">
              El motor de swap está configurado para refrescar automáticamente la base de datos cada 60 segundos.
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[9px] font-bold tracking-[0.4em] text-slate-300 uppercase">STREAMING DE DATOS ACTIVO</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Footer */}
      <section className="py-24 border-t border-slate-100 bg-white">
        <div className="container-tight">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <div className="text-3xl font-bold text-text-main mb-2 tracking-tighter">89%</div>
              <div className="text-[9px] font-bold tracking-widest text-slate-400 uppercase">RESOLUCIÓN AUTÓNOMA</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-text-main mb-2 tracking-tighter">12m</div>
              <div className="text-[9px] font-bold tracking-widest text-slate-400 uppercase">TIEMPO MEDIO DE SWAP</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-text-main mb-2 tracking-tighter">142</div>
              <div className="text-[9px] font-bold tracking-widest text-slate-400 uppercase">CAMBIOS ESTE MES</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-text-main mb-2 tracking-tighter">0%</div>
              <div className="text-[9px] font-bold tracking-widest text-slate-400 uppercase">ERROR DE INTEGRACIÓN</div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
