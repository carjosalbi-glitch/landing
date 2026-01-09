import React, { useState } from 'react';
import { 
  CheckCircle, 
  Leaf, 
  MapPin, 
  Phone, 
  Clock, 
  Car, 
  Truck, 
  ShieldCheck, 
  FileText, 
  Calendar, 
  Smile, 
  Zap, 
  ChevronRight, 
  ChevronDown,
  Menu, 
  X,
  Send,
  Mail,
  User,
  MessageSquare,
  Award,
  CircleDollarSign,
  LocateFixed,
  Instagram
} from 'lucide-react';

// Reusable components
const Button = ({ children, className = '', href = '#' }: React.PropsWithChildren<{ className?: string, href?: string }>) => (
  <a 
    href={href}
    className={`inline-flex items-center justify-center px-12 py-5 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-xl ${className}`}
  >
    {children}
  </a>
);

const SectionLabel = ({ children, centered = true }: React.PropsWithChildren<{ centered?: boolean }>) => (
  <span className={`text-primary font-black uppercase tracking-[0.3em] text-sm block mb-6 ${centered ? 'text-center' : 'text-left'}`}>
    {children}
  </span>
);

const SectionTitle = ({ children, centered = true }: React.PropsWithChildren<{ centered?: boolean }>) => (
  <h2 className={`text-4xl md:text-5xl lg:text-6xl font-extrabold mb-12 leading-tight ${centered ? 'text-center' : 'text-left'} text-[#101010]`}>
    {children}
  </h2>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-lg shadow-sm py-6">
      <div className="container mx-auto px-10 md:px-20 lg:px-32 flex justify-between items-center">
        <img 
          src="https://spaziogreensolutions.es/wp-content/uploads/2025/01/logo-spazio-green-solutions.png" 
          alt="Spazio Green Logo" 
          className="h-12 md:h-16 lg:h-20" 
        />
        <div className="hidden lg:flex gap-12 items-center font-bold text-[#101010]">
          <a href="#zbe" className="hover:text-[#87c332] transition text-lg">ZBE</a>
          <a href="#servicios" className="hover:text-[#87c332] transition text-lg">Servicios</a>
          <a href="#beneficios" className="hover:text-[#87c332] transition text-lg">Ventajas</a>
          <a href="#faq" className="hover:text-[#87c332] transition text-lg">FAQ</a>
          <a href="#consulta" className="hover:text-[#87c332] transition text-lg">Consulta</a>
          <Button href="#consulta" className="bg-primary text-white px-8 py-3 text-lg shadow-md">Presupuesto</Button>
        </div>
        <button className="lg:hidden p-3 bg-accent rounded-2xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 p-12 flex flex-col gap-8 shadow-2xl h-screen animate-in slide-in-from-top duration-300">
          <a href="#zbe" className="font-black text-3xl" onClick={() => setIsOpen(false)}>ZBE</a>
          <a href="#servicios" className="font-black text-3xl" onClick={() => setIsOpen(false)}>Servicios</a>
          <a href="#beneficios" className="font-black text-3xl" onClick={() => setIsOpen(false)}>Ventajas</a>
          <a href="#faq" className="font-black text-3xl" onClick={() => setIsOpen(false)}>FAQ</a>
          <a href="#consulta" className="font-black text-3xl" onClick={() => setIsOpen(false)}>Consulta Gratis</a>
          <Button href="#consulta" className="bg-primary text-white w-full text-2xl py-6" onClick={() => setIsOpen(false)}>Solicitar Presupuesto</Button>
        </div>
      )}
    </nav>
  );
};

const FloatingWhatsApp = () => (
  <a 
    href="https://wa.me/34655045851"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-12 right-12 z-50 bg-[#25D366] text-white p-6 rounded-full shadow-2xl hover:scale-110 transition-transform hover:rotate-12"
    title="Contactar por WhatsApp"
  >
    <svg className="w-10 h-10 fill-current" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  </a>
);

const Hero = () => (
  <header className="relative pt-48 md:pt-60 pb-32 md:pb-40 overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url('https://spaziogreensolutions.es/wp-content/uploads/2025/01/fondo-spazio-green-solutions.png')` }}>
    <div className="absolute inset-0 bg-white/90 md:bg-white/80 backdrop-blur-sm"></div>
    <div className="container mx-auto px-10 md:px-20 lg:px-32 relative z-10 flex flex-col-reverse md:flex-row items-center gap-16 md:gap-20 lg:gap-32">
      <div className="md:w-3/5 text-center md:text-left">
        <span className="inline-block bg-primary text-white px-8 py-3 rounded-full text-sm font-black mb-10 tracking-widest shadow-lg uppercase">
          ETIQUETA ECO SIN CAMBIAR DE COCHE
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#101010] leading-none mb-10 tracking-tighter">
          Taller GLP en <br/><span className="text-primary italic">Torrejón de Ardoz</span>
        </h1>
        <p className="text-2xl md:text-3xl text-gray-700 mb-12 max-w-2xl leading-relaxed font-medium">
          Servicio de Taller GLP en Torrejón de Ardoz Especialista Gasolina y Diésel. Tu coche de siempre ahora ECO. Ahorra hasta el 45% en combustible y circula sin restricciones
        </p>
        <div className="flex flex-col sm:flex-row gap-8 justify-center md:justify-start items-center">
          <Button href="#consulta" className="bg-primary text-white text-xl w-full sm:w-auto px-16">
            Ahorrar Ahora
          </Button>
          <div className="flex items-center gap-4 text-[#101010] font-black text-xl">
            <ShieldCheck className="text-primary w-10 h-10" /> Garantía 100%
          </div>
        </div>
      </div>
      <div className="md:w-2/5 flex justify-center w-full mb-12 md:mb-0">
        <div className="relative group max-w-sm md:max-w-full">
          <div className="absolute inset-0 bg-primary/30 blur-[100px] rounded-full group-hover:bg-primary/50 transition duration-700"></div>
          <img 
            src="https://spaziogreensolutions.es/wp-content/uploads/2025/01/transformacion-a-glp-de-vehiculos-particulares.png" 
            alt="Transformación GLP Torrejón"
            className="relative rounded-[4rem] shadow-2xl transform md:rotate-3 md:group-hover:rotate-0 transition duration-1000 max-w-full h-auto md:scale-125 z-10"
          />
        </div>
      </div>
    </div>
  </header>
);

const ProblemZbe = () => (
  <section id="zbe" className="py-48 bg-accent">
    <div className="container mx-auto px-10 md:px-20 lg:px-32 text-center">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <div className="mb-10 animate-bounce">
          <img 
            src="https://spaziogreensolutions.es/wp-content/uploads/2024/11/etiqueta-eco-470x470-1.png" 
            alt="Etiqueta ECO" 
            className="h-32 md:h-48 w-auto drop-shadow-2xl"
          />
        </div>
        <SectionLabel>¡PÁSATE AL GLP EN TORREJON DE ARDOZ!</SectionLabel>
        <SectionTitle>Aparca y circula por donde quieras.</SectionTitle>
        <div className="space-y-12 mb-24">
          <p className="text-2xl md:text-3xl leading-relaxed text-gray-700 font-medium">
            Las restricciones de las ZBE no deberían obligarte a cambiar de vehículo. Conversión a GLP de vehículos particulares o de empresa.
          </p>
          <p className="text-2xl md:text-3xl leading-relaxed text-[#101010]">
            <strong className="block text-primary text-3xl md:text-4xl">¡Descubre nuestro Servicio de Taller GLP en Torrejón de Ardoz para vehículos diésel y gasolina!</strong>
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 text-left w-full">
          <div className="bg-white p-16 rounded-[3.5rem] shadow-2xl border-l-[16px] border-primary transform hover:scale-105 transition duration-500">
            <div className="bg-accent w-20 h-20 rounded-3xl flex items-center justify-center mb-8">
              <Car className="text-primary w-12 h-12" />
            </div>
            <h3 className="text-3xl font-black mb-6">Mismo coche, más vida</h3>
            <p className="text-xl text-gray-600 leading-relaxed">No te deshagas de tu herramienta de trabajo o tu coche familiar. Nosotros lo actualizamos tecnológicamente.</p>
          </div>
          <div className="bg-white p-16 rounded-[3.5rem] shadow-2xl border-l-[16px] border-primary transform hover:scale-105 transition duration-500">
            <div className="bg-accent w-20 h-20 rounded-3xl flex items-center justify-center mb-8">
              <Leaf className="text-primary w-12 h-12" />
            </div>
            <h3 className="text-3xl font-black mb-6">Etiqueta ECO Real</h3>
            <p className="text-xl text-gray-600 leading-relaxed">Sin trucos. Homologación oficial de la DGT para circular por el centro sin miedo a las multas.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => {
  const serviceList = [
    { title: "Particulares", icon: <Car />, desc: "Ahorro masivo en tus trayectos diarios." },
    { title: "Empresas", icon: <Truck />, desc: "Reduce gastos fijos y aumenta beneficios." },
    { title: "Flotas", icon: <Zap />, desc: "Sistema Dual GLP para flotas corporativas." },
    { title: "Camper", icon: <MapPin />, desc: "Viaja más lejos con el doble de autonomía." },
    { title: "Clásicos", icon: <Clock />, desc: "Vuelve a disfrutar de tu joya por la ciudad." },
    { title: "VTC", icon: <Car />, desc: "Máxima rentabilidad para conductores profesionales." },
    { title: "Taxis", icon: <Car />, desc: "La inversión más segura para el sector taxi." },
    { title: "Exclusivo Diésel", icon: <CheckCircle />, desc: "Somos expertos en transformar motores Diésel." },
  ];

  return (
    <section id="servicios" className="py-48 bg-white">
      <div className="container mx-auto px-10 md:px-20 lg:px-32">
        <SectionLabel>TRANSFORMACIÓN DE VEHÍCULOS A GLP EN TORREJÓN DE ARDOZ</SectionLabel>
        <SectionTitle>Conversión a GLP de coches y furgonetas en Torrejón de Ardoz</SectionTitle>
        <p className="text-center text-gray-500 mb-24 text-2xl max-w-4xl mx-auto font-medium">Servicio de taller GLP en Torrejón de Ardoz para todo tipo de vehículos Gasolina o Diésel. Soluciones eficaces para Particulares, Autónomos y Empresas.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-20">
          {serviceList.map((service, index) => (
            <div key={index} className="group p-12 bg-accent rounded-[3.5rem] hover:bg-white border-2 border-transparent hover:border-primary transition-all duration-500 shadow-sm hover:shadow-3xl flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-white text-primary rounded-[2rem] flex items-center justify-center mb-10 transition-all duration-500 shadow-lg group-hover:shadow-primary/20">
                {React.cloneElement(service.icon as React.ReactElement, { size: 44 })}
              </div>
              <h3 className="text-2xl font-black mb-6">{service.title}</h3>
              <p className="text-gray-600 mb-10 flex-grow text-lg leading-relaxed">{service.desc}</p>
              <a href="#consulta" className="text-primary font-black flex items-center gap-3 hover:gap-6 transition-all duration-300 text-xl">
                Solicitar Valoración <ChevronRight size={28} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Benefits = () => (
  <section id="beneficios" className="py-48 bg-accent overflow-hidden">
    <div className="container mx-auto px-10 md:px-20 lg:px-32">
      <div className="flex flex-col lg:flex-row items-center gap-24 lg:gap-40">
        <div className="lg:w-1/2">
          <SectionLabel centered={false}>SERVICIO TALLER GLP EN TORREJON DE ARDOZ HOMOLOGADO</SectionLabel>
          <SectionTitle centered={false}>Ventajas del GLP</SectionTitle>
          <div className="grid gap-12 mt-16">
            {[
              { title: "Etiqueta ECO Inmediata", desc: "Trámite oficial para circular sin restricciones desde el primer día." },
              { title: "Ahorro del 45% Real", desc: "El precio del combustible bajará drásticamente en tu factura mensual." },
              { title: "Doble Autonomía", desc: "Disfruta de dos depósitos independientes en un mismo vehículo." },
              { title: "Mínimo Mantenimiento", desc: "El GLP es un combustible más limpio que alarga la vida del aceite y el motor." }
            ].map((benefit, i) => (
              <div key={i} className="flex gap-8 group">
                <div className="flex-shrink-0 w-16 h-16 bg-primary text-white rounded-3xl flex items-center justify-center font-black text-2xl shadow-xl group-hover:scale-110 transition duration-300">
                  {i + 1}
                </div>
                <div>
                  <h4 className="font-black text-2xl mb-2">{benefit.title}</h4>
                  <p className="text-gray-600 text-xl leading-relaxed">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 relative">
          <div className="relative z-10 p-4 bg-white rounded-[4rem] shadow-3xl">
            <img 
              src="https://spaziogreensolutions.es/wp-content/uploads/2025/01/transformacion-a-glp-de-flotas-de-vehiculos-autogas.jpg" 
              alt="Beneficios GLP" 
              className="rounded-[3.5rem] w-full"
            />
            <div className="absolute -bottom-6 -left-4 md:-bottom-16 md:-left-16 bg-[#101010] p-6 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-2xl border-l-[8px] md:border-l-[12px] border-primary max-w-[180px] md:max-w-sm transform -rotate-2">
              <p className="text-primary font-black text-3xl md:text-5xl mb-2 md:mb-4 tracking-tighter">+1.500€</p>
              <p className="text-lg md:text-2xl text-white font-bold leading-tight">Ahorro Anual Medio</p>
              <p className="text-[10px] md:text-sm text-gray-500 mt-2 md:mt-4 uppercase tracking-widest font-black">Certificado</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const TrustSection = () => (
  <section className="py-48 bg-white">
    <div className="container mx-auto px-10 md:px-20 lg:px-32">
      <div className="text-center max-w-4xl mx-auto mb-24">
        <SectionLabel>TU SERVICIO DE TALLER GLP EN TORREJÓN DE ARDOZ</SectionLabel>
        <SectionTitle>¿Por qué confiar en Spazio Green Solutions?</SectionTitle>
        <p className="text-2xl text-gray-700 font-medium leading-relaxed">
          Spazio Green Solutions es tu aliado ideal para transformar tu vehículo a GLP. ¡Confía en los expertos en conversión a GLP!
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-16 lg:gap-24 mb-32">
        <div className="bg-accent p-12 md:p-16 rounded-[4rem] shadow-3xl hover:shadow-primary/10 transition-shadow duration-500">
          <div className="flex items-center gap-6 mb-8">
            <div className="bg-white p-6 rounded-3xl text-primary"><Car size={48} /></div>
            <h3 className="text-3xl font-black">Gasolina a GLP</h3>
          </div>
          <p className="text-xl text-gray-600 leading-relaxed font-medium">
            La opción preferida por los particulares que quieren circular sin restricciones y ahorrar en cada repostaje.
          </p>
        </div>
        <div className="bg-accent p-12 md:p-16 rounded-[4rem] shadow-3xl hover:shadow-primary/10 transition-shadow duration-500">
          <div className="flex items-center gap-6 mb-8">
            <div className="bg-white p-6 rounded-3xl text-primary"><Truck size={48} /></div>
            <h3 className="text-3xl font-black">Diesel a GLP</h3>
          </div>
          <p className="text-xl text-gray-600 leading-relaxed font-medium">
            Soluciones para profesionales del taxi, transportistas o todo tipo de empresas que dan servicio en zonas ZBE.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        {[
          { icon: <Award size={48} />, text: "El cambio que tu coche necesita, sin cambiar de coche." },
          { icon: <LocateFixed size={48} />, text: "Consigue la etiqueta ECO y circula libremente por zonas ZBE." },
          { icon: <CircleDollarSign size={48} />, text: "Ahorro de hasta un 40% en tus gastos de combustible." }
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center group">
            <div className="mb-8 text-primary group-hover:scale-110 transition duration-500">{item.icon}</div>
            <p className="text-2xl font-black leading-tight text-[#101010]">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const DieselExclusivity = () => (
  <section id="diesel" className="py-48 bg-[#101010] text-white">
    <div className="container mx-auto px-10 md:px-20 lg:px-32">
      <div className="flex flex-col md:flex-row items-center gap-32">
        <div className="md:w-1/2 relative">
          <div className="absolute -inset-10 border-4 border-primary/20 rounded-[4rem] animate-pulse"></div>
          <img 
            src="https://spaziogreensolutions.es/wp-content/uploads/2025/01/transformacion-a-glp-de-vehiculos-de-empresa-diesel.png" 
            alt="Diesel GLP Exclusivo" 
            className="relative rounded-[4rem] border-4 border-primary shadow-4xl z-10 w-full"
          />
        </div>
        <div className="md:w-1/2">
          <SectionLabel centered={false}>SERVICIO TALLER GLP EN TORREJÓN DE ARDOZ EXPERTO DIESEL</SectionLabel>
          <h2 className="text-4xl md:text-6xl font-black mb-12 leading-tight">Liderazgo en <br/><span className="text-primary">Motores Diésel</span></h2>
          <p className="text-gray-400 text-2xl mb-12 leading-relaxed font-medium">
            No todos pueden hacerlo. Somos especialistas en transformar motores Diésel (Euro 4+) a GLP para optimizar su consumo y permitirles rodar por cualquier ZBE.
          </p>
          <ul className="grid gap-8 mb-16">
            <li className="flex items-center gap-6">
              <CheckCircle className="text-primary w-10 h-10 flex-shrink-0" />
              <span className="text-xl font-bold">Vehículos desde 2004 (Euro 4)</span>
            </li>
            <li className="flex items-center gap-6">
              <CheckCircle className="text-primary w-10 h-10 flex-shrink-0" />
              <span className="text-xl font-bold">Máxima eficiencia para furgonetas</span>
            </li>
          </ul>
          <Button href="#consulta" className="bg-primary text-white text-2xl px-16">Consultar mi Diésel</Button>
        </div>
      </div>
    </div>
  </section>
);

const Requirements = () => (
  <section className="py-48 bg-accent">
    <div className="container mx-auto px-10 md:px-20 lg:px-32 text-center">
      <SectionLabel>¡PÁSATE AL GLP Y OBTEN LA ETIQUETA ECO!</SectionLabel>
      <SectionTitle>¿Es mi coche apto para ser ECO?</SectionTitle>
      <div className="grid md:grid-cols-2 gap-20 max-w-6xl mx-auto mt-24">
        <div className="bg-white p-20 rounded-[4rem] shadow-3xl border-b-[20px] border-primary transition-transform hover:-translate-y-4 duration-500">
          <h3 className="text-4xl font-black mb-8">Gasolina</h3>
          <div className="bg-accent inline-block px-12 py-6 rounded-[2rem] text-primary font-black text-5xl mb-10 shadow-inner italic">Post-2001</div>
          <p className="text-2xl text-gray-600 font-bold">Normativa Euro 3 o superior.</p>
        </div>
        <div className="bg-white p-20 rounded-[4rem] shadow-3xl border-b-[20px] border-[#101010] transition-transform hover:-translate-y-4 duration-500">
          <h3 className="text-4xl font-black mb-8">Diésel</h3>
          <div className="bg-gray-100 inline-block px-12 py-6 rounded-[2rem] text-[#101010] font-black text-5xl mb-10 shadow-inner italic">Post-2004</div>
          <p className="text-2xl text-gray-600 font-bold">Normativa Euro 4 o superior.</p>
        </div>
      </div>
    </div>
  </section>
);

const ProcessSteps = () => (
  <section className="pt-48 pb-12 bg-white">
    <div className="container mx-auto px-10 md:px-20 lg:px-32">
      <SectionLabel>¡TRANSFORMA TU VEHÍCULO A GLP AHORA!</SectionLabel>
      <SectionTitle>El Proceso en 4 Pasos</SectionTitle>
      <div className="grid md:grid-cols-4 gap-20 mt-32 relative">
        <div className="hidden lg:block absolute top-24 left-0 w-full h-2 bg-gray-100 -z-0 rounded-full"></div>
        {[
          { icon: <FileText size={60} />, step: "1", title: "Envío", desc: "Foto de ficha técnica por eMAIL." },
          { icon: <Zap size={60} />, step: "2", title: "Valoración", desc: "Viabilidad y presupuesto en 24h." },
          { icon: <Calendar size={60} />, step: "3", title: "Agenda", desc: "Cita previa en nuestro taller." },
          { icon: <Smile size={60} />, step: "4", title: "Éxito", desc: "Recoges tu coche ECO y ahorras." }
        ].map((item, i) => (
          <div key={i} className="text-center group relative z-10">
            <div className="w-44 h-44 bg-accent text-primary rounded-[3rem] flex items-center justify-center mx-auto mb-10 border-8 border-white shadow-2xl relative transition-all duration-700 group-hover:-translate-y-6 group-hover:bg-primary group-hover:text-white">
              {item.icon}
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#101010] text-white rounded-full flex items-center justify-center font-black text-2xl shadow-xl border-8 border-white">{item.step}</div>
            </div>
            <h4 className="text-3xl font-black mb-4 tracking-tighter">{item.title}</h4>
            <p className="text-gray-500 text-xl font-medium">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  
  const faqs = [
    { q: "¿Qué es el GLP y cómo funciona en un vehículo?", a: "El GLP (Gas Licuado de Petróleo) es un combustible alternativo que se almacena en un depósito adicional. El vehículo arranca en gasolina y conmuta automáticamente a gas cuando el motor alcanza la temperatura óptima. Puedes alternar entre ambos combustibles en cualquier momento." },
    { q: "¿El GLP afecta el rendimiento de mi vehículo?", a: "Con los sistemas de inyección secuencial modernos de Spazio Green, la pérdida de potencia es imperceptible (menos de un 2%). La suavidad de conducción y la vida útil del motor suelen mejorar." },
    { q: "¿Dónde se instala el depósito de GLP en el vehículo?", a: "Generalmente se instala en el hueco de la rueda de repuesto (depósito toroidal), por lo que no pierdes espacio de carga en el maletero. También existen opciones de depósitos cilíndricos." },
    { q: "¿Es seguro conducir un vehículo convertido a GLP?", a: "Es extremadamente seguro. Los depósitos de GLP son mucho más resistentes que los de gasolina y cuentan con 5 válvulas de seguridad independientes que bloquean el paso de gas en caso de incidencia." },
    { q: "¿La conversión a GLP revaloriza mi vehículo?", a: "Totalmente. Al obtener la etiqueta ECO y reducir drásticamente el coste de mantenimiento y combustible, el valor de reventa de tu coche aumenta significativamente." },
    { q: "¿Cuánto tiempo tarda la conversión a GLP?", a: "En Spazio Green realizamos la transformación completa en un plazo de entre 2 y 4 días laborables, incluyendo las pruebas de seguridad." },
    { q: "¿Cuál es la vida útil de un sistema de GLP?", a: "La vida útil es superior a la del propio vehículo. Con los mantenimientos periódicos adecuados (filtros y revisión), el sistema funcionará perfectamente durante cientos de miles de kilómetros." },
    { q: "¿Puedo cambiar entre GLP y gasolina/diésel al conducir?", a: "Sí, dispondrás de un conmutador con indicador de nivel en el salpicadero. El cambio es instantáneo y no se nota en la marcha del vehículo." },
    { q: "¿Cómo afecta la conversión a GLP al consumo?", a: "El consumo en litros aumenta ligeramente (aprox. un 10-15%), pero debido a que el precio del GLP es casi la mitad que el de la gasolina, el ahorro económico real es de hasta el 45%." },
    { q: "¿Dónde puedo repostar GLP?", a: "Existen más de 800 gasolineras con Autogás en España. Además, en el Corredor del Henares y alrededores de Torrejón dispones de múltiples puntos de repostaje de fácil acceso." }
  ];

  return (
    <section id="faq" className="py-48 bg-accent scroll-mt-24">
      <div className="container mx-auto px-10 md:px-20 lg:px-32">
        <div className="text-center max-w-4xl mx-auto mb-24">
          <SectionLabel>NUESTROS EXPERTOS EN CONVERSIÓN A GLP EN TORREJÓN DE ARDOZ RESPONDEN</SectionLabel>
          <SectionTitle>Preguntas frecuentes sobre la conversión de vehículos a GLP</SectionTitle>
        </div>
        <div className="max-w-4xl mx-auto space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-[2rem] shadow-sm overflow-hidden border border-gray-100">
              <button 
                className="w-full flex items-center justify-between p-10 text-left hover:bg-gray-50 transition"
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
              >
                <span className="text-2xl font-black pr-8">{faq.q}</span>
                <div className={`text-primary transition-transform duration-300 ${activeIndex === i ? 'rotate-180' : ''}`}>
                  <ChevronDown size={32} />
                </div>
              </button>
              {activeIndex === i && (
                <div className="p-10 pt-0 text-xl text-gray-600 leading-relaxed font-medium animate-in fade-in slide-in-from-top-4 duration-300">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ConsultationSection = () => {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    car: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const response = await fetch('send.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      const result = await response.json();

      if (result.status === 'success') {
        setStatus('success');
        setFormState({ name: '', phone: '', car: '', message: '' });
        // Volver a estado idle tras 5 segundos
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'Ocurrió un error al enviar.');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus('error');
      setErrorMessage('No se pudo conectar con el servidor.');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section id="consulta" className="py-48 bg-white scroll-mt-24">
      <div className="container mx-auto px-10 md:px-20 lg:px-32">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24 items-start">
          <div className="lg:w-1/2">
            <SectionLabel centered={false}>TODO SOBRE LA ADAPTACIÓN DE VEHÍCULOS A GLP</SectionLabel>
            <SectionTitle centered={false}>¿Tienes dudas? <br/> Consúltanos gratis</SectionTitle>
            <p className="text-2xl text-gray-600 mb-12 leading-relaxed">
              Nuestro equipo de instaladores GLP valorará tu caso de forma personalizada. Dinos qué coche tienes y te diremos cuánto puedes ahorrar.
            </p>
            <div className="grid gap-10">
              <div className="bg-accent p-10 rounded-[2.5rem] flex items-center gap-8 group hover:bg-primary transition duration-500">
                <div className="bg-white p-5 rounded-2xl group-hover:text-primary transition">
                  <Mail size={32} className="text-primary" />
                </div>
                <p className="text-2xl font-black group-hover:text-white transition">info@spaziogreensolutions.es</p>
              </div>
              <div className="bg-[#101010] p-10 rounded-[2.5rem] flex items-center gap-8 group hover:bg-primary transition duration-500">
                <div className="bg-white p-5 rounded-2xl">
                  <Phone size={32} className="text-primary" />
                </div>
                <p className="text-2xl font-black text-white group-hover:text-white transition">Llámanos: +34 655 04 58 51</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 w-full">
            <div className="bg-accent p-12 md:p-16 rounded-[4rem] shadow-4xl border-2 border-primary/10">
              {status === 'success' ? (
                <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
                  <div className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
                    <CheckCircle size={48} />
                  </div>
                  <h3 className="text-4xl font-black mb-4 tracking-tighter">¡Mensaje Recibido!</h3>
                  <p className="text-xl text-gray-600 font-medium leading-relaxed">Te contactaremos en menos de 24 horas laborables.</p>
                </div>
              ) : (
                <form className="grid gap-8" onSubmit={handleSubmit}>
                  {status === 'error' && (
                    <div className="bg-red-50 text-red-600 p-6 rounded-2xl font-bold border border-red-100 mb-4 animate-bounce">
                      {errorMessage}
                    </div>
                  )}
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="relative">
                      <User className="absolute left-6 top-6 text-gray-400" size={24} />
                      <input 
                        required
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        type="text" 
                        placeholder="Tu Nombre" 
                        className="w-full bg-white pl-16 pr-8 py-6 rounded-3xl outline-none focus:ring-4 focus:ring-primary/20 transition text-lg font-medium"
                      />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-6 top-6 text-gray-400" size={24} />
                      <input 
                        required
                        name="phone"
                        value={formState.phone}
                        onChange={handleChange}
                        type="tel" 
                        placeholder="Tu Teléfono" 
                        className="w-full bg-white pl-16 pr-8 py-6 rounded-3xl outline-none focus:ring-4 focus:ring-primary/20 transition text-lg font-medium"
                      />
                    </div>
                  </div>
                  <div className="relative">
                    <Car className="absolute left-6 top-6 text-gray-400" size={24} />
                    <input 
                      required
                      name="car"
                      value={formState.car}
                      onChange={handleChange}
                      type="text" 
                      placeholder="Vehículo (Modelo y Año)" 
                      className="w-full bg-white pl-16 pr-8 py-6 rounded-3xl outline-none focus:ring-4 focus:ring-primary/20 transition text-lg font-medium"
                    />
                  </div>
                  <div className="relative">
                    <MessageSquare className="absolute left-6 top-6 text-gray-400" size={24} />
                    <textarea 
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Cuéntanos tus dudas..." 
                      rows={4}
                      className="w-full bg-white pl-16 pr-8 py-6 rounded-3xl outline-none focus:ring-4 focus:ring-primary/20 transition text-lg font-medium resize-none"
                    ></textarea>
                  </div>
                  <button 
                    disabled={status === 'submitting'}
                    type="submit" 
                    className={`bg-primary text-white py-6 rounded-full font-black text-2xl flex items-center justify-center gap-4 transition shadow-2xl hover:scale-105 transform ${status === 'submitting' ? 'opacity-70 cursor-wait' : 'hover:bg-[#76ab2c]'}`}
                  >
                    {status === 'submitting' ? 'Enviando...' : 'Enviar Consulta'} <Send size={28} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const LocalSection = () => (
  <section className="py-48 bg-accent">
    <div className="container mx-auto px-10 md:px-20 lg:px-32">
      <div className="flex flex-col lg:flex-row gap-32 items-center mb-24">
        <div className="lg:w-1/2">
          <SectionLabel centered={false}>DISFRUTA DE LAS VENTAJAS DE NUESTRO SERVICIO TALLER GLP EN TORREJÓN DE ARDOZ</SectionLabel>
          <SectionTitle centered={false}>De Torrejón de Ardoz a Guadalajara <br className="hidden md:block"/> en 15 minutos</SectionTitle>
          <p className="text-2xl text-gray-700 mb-16 leading-relaxed font-medium">
            No pierdas tiempo. Estamos situados a la entrada de Guadalajara, con acceso rápido desde la A-2.
          </p>
          <div className="grid gap-12">
            {[
              { icon: <MapPin />, title: "Acceso A-2 / R-2", desc: "Rápido y cómodo para vecinos de Torrejón de Ardoz." },
              { icon: <Clock />, title: "Tiempo Optimizado", desc: "Transformación en tiempo récord." },
              { icon: <Phone />, title: "Consultoría 1 a 1", desc: "Hablamos claro, sin tecnicismos innecesarios." }
            ].map((item, i) => (
              <div key={i} className="flex gap-8 items-start group">
                <div className="bg-white p-6 rounded-3xl shadow-xl group-hover:bg-primary group-hover:text-white transition duration-500">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 36 })}
                </div>
                <div>
                  <p className="font-black text-2xl mb-2">{item.title}</p>
                  <p className="text-gray-600 text-xl leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 w-full">
          <div className="bg-white p-8 rounded-[4rem] shadow-4xl transform lg:rotate-2">
            <div className="bg-gray-200 rounded-[3rem] overflow-hidden h-[500px] relative border-4 border-gray-50">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-16 bg-[#101010]/95 z-10">
                <MapPin size={100} className="text-primary mb-10 animate-bounce" />
                <p className="text-5xl font-black mb-6 text-white tracking-tighter text-center">Nuestra Sede</p>
                <p className="text-xl text-gray-400 mb-12 max-w-sm font-medium italic text-center leading-relaxed">
                  C. Francisco de Medina y Mendoza, parcela 22, nave 27, 19171 Cabanillas del Campo, Guadalajara (A 15 min de Torrejón de Ardoz)
                </p>
                <div className="bg-primary text-white px-12 py-5 rounded-full font-black text-2xl shadow-2xl uppercase tracking-tighter">
                  UBICACIÓN ESTRATÉGICA
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Real Map Integration */}
      <div className="w-full rounded-[4rem] overflow-hidden shadow-4xl border-8 border-white">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3028.8973857397164!2d-3.2142912!3d40.6100876!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd43ad000168c20f%3A0x8f377f7d45e375ab!2sTaller%20Spazio%20Green%20Solutions!5e0!3m2!1ses!2ses!4v1767955040533!5m2!1ses!2ses" 
          width="100%" 
          height="550" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#101010] text-white pt-60 pb-20">
    <div className="container mx-auto px-10 md:px-20 lg:px-32">
      <div className="grid md:grid-cols-4 gap-32 mb-32">
        <div className="col-span-1 md:col-span-2">
          <img 
            src="https://spaziogreensolutions.es/wp-content/uploads/2025/01/logo-spazio-green-solutions.png" 
            alt="Spazio Green Footer" 
            className="h-20 mb-12 brightness-0 invert"
          />
          <p className="text-gray-400 max-w-md text-2xl leading-relaxed mb-12 font-medium">
            Servicio de Taller GLP en Torrejon de Ardoz para todo tipo de vehículos Diesel o Gasolina.
          </p>
          <div className="flex gap-8">
            <a 
              href="https://www.instagram.com/spaziogreensolutions" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-16 h-16 rounded-[1.5rem] bg-white/5 flex items-center justify-center hover:bg-primary transition-all duration-500 text-white"
            >
              <Instagram size={32} />
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-2xl font-black mb-12 text-primary uppercase tracking-widest">Secciones</h4>
          <ul className="grid gap-8 text-gray-400 text-xl font-bold">
            <li><a href="#servicios" className="hover:text-white transition">Servicios GLP</a></li>
            <li><a href="#diesel" className="hover:text-white transition">Diésel a GLP</a></li>
            <li><a href="#beneficios" className="hover:text-white transition">Ventajas</a></li>
            <li><a href="#consulta" className="hover:text-white transition">Presupuesto Gratis</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-2xl font-black mb-12 text-primary uppercase tracking-widest">Contacto</h4>
          <ul className="grid gap-8 text-gray-400 text-xl font-bold">
            <li className="flex items-start gap-6"><MapPin size={28} className="text-primary mt-1" /> Cabanillas del Campo, Guadalajara</li>
            <li className="flex items-center gap-6"><Phone size={28} className="text-primary" /> +34 655 04 58 51</li>
            <li className="flex items-center gap-6"><Mail size={28} className="text-primary" /> info@spaziogreensolutions.es</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 pt-16 text-center text-gray-600 text-lg font-medium">
        <p>© 2026 Spazio Green Solutions | Servicio Taller GLP en Torrejón de Ardoz.</p>
      </div>
    </div>
  </footer>
);

const App = () => {
  return (
    <div className="min-h-screen bg-white selection:bg-[#101010] selection:text-white">
      <Navbar />
      <FloatingWhatsApp />
      <Hero />
      <ProblemZbe />
      <Services />
      <Benefits />
      <TrustSection />
      <DieselExclusivity />
      <Requirements />
      <ProcessSteps />
      <FAQSection />
      <ConsultationSection />
      <LocalSection />
      <Footer />
    </div>
  );
};

export default App;