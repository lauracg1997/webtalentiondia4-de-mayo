import { motion } from 'motion/react';
import { Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ContactForm from './ContactForm';

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1, ease: "easeOut" as any }
};

export default function ContactSection() {
  const { t } = useTranslation();
  
  return (
    <section className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden" id="contacto">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-100/50 -z-0" />
      
      <div className="container-tight px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Form Info & Form */}
          <div className="lg:col-span-7">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tighter leading-tight relative">
                <span className="relative inline-block group/hablemos">
                  {t('contact.title1')}
                </span>{t('contact.title2')}
              </h2>
              <p className="text-slate-500 font-medium leading-relaxed mb-12 max-w-xl">
                {t('contact.description')}
              </p>
              
              <ContactForm />
            </motion.div>
          </div>
          
          {/* Right Column: CTA Boxes */}
          <div className="lg:col-span-12 xl:col-span-5 grid sm:grid-cols-2 xl:grid-cols-1 gap-8 relative pt-12 lg:pt-0">
            {/* CTA Box 1: Phone */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 lg:p-8 rounded-[32px] border border-slate-100 shadow-premium hover:shadow-2xl transition-all relative group overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-orange/5 rounded-full blur-3xl -z-10 group-hover:bg-brand-orange/10 transition-colors" />
              
              <h3 className="text-lg font-bold text-slate-900 mb-1 tracking-tight">
                {t('contact.phoneCta')}
              </h3>
              <p className="text-slate-500 text-xs font-medium mb-5 leading-relaxed italic opacity-80">{t('contact.phoneDesc')}</p>
              
              <motion.a 
                href="tel:900926171" 
                animate={{ 
                  scale: [1, 1.03, 1],
                  backgroundColor: ['#38b6ff', '#0097f2', '#38b6ff'],
                  boxShadow: [
                    "0 10px 20px -5px rgba(56, 182, 255, 0.3)",
                    "0 20px 30px -5px rgba(56, 182, 255, 0.5)",
                    "0 10px 20px -5px rgba(56, 182, 255, 0.3)"
                  ]
                }}
                transition={{ 
                  duration: 2.5, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="flex items-center justify-center gap-3 w-full py-3.5 text-white rounded-[14px] font-black text-2xl tracking-tighter shadow-xl relative overflow-hidden"
              >
                900 926 171
              </motion.a>

              <div className="mt-8 flex items-center justify-center gap-2 text-brand-orange font-bold text-[9px] uppercase tracking-[0.2em] animate-pulse">
                <Zap size={14} fill="currentColor" />
                Llamada gratuita inmediata
              </div>
            </motion.div>
            
            {/* CTA Box 2: Videoconference */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">
                {t('contact.videoCta')}
              </h3>
              
              <p className="text-slate-500 font-medium mb-6 leading-relaxed text-sm">
                {t('contact.videoDesc')}
              </p>
              
              <button className="flex items-center justify-center gap-3 w-full py-4 bg-slate-900 text-white rounded-xl font-bold tracking-tight hover:bg-brand-blue transition-all shadow-sm">
                {t('contact.videoBtn')}
              </button>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
