import { motion } from 'motion/react';

const photos = [
  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=600&auto=format&fit=crop"
];

export default function PhotoClothesline() {
  return (
    <div className="absolute top-0 left-0 w-full overflow-visible pointer-events-none z-20">
      <div className="relative h-64">
        {/* The line */}
        <svg className="absolute top-10 left-0 w-full h-10 opacity-20" preserveAspectRatio="none">
           <path d="M0,10 Q500,60 1000,10 T2000,10" fill="none" stroke="currentColor" strokeWidth="1" className="text-slate-400" />
        </svg>

        <div className="flex justify-around items-start px-20">
          {photos.map((url, i) => (
            <motion.div
              key={i}
              initial={{ y: -100, opacity: 0, rotate: -20 }}
              animate={{ 
                y: [0, 5, 0],
                rotate: [i % 2 === 0 ? -5 : 5, i % 2 === 0 ? 5 : -5, i % 2 === 0 ? -5 : 5] 
              }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 },
                rotate: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 },
                opacity: { duration: 1, delay: i * 0.1 }
              }}
              className="relative"
            >
              {/* Pin */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-2 h-6 bg-slate-300 rounded-sm z-30" />
              
              {/* Photo */}
              <div className="w-32 h-40 bg-white p-2 pb-8 shadow-premium border border-slate-100 rotate-3 transform-gpu">
                <img src={url} className="w-full h-full object-cover grayscale opacity-80" alt={`Team ${i}`} />
                <div className="absolute bottom-2 left-0 w-full text-center text-[6px] font-black tracking-widest text-slate-300 uppercase">
                  TEAM_DYNAMICS_{i}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
