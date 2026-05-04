import { motion } from 'motion/react';

export default function PhotoGarland() {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-80 pointer-events-none z-10">
      {/* Decorative Cable/Wire */}
      <svg className="absolute top-10 left-0 w-full h-40 opacity-20" preserveAspectRatio="none">
        <path 
          d="M 50,40 Q 400,200 850,40" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          className="text-slate-800" 
          strokeDasharray="4 4"
        />
      </svg>

      {/* Photo Left */}
      <motion.div
        initial={{ y: -50, opacity: 0, rotate: -15 }}
        animate={{ 
          y: [0, 10, 0],
          rotate: [-12, -8, -12] 
        }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ 
          y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 7, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 1 }
        }}
        className="absolute left-[10%] top-20"
      >
        <div className="w-64 h-80 bg-white p-4 pb-16 shadow-[0_50px_100px_rgba(0,0,0,0.15)] border border-slate-100 rotate-[-8deg] transform-gpu">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale" 
            alt="Colaboración" 
          />
          <div className="absolute bottom-4 left-0 w-full text-center">
             <div className="text-[10px] font-black tracking-[0.3em] text-slate-400 uppercase italic">HUMAN_SYNERGY_01</div>
          </div>
          {/* Pin */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-12 bg-brand-blue rounded-full shadow-lg" />
        </div>
      </motion.div>

      {/* Photo Right */}
      <motion.div
        initial={{ y: -50, opacity: 0, rotate: 15 }}
        animate={{ 
          y: [0, 15, 0],
          rotate: [12, 16, 12] 
        }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ 
          y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
          rotate: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.2 },
          opacity: { duration: 1, delay: 0.3 }
        }}
        className="absolute right-[10%] top-24"
      >
        <div className="w-72 h-96 bg-white p-4 pb-20 shadow-[0_50px_100px_rgba(0,0,0,0.15)] border border-slate-100 rotate-[12deg] transform-gpu">
          <img 
            src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale" 
            alt="Equipo" 
          />
          <div className="absolute bottom-5 left-0 w-full text-center">
             <div className="text-[12px] font-black tracking-[0.4em] text-slate-400 uppercase italic">CORE_TALENT_02</div>
          </div>
          {/* Pin */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-4 h-12 bg-slate-800 rounded-full shadow-lg" />
        </div>
      </motion.div>
    </div>
  );
}
