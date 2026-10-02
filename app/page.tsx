"use client";
import { InlineWidget } from "react-calendly";
import Image from "next/image";

export default function Home() {
  const calendly = process.env.NEXT_PUBLIC_CALENDLY_URL || "#"; 

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgba(255,102,0,0.25),transparent_60%)]" />
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl bg-orange-500/30" />
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-24 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/15 text-xs text-white/70 mb-6">
            <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" /> GrowthFlow
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-orange-200 to-orange-500">
              Tu negocio no necesita más herramientas. Necesita que todo funcione junto.
            </span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Diseñamos sistemas de crecimiento que conectan adquisición de clientes, ventas, automatización y operación.
            <br/><br/>
            <strong className="text-white">Más oportunidades. Menos trabajo manual. Una operación preparada para escalar.</strong>
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#cta" className="px-8 py-4 rounded-2xl bg-orange-500 text-black font-bold shadow-xl shadow-orange-500/40 hover:bg-orange-600 transition">
              Solicitar diagnóstico
            </a>
            <a href="#metodo" className="px-8 py-4 rounded-2xl border border-white/20 text-white/90 hover:bg-white/5 transition">
              Conocer GrowthFlow
            </a>
          </div>
        </div>
      </section>

      {/* Problema */}
      <section className="py-20 px-6 border-t border-white/10 bg-[#0f0f0f]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">De procesos dispersos a un sistema de crecimiento</h2>
          <p className="text-xl text-white/70 leading-relaxed mb-6">
            Muchas empresas crecen acumulando herramientas, hojas de cálculo, WhatsApp, campañas y procesos manuales.
          </p>
          <p className="text-xl text-white/70 leading-relaxed mb-6">
            El problema no siempre es conseguir otra herramienta.
            <br/>
            El problema es que <strong className="text-orange-400">nada está conectado.</strong>
          </p>
          <p className="text-xl text-white/70 leading-relaxed">
            GrowthFlow analiza cómo llegan tus clientes, cómo los atiendes, cómo vendes y cómo opera tu negocio para construir un sistema más simple, medible y escalable.
          </p>
        </div>
      </section>

      {/* Líneas de Negocio (Soluciones) */}
      <section id="servicios" className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Tres formas en las que podemos ayudarte</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* 1. Adquisición y Funnels */}
            <div className="group p-8 rounded-3xl border border-orange-500/30 bg-gradient-to-br from-white/5 to-transparent hover:border-orange-500/60 hover:shadow-[0_0_30px_rgba(255,102,0,0.35)] transition flex flex-col">
              <div className="text-2xl font-bold mb-4">Adquisición y Funnels</div>
              <p className="text-white/80 mb-6 flex-grow">
                Creamos sistemas para transformar tráfico en oportunidades comerciales.
              </p>
              <ul className="space-y-3 mb-8 text-white/70">
                <li>• Campañas de adquisición</li>
                <li>• Funnels high-ticket</li>
                <li>• Landing pages</li>
                <li>• Estrategia de conversión</li>
                <li>• Remarketing</li>
                <li>• Seguimiento comercial</li>
                <li>• Medición y optimización</li>
              </ul>
              <div className="text-orange-300 font-semibold mb-6">
                Objetivo: generar conversaciones comerciales, no simplemente clics.
              </div>
              <a href="#cta" className="inline-block text-center px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition">
                Quiero generar más oportunidades
              </a>
            </div>

            {/* 2. Automatización Comercial */}
            <div className="group p-8 rounded-3xl border border-orange-500/30 bg-gradient-to-br from-white/5 to-transparent hover:border-orange-500/60 hover:shadow-[0_0_30px_rgba(255,102,0,0.35)] transition flex flex-col">
              <div className="text-2xl font-bold mb-4">Automatización Comercial</div>
              <p className="text-white/80 mb-6 flex-grow">
                Automatizamos las tareas repetitivas que frenan a tu equipo y hacen que prospectos se pierdan.
              </p>
              <ul className="space-y-3 mb-8 text-white/70">
                <li>• CRM y pipelines comerciales</li>
                <li>• Automatizaciones de seguimiento</li>
                <li>• WhatsApp y email</li>
                <li>• Integraciones entre herramientas</li>
                <li>• Inteligencia artificial aplicada</li>
                <li>• Recordatorios y procesos automáticos</li>
                <li>• Dashboards comerciales</li>
              </ul>
              <div className="text-orange-300 font-semibold mb-6">
                Objetivo: que cada oportunidad tenga un siguiente paso.
              </div>
              <a href="#cta" className="inline-block text-center px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition">
                Quiero automatizar mi operación
              </a>
            </div>

            {/* 3. Integración y Transformación Digital */}
            <div className="group p-8 rounded-3xl border border-orange-500/30 bg-gradient-to-br from-white/5 to-transparent hover:border-orange-500/60 hover:shadow-[0_0_30px_rgba(255,102,0,0.35)] transition flex flex-col">
              <div className="text-2xl font-bold mb-4">Integración y Transformación Digital</div>
              <p className="text-white/80 mb-6 flex-grow">
                Cuando las herramientas existentes ya no son suficientes, diseñamos soluciones adaptadas a la forma en que realmente trabaja tu empresa.
              </p>
              <ul className="space-y-3 mb-8 text-white/70">
                <li>• Sistemas internos</li>
                <li>• Portales para clientes</li>
                <li>• Digitalización de procesos</li>
                <li>• Integración de ventas y operación</li>
                <li>• Control de información</li>
                <li>• Dashboards</li>
                <li>• Desarrollo de aplicaciones</li>
                <li>• Arquitecturas personalizadas</li>
              </ul>
              <div className="text-orange-300 font-semibold mb-6">
                No obligamos a tu empresa a adaptarse al software. Construimos tecnología alrededor de tu operación.
              </div>
              <a href="#cta" className="inline-block text-center px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition">
                Quiero analizar mi empresa
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Experiencia y Proyectos */}
      <section id="proyectos" className="py-24 px-6 border-t border-white/10 bg-[#0f0f0f] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Experiencia aplicada en proyectos reales</h2>
            <p className="text-xl text-white/70">
              Hemos trabajado con organizaciones, empresas y proyectos propios para transformar procesos, comunicación y crecimiento mediante tecnología.
            </p>
          </div>

          {/* Logo Wall Monocromático */}
          <div className="flex flex-wrap justify-center gap-12 md:gap-20 mb-16">
            <a href="https://cem.org.mx/" target="_blank" rel="noreferrer" className="text-2xl font-black tracking-widest text-white/40 hover:text-white transition duration-500">CEM / CEDIC</a>
            <a href="https://cindec.com/" target="_blank" rel="noreferrer" className="text-2xl font-black tracking-widest text-white/40 hover:text-white transition duration-500">CINDEC</a>
            <a href="https://www.imperseal.mx/" target="_blank" rel="noreferrer" className="text-2xl font-black tracking-widest text-white/40 hover:text-orange-500 transition duration-500">IMPERSEAL MÉXICO</a>
          </div>

          {/* Tarjetas de Casos */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* CEDIC */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/30 transition flex flex-col">
              <div className="text-sm font-bold tracking-wider text-emerald-400 bg-emerald-400/10 px-4 py-1.5 rounded-full w-fit mb-6 uppercase">
                Institucional
              </div>
              <h3 className="text-2xl font-bold mb-2 flex items-center gap-1.5">
                <a href="https://cem.org.mx/" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition">CEM</a> / 
                <a href="https://cedic.cem.org.mx/" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition">CEDIC ↗</a>
              </h3>
              <div className="text-orange-400 font-medium mb-6">Transformación digital y desarrollo de producto</div>
              <p className="text-white/70 mb-8 flex-grow">
                Diseño y desarrollo de soluciones digitales para apoyar iniciativas de comunicación, formación y vinculación a nivel nacional.
              </p>
              <div>
                <strong className="block text-white mb-2">Soluciones implementadas:</strong>
                <p className="text-white/60 text-sm">Aplicaciones digitales · Automatización · Arquitectura tecnológica · Experiencias de usuario</p>
              </div>
            </div>

            {/* CINDEC */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/30 transition flex flex-col">
              <div className="text-sm font-bold tracking-wider text-blue-400 bg-blue-400/10 px-4 py-1.5 rounded-full w-fit mb-6 uppercase">
                Organización
              </div>
              <h3 className="text-2xl font-bold mb-2">
                <a href="https://cindec.com/" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition inline-flex items-center gap-1">CINDEC ↗</a>
              </h3>
              <div className="text-orange-400 font-medium mb-6">Estrategia y ecosistema digital</div>
              <p className="text-white/70 mb-8 flex-grow">
                Implementación de herramientas y soluciones digitales orientadas a fortalecer la presencia, comunicación y operación de la organización.
              </p>
              <div>
                <strong className="block text-white mb-2">Áreas de trabajo:</strong>
                <p className="text-white/60 text-sm">Estrategia digital · Desarrollo web · Automatización · Comunicación</p>
              </div>
            </div>

            {/* Imperseal */}
            <div className="p-8 rounded-3xl bg-white/5 border border-orange-500/20 hover:border-orange-500/50 transition flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl" />
              <div className="text-sm font-bold tracking-wider text-orange-400 bg-orange-400/10 px-4 py-1.5 rounded-full w-fit mb-6 uppercase">
                Proyecto Propio
              </div>
              <h3 className="text-2xl font-bold mb-2">
                <a href="https://www.imperseal.mx/" target="_blank" rel="noreferrer" className="hover:text-orange-400 transition inline-flex items-center gap-1">Imperseal México ↗</a>
              </h3>
              <div className="text-orange-400 font-medium mb-6">Un negocio construido sobre la infraestructura GrowthFlow</div>
              <p className="text-white/70 mb-8 flex-grow">
                Imperseal funciona también como laboratorio operativo de GrowthFlow: aplicamos nuestros propios sistemas de adquisición, seguimiento comercial, cotización, operación y control para desarrollar una empresa desde dentro.
              </p>
              <div>
                <strong className="block text-white mb-2">Soluciones implementadas:</strong>
                <p className="text-white/60 text-sm">Generación de clientes · CRM · Automatización comercial · Cotizador · Gestión operativa</p>
              </div>
            </div>
          </div>

          <div className="mt-20 text-center">
            <h3 className="text-3xl font-extrabold mb-4">No proponemos tecnología desde la teoría.</h3>
            <p className="text-xl text-white/70 mb-8">La construimos, implementamos y utilizamos en operaciones reales.</p>
            <a href="#cta" className="inline-block px-8 py-4 rounded-2xl bg-white/10 text-white font-bold hover:bg-white/20 transition">
              Conoce cómo podemos ayudarte
            </a>
          </div>
        </div>
      </section>

      {/* Metodología (Cómo trabajamos) */}
      <section id="metodo" className="py-24 px-6 bg-gradient-to-b from-[#000] to-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">No empezamos vendiéndote software</h2>
            <p className="text-xl text-white/70">Empezamos entendiendo cómo funciona tu negocio.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              ['Diagnóstico', 'Identificamos dónde se pierden clientes, tiempo, información y dinero.'],
              ['Arquitectura', 'Diseñamos el sistema de crecimiento y las integraciones necesarias.'],
              ['Implementación', 'Construimos, automatizamos e integramos las herramientas.'],
              ['Optimización', 'Medimos lo que ocurre y mejoramos continuamente el sistema.']
            ].map(([title, desc], i) => (
              <div key={title} className="relative p-8 pt-12 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/40 transition">
                <div className="absolute -top-5 left-6 h-12 w-12 flex items-center justify-center rounded-full bg-orange-500 text-black font-extrabold text-xl shadow-lg">
                  {i + 1}
                </div>
                <div className="text-2xl font-bold mb-4">{title}</div>
                <p className="text-white/70 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visión */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <h2 className="text-4xl font-bold mb-12">Marketing + Tecnología + Operación</h2>
          <p className="text-xl text-white/80 mb-16 max-w-3xl mx-auto">
            GrowthFlow trabaja en la intersección entre tres áreas que normalmente están separadas.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-bold text-orange-400 mb-4">Crecimiento</h3>
              <p className="text-white/80 text-lg">Conseguir oportunidades comerciales.</p>
            </div>
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-bold text-orange-400 mb-4">Tecnología</h3>
              <p className="text-white/80 text-lg">Automatizar e integrar información.</p>
            </div>
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-bold text-orange-400 mb-4">Operación</h3>
              <p className="text-white/80 text-lg">Convertir esas oportunidades en procesos repetibles.</p>
            </div>
          </div>
          
          <p className="mt-16 text-2xl font-semibold text-white/90">
            El resultado es una infraestructura digital diseñada para acompañar el crecimiento de tu empresa.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section id="cta" className="py-24 px-6 relative z-10 bg-[#0f0f0f] border-t border-white/10">
        <div className="max-w-5xl mx-auto rounded-[2.5rem] p-10 md:p-16 bg-gradient-to-r from-orange-600 to-amber-500 text-black shadow-[0_20px_80px_rgba(255,102,0,0.3)]">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8">¿Dónde está frenándose tu crecimiento?</h2>
            
            <div className="text-xl font-medium mb-10 space-y-2 text-black/80">
              <p>Puede ser adquisición.</p>
              <p>Puede ser seguimiento.</p>
              <p>Puede ser operación.</p>
              <p>Puede ser que tus herramientas simplemente no estén hablando entre ellas.</p>
            </div>
            
            <p className="text-2xl font-bold mb-10">Lo primero es identificarlo.</p>
            
            <div className="bg-white p-4 md:p-8 rounded-3xl shadow-xl text-left overflow-hidden">
              <h3 className="text-2xl font-bold mb-4 text-black px-4">Solicita un diagnóstico de GrowthFlow</h3>
              <p className="text-black/70 mb-6 text-lg px-4">
                Analizamos tu proceso comercial y operativo para detectar oportunidades de crecimiento, automatización e integración. Selecciona un horario a continuación:
              </p>
              
              {calendly !== "#" ? (
                <div className="h-[650px] w-full">
                  <InlineWidget url={calendly} styles={{ height: '100%', width: '100%' }} />
                </div>
              ) : (
                <div className="p-8 text-center bg-gray-100 rounded-xl">
                  <p className="text-black/50">El calendario se mostrará aquí cuando configures el enlace.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer Minimalista */}
      <footer className="py-12 px-6 border-t border-white/10 text-center">
        <div className="text-2xl font-extrabold tracking-tight mb-4">GrowthFlow</div>
        <div className="text-white/60 tracking-widest text-sm uppercase">Crecimiento · Automatización · Integración Digital</div>
      </footer>
    </>
  );
}
