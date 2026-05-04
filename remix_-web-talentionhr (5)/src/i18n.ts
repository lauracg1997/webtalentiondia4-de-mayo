import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'es',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      es: {
        translation: {
          search: {
            placeholder: 'Busca cursos, funciones o ayuda...',
            noResults: 'No encontramos resultados para'
          },
          features: {
            title: 'Funcionalidades clave en un solo lugar',
            description: 'Todo lo que necesitas para optimizar la gestión de RR.HH. de tu empresa con una plataforma moderna, intuitiva y eficaz.',
            discover: 'Ver más',
            optimize: 'Optimiza tu día',
            try: 'Probar'
          },
          nav: {
            home: 'Inicio',
            solution: 'Solución',
            benefits: 'Beneficios',
            contact: 'Contacto',
            login: 'Acceder',
            demo: 'Probar gratis'
          },
          hero: {
            badge: 'Digitaliza tus RR. HH.',
            title: 'La gestión de personas que impulsa tu talento',
            subtitle: 'Centraliza procesos, mejora la comunicación y potencia el compromiso de tu equipo con la plataforma más intuitiva del mercado.',
            cta: 'Empezar ahora',
            secondaryCta: 'Ver funcionalidades'
          },
          solucion: {
            badge: 'Eficiencia Operativa',
            title: 'Una solución pensada para conectar personas, procesos y organización',
            description: 'TalentionHR ayuda a las empresas a digitalizar la gestión de personas, reducir la carga administrativa y ofrecer una experiencia más fluida a empleados, managers y equipos de RR. HH.'
          },
          benefits: {
            badge: 'OPTIMIZACIÓN Y ESCALABILIDAD',
            title: 'Beneficios de trabajar con nuestro portal del empleado',
            subtitle: 'Descubre cómo TalentionHR transforma el día a día de tu equipo, eliminando fricciones y potenciando el crecimiento.',
            f1_title: 'Menos carga administrativa',
            f1_desc: 'Reduce correos, llamadas y tareas manuales gracias a la autogestión y a la automatización de procesos.',
            f2_title: 'Mejor experiencia del empleado',
            f2_desc: 'Ofrece a tu equipo una herramienta útil, intuitiva y accesible para resolver gestiones del día a día.',
            f3_title: 'Información centralizada',
            f3_desc: 'Todo en un único entorno, con menos dispersión y más control.',
            f4_title: 'Procesos más ágiles',
            f4_desc: 'Acelera aprobaciones, solicitudes y comunicaciones internas.',
            f5_title: 'Mayor visibilidad para RR. HH. y managers',
            f5_desc: 'Consulta el estado de procesos y toma decisiones con más contexto.',
            f6_title: 'Escalabilidad',
            f6_desc: 'Una solución preparada para crecer con tu organización.'
          },
          contact: {
            title: 'Hablemos de cómo mejorar la experiencia de tu equipo',
            title1: 'Hablemos',
            title2: ' de cómo mejorar la experiencia de tu equipo',
            phoneCta: 'Llámanos gratis ahora',
            phoneDesc: 'Habla con nosotros sin compromiso ¡Te esperamos!',
            videoCta: '¿Prefieres que te lo expliquemos en videoconferencia?',
            videoDesc: 'Nuestro equipo de profesionales te atiende de forma personalizada. Respondemos a tus necesidades y las de tu empresa. Planifica un encuentro con nosotros y te contamos los detalles.',
            videoBtn: 'Planificar videoconferencia',
            description: 'Cuéntanos qué necesita tu organización y te mostraremos cómo TalentionHR puede ayudarte a simplificar procesos, ahorrar tiempo y ofrecer una mejor experiencia a tus empleados.',
            form: {
              name: 'Nombre y apellidos',
              email: 'Correo electrónico',
              phone: 'Teléfono',
              company: 'Empresa',
              employees: 'Número de empleados',
              message: 'Mensaje',
              send: 'Quiero más información',
              legal: 'Al enviar este formulario aceptas nuestra política de privacidad y el tratamiento de tus datos para atender tu solicitud.',
              successTitle: '¡Mensaje recibido!',
              successDesc: 'Nos pondremos en contacto contigo lo antes posible para mostrarte cómo TalentionHR puede ayudarte.',
              selectOption: 'Selecciona una opción'
            }
          },
          clients: {
            title: 'Empresas que ya confían en nosotros',
            description: 'Cada vez más organizaciones apuestan por TalentionHR para centralizar su gestión de personas, mejorar la experiencia del empleado y avanzar en la digitalización de sus procesos internos.'
          },
          support: {
            badge: 'Estamos a tu lado',
            title1: 'Soporte',
            title2: 'y',
            title3: 'atención',
            title4: 'personalizada.',
            description: 'Nuestro fuerte es estar a tu lado. Te ayudamos en todo el proceso de implementación para que sea tan sencillo como usarlo en tu día a día.',
            cta: 'Ver demo personalizada',
            boxTitle: '¿Tienes dudas sobre cómo empezar?',
            boxDesc: 'Expertos en digitalización de RR.HH. listos para asesorarte en la configuración de la platforma según las necesidades de tu empresa.',
            item1: 'Chat en vivo 24/7',
            item2: 'Asesoría técnica dedicada',
            item3: 'Formación para equipos'
          },
          homeFeatures: {
            f1_title: 'Portal del empleado',
            f1_desc: 'Un espacio intuitivo donde cada persona puede acceder a su información y realizar gestiones de forma autónoma.',
            f1_details: 'El núcleo de la experiencia TalentionHR. Un dashboard personalizado donde el empleado visualiza sus tareas pendientes, comunicados de empresa y accesos directos a sus herramientas habituales.',
            f2_title: 'Gestión documental',
            f2_desc: 'Centraliza la documentación relevante del empleado en un entorno seguro, accesible y ordenado.',
            f2_details: 'Olvídate del papel. Firmas digitales, nóminas, contratos y certificados, todo organizado en carpetas seguras con cifrado de nivel bancario.',
            f3_title: 'Vacaciones y ausencias',
            f3_desc: 'Solicita, aprueba y consulta vacaciones, permisos y ausencias con procesos claros y trazables.',
            f3_details: 'Sistema de solicitud en un click. Los managers visualizan solapamientos en tiempo real antes de aprobar, garantizando que el equipo nunca quede desatendido.',
            f4_title: 'Registro horario',
            f4_desc: 'Facilita el control de jornada y el seguimiento del tiempo con una experiencia simple para toda la plantilla.',
            f4_details: 'Fichaje geolocalizado o desde oficina. Cumple con la normativa vigente sin fricciones, con reportes automáticos de horas extra y pausas.',
            f5_title: 'Workflows y aprobaciones',
            f5_desc: 'Automatiza solicitudes y circuitos de validación para agilizar procesos internos.',
            f5_details: 'Diseña circuitos de aprobación personalizados. Desde gastos de viaje hasta cambios de horario, todo sigue un flujo lógico y transparente.',
            f6_title: 'Comunicación interna',
            f6_desc: 'Comparte avisos, novedades y mensajes importantes desde un único canal corporativo.',
            f6_details: 'El muro de la empresa. Notificaciones push, noticias destacadas y un canal de feedback directo para mantener a todos alineados.',
            f7_title: 'Directorio y organigrama',
            f7_desc: 'Favorece la visibilidad de la estructura de la empresa y mejora la conexión entre equipos.',
            f7_details: 'Visualiza quién es quién. Un buscador inteligente de compañeros y un organigrama dinámico que permite entender la estructura en segundos.',
            f8_title: 'Reporting y seguimiento',
            f8_desc: 'Obtén una visión más clara de la actividad y de los procesos de RR. HH. para tomar mejores decisiones.',
            f8_details: 'Analítica detallada. Dashboards avanzados para RR. HH. con datos sobre absentismo, satisfacción y eficiencia de procesos.'
          }
        }
      },
      en: {
        translation: {
          search: {
            placeholder: 'Search courses, features or help...',
            noResults: 'We found no results for'
          },
          features: {
            title: 'Key features in one place',
            description: 'Everything you need to optimize your company\'s HR management with a modern, intuitive and effective platform.',
            discover: 'See more',
            optimize: 'Optimize your day',
            try: 'Try it'
          },
          nav: {
            home: 'Home',
            solution: 'Solution',
            benefits: 'Benefits',
            contact: 'Contact',
            login: 'Login',
            demo: 'Try for free'
          },
          hero: {
            badge: 'Digitalize your HR',
            title: 'The employee portal that drives your talent',
            subtitle: 'Centralize management, improve communication and boost your team\'s commitment with an intuitive and powerful platform.',
            cta: 'Start now',
            secondaryCta: 'View features'
          },
          solucion: {
            badge: 'Integral Management',
            title: 'A solution designed to connect people, processes and organization',
            description: 'TalentionHR helps companies digitize people management, reduce administrative burden and offer a smoother experience to employees, managers and HR teams.'
          },
          benefits: {
            badge: 'EMPLOYEE PORTAL',
            title: 'Benefits of working with our employee portal',
            subtitle: 'Discover how TalentionHR transforms your team\'s day-to-day, removing friction and boosting growth.',
            f1_title: 'Less administrative burden',
            f1_desc: 'Reduce emails, calls and manual tasks thanks to self-management and process automation.',
            f2_title: 'Better employee experience',
            f2_desc: 'Offer your team a useful, intuitive and accessible tool to solve daily management tasks.',
            f3_title: 'Centralized information',
            f3_desc: 'Everything in a single environment, with less dispersion and more control.',
            f4_title: 'More agile processes',
            f4_desc: 'Accelerate approvals, requests and internal communications.',
            f5_title: 'Greater visibility for HR and managers',
            f5_desc: 'Check the status of processes and make decisions with more context.',
            f6_title: 'Scalability',
            f6_desc: 'A solution prepared to grow with your organization.'
          },
            contact: {
            title: 'Let\'s talk about how to improve your team\'s experience',
            title1: 'Let\'s talk',
            title2: ' about how to improve your team\'s experience',
            phoneCta: 'Call us free now',
            phoneDesc: 'Talk to us without obligation. We are waiting for you!',
            videoCta: 'Do you prefer us to explain it in a videoconference?',
            videoDesc: 'Our team of professionals serves you personally. We answer to your needs and your company\'s. Schedule a meeting with us and we will tell you the details.',
            videoBtn: 'Schedule videoconference',
            description: 'Tell us what your organization needs and we will show you how TalentionHR can help you simplify processes, save time and offer a better experience to your employees.',
            form: {
              name: 'Full Name',
              email: 'Email',
              phone: 'Phone',
              company: 'Company',
              employees: 'Number of employees',
              message: 'Message',
              send: 'I want more information',
              legal: 'By submitting this form you accept our privacy policy and the processing of your data to attend your request.',
              successTitle: 'Message received!',
              successDesc: 'We will contact you as soon as possible to show you how TalentionHR can help you.',
              selectOption: 'Select an option'
            }
          },
          clients: {
            title: 'Companies that already trust us',
            description: 'More and more organizations are betting on TalentionHR to centralize their people management, improve the employee experience and advance in the digitalization of their internal processes.'
          },
          support: {
            badge: 'We are by your side',
            title1: 'Support',
            title2: 'and personalized',
            title3: 'attention',
            title4: '.',
            description: 'Our strength is being by your side. We help you throughout the implementation process to make it as simple as using it in your day-to-day.',
            cta: 'View personalized demo',
            boxTitle: 'Doubts about how to start?',
            boxDesc: 'HR digitalization experts ready to advise you on configuring the platform according to your company\'s needs.',
            item1: '24/7 Live chat',
            item2: 'Dedicated technical advice',
            item3: 'Team training'
          },
          homeFeatures: {
            f1_title: 'Employee Portal',
            f1_desc: 'An intuitive workspace where everyone can access their information and handle requests autonomously.',
            f1_details: 'The core of the TalentionHR experience. A personalized dashboard where employees see pending tasks, company updates, and quick access to standard tools.',
            f2_title: 'Document Management',
            f2_desc: 'Centralize relevant employee documentation in a secure, accessible, and organized environment.',
            f2_details: 'Forget paper. Digital signatures, payroll, contracts, and certificates—everything organized in secure folders with bank-level encryption.',
            f3_title: 'Time Off and Absences',
            f3_desc: 'Request, approve, and track vacations, leaves, and absences with clear, traceable processes.',
            f3_details: 'One-click request system. Managers see overlaps in real-time before approving, ensuring the team is never left unattended.',
            f4_title: 'Time Tracking',
            f4_desc: 'Simplify workday tracking and time logging with an effortless experience for the entire workforce.',
            f4_details: 'Geolocated or office clock-ins. Comply with current regulations seamlessly, featuring automated reports for overtime and breaks.',
            f5_title: 'Workflows & Approvals',
            f5_desc: 'Automate requests and validation circuits to speed up internal processes.',
            f5_details: 'Design customized approval loops. From travel expenses to schedule changes, everything follows a logical, transparent flow.',
            f6_title: 'Internal Communication',
            f6_desc: 'Share announcements, news, and important messages from a single corporate channel.',
            f6_details: 'The company wall. Push notifications, highlighted news, and a direct feedback channel to keep everyone aligned.',
            f7_title: 'Directory & Org Chart',
            f7_desc: 'Promote visibility of the company structure and improve connection between teams.',
            f7_details: 'See who is who. A smart colleague search and dynamic org chart that lets you understand the structure in seconds.',
            f8_title: 'Reporting & Tracking',
            f8_desc: 'Gain a clearer view of activity and HR processes to make better decisions.',
            f8_details: 'Detailed analytics. Advanced dashboards for HR with data on absenteeism, satisfaction, and process efficiency.'
          }
        }
      }
    }
  });

export default i18n;
