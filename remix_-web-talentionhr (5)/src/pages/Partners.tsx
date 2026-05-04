import { motion } from 'motion/react';
import { Heart, Users, CheckCircle, Handshake } from 'lucide-react';
import ContactSection from '../components/ContactSection';

export default function Partners() {
  const benefits = [
    { title: "Ingresos recurrentes", desc: "Comisiones competitivas por cada cuenta referida." },
    { title: "Soporte dedicado", desc: "Asesoramiento continuo y recursos de marketing." },
    { title: "Visibilidad exclusiva", desc: "Aparece en nuestro directorio de expertos." },
  ];

  return (
    <div className="bg-white min-h-screen text-slate-900 pt-32">
      <section className="container-tight px-6 pb-20 text-center flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold mb-8 tracking-tighter"
        >
          Únete a nuestro <span className="text-brand-blue">Programa de Partners</span>
        </motion.h1>
        <p className="text-lg text-slate-500 max-w-2xl mb-12">
          Ayudamos a consultores, agencias y expertos a escalar sus servicios integrando nuestra solución.
        </p>
      </section>

      <section className="py-16 px-6 bg-slate-50">
        <div className="container-tight grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl border border-slate-100"
            >
              <div className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center mb-6 text-brand-blue">
                <CheckCircle size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-slate-600">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 bg-white">
        <div className="container-tight">
          <h2 className="text-4xl font-bold mb-16 text-center tracking-tight">Por qué TalentionHR</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-brand-blue/10 rounded-full flex items-center justify-center text-brand-blue shrink-0">1</div>
                <div>
                  <h4 className="font-bold text-lg">Tecnología de última generación</h4>
                  <p className="text-slate-600">Herramientas intuitivas que los clientes aman.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-brand-blue/10 rounded-full flex items-center justify-center text-brand-blue shrink-0">2</div>
                <div>
                  <h4 className="font-bold text-lg">Modelo de negocio escalable</h4>
                  <p className="text-slate-600">Genera ingresos recurrentes desde el primer día.</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" alt="Por qué TalentionHR" className="rounded-2xl shadow-lg w-full" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-slate-50">
        <div className="container-tight max-w-3xl">
          <h2 className="text-4xl font-bold mb-16 text-center tracking-tight">FAQs del programa partners</h2>
          <div className="space-y-4">
            {[
              { q: "¿Necesito experiencia técnica?", a: "No, no necesitas experiencia técnica previa. Nuestro equipo te proporcionará todo el soporte técnico y formación necesaria para que tú puedas enfocarte exclusivamente en la captación y gestión de clientes." },
              { q: "¿Cómo se gestionan las comisiones?", a: "Gestionamos los pagos de forma automatizada. Recibirás tus comisiones cada mes mediante transferencia, calculadas de forma transparente según el rendimiento y volumen de cuentas que hayas referido." },
              { q: "¿Tiene coste de inscripción?", a: "No, el programa de partners es totalmente gratuito. Queremos que el talento y las ganas de colaborar sean los únicos requisitos de entrada para construir juntos un ecosistema ganador." },
              { q: "¿Cómo me inscribo al programa?", a: "Simplemente rellena el formulario de solicitud disponible en esta página. Una vez recibido, nuestro equipo especializado en partners revisará tu perfil y te contactará en menos de 48 horas para iniciar el proceso." },
              { q: "¿Puedo abandonar el programa en cualquier momento?", a: "Sí, la colaboración es totalmente flexible. Puedes decidir terminar tu participación en el programa siempre que lo desees, contactando con tu gestor principal, sin que esto suponga ningún tipo de penalización." },
            ].map((faq, i) => (
              <details key={i} className="bg-white p-6 rounded-2xl border border-slate-100 group">
                <summary className="font-bold cursor-pointer text-lg">{faq.q}</summary>
                <p className="text-slate-600 mt-4 group-open:animate-in fade-in slide-in-from-top-2">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="container-tight bg-slate-900 text-white rounded-[40px] p-12 md:p-20 text-center">
          <div className="mx-auto w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mb-8">
            <Handshake size={32} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-6 tracking-tight">¿Listo para colaborar?</h2>
          <p className="text-slate-300 text-base mb-10 max-w-xl mx-auto">
            Hablemos sobre cómo podemos crecer juntos. Únete a nuestra red de partners y empieza a beneficiarte hoy.
          </p>
          <button className="px-8 py-3 bg-white text-slate-900 rounded-full font-bold text-base hover:bg-slate-200 transition-all">
            Hacerse Partner
          </button>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
