import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import ContactSection from '../components/ContactSection';

const pricingPlans = [
  {
    name: "Time",
    price: "2€",
    minBilling: "Facturación mínima de 15€ al mes.",
    features: [
      "Control horario",
      "Informes y estadísticas",
      "Avisos personalizados"
    ]
  },
  {
    name: "Starter",
    price: "3€",
    minBilling: "Facturación mínima de 50€ al mes.",
    popular: true,
    featuresHeader: "Todo lo incluido en Time y...",
    features: [
      "Gestión de turnos y horarios",
      "Ausencias y vacaciones",
      "Bolsa de horas",
      "Gestor de tareas y proyectos",
      "Gestión documental (1GB)",
      "Firma digital"
    ]
  },
  {
    name: "Advance",
    price: "3'50€",
    minBilling: "Facturación mínima de 70€ al mes.",
    featuresHeader: "Todo lo incluido en Starter y...",
    features: [
      "Clima laboral",
      "Envío de nóminas",
      "Organigrama",
      "Canal de denuncias",
      "Gestión documental (2GB)",
      "Grupo de empresas"
    ]
  }
];

export default function Pricing() {
  return (
    <div className="bg-[#f0f4f8] min-h-screen pt-40 pb-20">
      <div className="container-tight px-4 md:px-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-20">
          <span className="text-6xl md:text-8xl font-bold text-slate-300 opacity-50">2</span>
          <h1 className="text-4xl md:text-6xl font-semibold text-slate-800 tracking-tight">
            Planes y <span className="text-brand-blue">precios</span>
          </h1>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-center">
          {pricingPlans.map((plan, index) => (
            <div key={index} className="relative flex flex-col h-full">
              {plan.popular && (
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-brand-blue text-white px-6 py-2 rounded-xl text-sm font-bold shadow-[0_10px_30px_rgba(56,182,255,0.4)] whitespace-nowrap">
                    El más elegido
                  </div>
                </div>
              )}
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`bg-white rounded-[40px] p-10 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white flex flex-col h-full transition-transform duration-500 hover:-translate-y-2`}
              >
                <div className="mb-8">
                  <h2 className="text-4xl font-bold text-slate-800 mb-2 relative inline-block">
                    {plan.name}
                    <div className="absolute -bottom-2 left-0 w-3/4 h-1.5 bg-brand-blue rounded-full opacity-60"></div>
                  </h2>
                </div>

                <div className="mb-8">
                  <div className="text-2xl font-bold text-slate-700">{plan.price}/empleado al mes</div>
                  <div className="text-xs text-slate-400 mt-2 font-medium">{plan.minBilling}</div>
                </div>

                <div className="flex-grow">
                  {plan.featuresHeader ? (
                    <div className="text-[11px] font-black text-brand-blue uppercase tracking-widest mb-6 bg-brand-blue/5 py-2 px-4 rounded-lg inline-block">{plan.featuresHeader}</div>
                  ) : (
                    <div className="text-[11px] font-black text-slate-300 uppercase tracking-widest mb-6 py-2 px-4 opacity-0 border border-transparent select-none">Espaciador</div>
                  )}
                  
                  <div className="space-y-5">
                    {plan.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-4">
                        <div className="w-5 h-5 rounded-full bg-brand-blue flex items-center justify-center text-white flex-shrink-0 mt-0.5 shadow-[0_4px_10px_rgba(56,182,255,0.3)]">
                          <Check size={12} strokeWidth={4} />
                        </div>
                        <span className="text-[13px] font-medium text-slate-600 leading-tight">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-50">
                  <button className="w-full py-4 bg-brand-blue text-white rounded-2xl font-bold text-sm shadow-[0_10px_30px_rgba(56,182,255,0.2)] hover:bg-[#2ea0e6] transition-all transform active:scale-95">
                    Pruébalo gratis 14 días
                  </button>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Footer info can be removed or kept minimal */}
      </div>
      <div className="mt-20">
        <ContactSection />
      </div>
    </div>
  );
}
