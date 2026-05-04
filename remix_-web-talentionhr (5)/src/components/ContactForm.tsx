import { motion } from 'motion/react';
import { Send, CheckCircle as CheckCircle2, ArrowRight } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-12 lg:p-20 rounded-[64px] shadow-2xl border border-slate-100 flex flex-col items-center justify-center text-center space-y-6"
      >
        <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center">
          <CheckCircle2 size={40} />
        </div>
        <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{t('contact.form.successTitle')}</h3>
        <p className="text-slate-400 font-medium">{t('contact.form.successDesc')}</p>
        <button 
          onClick={() => setSubmitted(false)} 
          className="px-8 py-3 bg-brand-blue text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-slate-900 transition-all font-sans"
        >
          {t('contact.form.send')}
        </button>
      </motion.div>
    );
  }

  return (
    <div className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-brand-orange to-amber-400 rounded-[34px] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
      <div className="bg-white p-6 lg:p-8 rounded-3xl shadow-xl shadow-brand-orange/10 border border-brand-orange/20 relative overflow-hidden">
        {/* Glow corner */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none transition-transform duration-1000 group-hover:scale-150"></div>
        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5 col-span-2 sm:col-span-1">
              <label className="text-[10px] font-bold text-slate-500 ml-2 uppercase tracking-wider">{t('contact.form.name')}</label>
              <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all outline-none group-hover:bg-white" />
            </div>
            
            <div className="space-y-1.5 col-span-2 sm:col-span-1">
              <label className="text-[10px] font-bold text-slate-500 ml-2 uppercase tracking-wider">{t('contact.form.email')}</label>
              <input required type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all outline-none group-hover:bg-white" />
            </div>

            <div className="space-y-1.5 col-span-2 sm:col-span-1">
              <label className="text-[10px] font-bold text-slate-500 ml-2 uppercase tracking-wider">{t('contact.form.phone')}</label>
              <input required type="tel" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all outline-none group-hover:bg-white" />
            </div>
            
            <div className="space-y-1.5 col-span-2 sm:col-span-1">
              <label className="text-[10px] font-bold text-slate-500 ml-2 uppercase tracking-wider">{t('contact.form.company')}</label>
              <input required type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all outline-none group-hover:bg-white" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 ml-2 uppercase tracking-wider">{t('contact.form.employees')}</label>
            <select className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium text-slate-500 focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all outline-none cursor-pointer appearance-none group-hover:bg-white">
              <option value="">{t('contact.form.selectOption')}</option>
              <option value="1-50">1-50</option>
              <option value="51-200">51-200</option>
              <option value="201-500">201-500</option>
              <option value="+500">+500</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 ml-2 uppercase tracking-wider">{t('contact.form.message')}</label>
            <textarea rows={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-lg text-sm font-medium focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange transition-all resize-none outline-none group-hover:bg-white"></textarea>
          </div>
          
          <div className="flex items-start gap-2 px-1">
            <input type="checkbox" required id="privacy" className="mt-0.5 w-3.5 h-3.5 rounded border-slate-300 text-brand-orange focus:ring-brand-orange cursor-pointer" />
            <label htmlFor="privacy" className="text-[10px] text-slate-500 font-medium leading-tight select-none">
              {t('contact.form.legal')}
            </label>
          </div>
          
          <button type="submit" className="w-full py-4 bg-brand-orange text-white rounded-lg font-bold text-xs tracking-[0.1em] uppercase hover:bg-slate-900 transition-all shadow-lg shadow-brand-orange/30 active:scale-[0.99] flex items-center justify-center gap-2">
            {t('contact.form.send')} <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
