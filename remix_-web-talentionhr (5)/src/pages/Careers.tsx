import { motion } from 'motion/react';
import { Briefcase, Users, Heart, Upload } from 'lucide-react';
import ContactSection from '../components/ContactSection';

export default function Careers() {
  return (
    <div className="bg-white min-h-screen text-slate-900 pt-32">
      <section className="container-tight px-6 pb-10 text-center flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold mb-8 tracking-tighter"
        >
          Únete a <span className="text-brand-blue">nuestro equipo</span>
        </motion.h1>
        <p className="text-lg text-slate-500 max-w-2xl mb-12">
          Estamos construyendo el futuro de los recursos humanos. ¿Quieres formar parte?
        </p>
      </section>

      <section className="pt-10 pb-24 px-6 container-tight">
        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              name: "Marketing y Comunicación",
              desc: "Construimos la voz de la marca y conectamos con nuestra comunidad.",
              lookFor: "Personas creativas con pasión por el storytelling y el marketing digital.",
              img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600",
            },
            {
              name: "Ventas",
              desc: "Impulsamos el crecimiento ayudando a empresas a mejorar su gestión de personas.",
              lookFor: "Personas orientadas a resultados con grandes dotes de comunicación.",
              img: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=600",
            },
            {
              name: "Producto",
              desc: "Diseñamos la tecnología que simplifica el mundo de los RRHH.",
              lookFor: "Mentes analíticas con enfoque en la experiencia de usuario y la innovación.",
              img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600",
            },
            {
              name: "Recursos Humanos",
              desc: "Cuidamos de las personas que hacen posible todo esto.",
              lookFor: "Talento empático con visión estratégica para el desarrollo organizacional.",
              img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600",
            },
          ].map((dept) => (
            <div key={dept.name} className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all">
              <img src={dept.img} alt={dept.name} className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3">{dept.name}</h3>
                <p className="text-slate-600 mb-4">{dept.desc}</p>
                <div className="bg-slate-50 p-4 rounded-xl text-sm">
                  <span className="font-bold text-slate-800">Qué buscamos:</span> {dept.lookFor}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="container-tight bg-slate-900 text-white rounded-[40px] p-12 md:p-20 text-center">
          <div className="mx-auto w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mb-8">
            <Upload size={32} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-6 tracking-tight">Queremos saber más de ti</h2>
          <p className="text-slate-300 text-base mb-10 max-w-xl mx-auto">
            Si eres un apasionado de los RRHH y quieres formar parte de nuestro equipo, envíanos tu CV. ¡Nos encantará conocerte!
          </p>
          <button className="px-8 py-3 bg-white text-slate-900 rounded-full font-bold text-base hover:bg-slate-200 transition-all">
            Envía tu CV
          </button>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
