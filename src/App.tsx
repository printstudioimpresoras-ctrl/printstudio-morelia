import React from 'react';
import { MessageCircle, ArrowRight, Printer, Layers, Shirt, Wrench, Droplets, Store, MapPin, Phone, Check, Sparkles, ShoppingBag, HeartHandshake, Download, Coffee, PenLine, SprayCan, Hammer } from 'lucide-react';

// Logo oficial — archivo logo_printstudio.png
import logoImg from './assets/12fb0d90c8f7c182-logo_printstudio.png';
// Fachada real del negocio, Local 8 — SOLO en Ubicación y Contacto, al final
import facadeImg from './assets/bcd484a48af9119c-img-u7533678890981801256-1.png';
// Galería — trabajos reales (sin fachada)
import copasImg from './assets/57abfe317e664776-img-u7533678890981801256-2.png';
import jdmImg from './assets/c11eda8dfaaae18c-img-u7533678890981801256-3.png';
import mandilImg from './assets/13fc10476f4bbd5b-img-u7533678890981801256-4.png';
import tazaImg from './assets/51efdb5e1fb0c540-img-u7533678890981801256-5.png';
import lizumbaImg from './assets/3bad83e6d0bc8775-img-u7533678890981801256-6.png';
import lonaImg from './assets/bb96ddb639ed99f9-img-u7533678890981801256-7.png';

const WA = 'https://wa.me/5214431734626';
const WA2 = 'https://wa.me/5217751965018';
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Calle+Erandeni+700+Interior+8%2C+Fracc.+Erandeni%2C+Morelia%2C+Michoac%C3%A1n%2C+M%C3%A9xico';
const CATALOG_PDF = '/CATALOGOPRINTSTUDIOMORELIA2026.pdf';
const shellStyle = { boxSizing: 'border-box' as const, paddingTop: 'var(--safe-area-inset-top)' };

function SectionHead({ num, kicker, title, accent = 'var(--yellow)' }: { num: string; kicker: string; title: string; accent?: string }) {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--navy)] font-display text-2xl tracking-wide text-white">{num}</span>
        <span className="text-xs font-black tracking-[.22em] text-[var(--muted)] [overflow-wrap:anywhere]">{kicker}</span>
      </div>
      <h2 className="mt-4 text-balance text-4xl font-black leading-[.95] tracking-tight sm:text-5xl">{title}</h2>
      <div className="stripe mt-5 h-1.5 w-24 rounded-full" style={{ background: `linear-gradient(90deg, ${accent} 0 55%, var(--cyan) 55% 100%)` }} />
    </div>
  );
}

function CheckItem({ children }: { children: React.ReactNode }) {
  return <li className="flex items-start gap-2.5 text-[15px] leading-relaxed"><Check size={19} className="mt-0.5 shrink-0 text-[var(--magenta)]" /><span>{children}</span></li>;
}

function CatalogDownloadButton({ large = false }: { large?: boolean }) {
  return (
    <a
      href={CATALOG_PDF}
      download="CATALOGOPRINTSTUDIOMORELIA2026.pdf"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--yellow)] font-black text-[#0a2342] shadow-lg shadow-yellow-500/25 transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--navy)]/30 ${large ? 'px-7 py-4 text-base sm:px-8 sm:py-5 sm:text-lg' : 'px-6 py-4 text-base'}`}
    >
      <Download size={22} className="shrink-0" />
      <span className="[overflow-wrap:anywhere]">CATALOGOPRINTSTUDIOMORELIA2026</span>
    </a>
  );
}

export default function App() {
  return (
    <div data-safe-area-inset-root style={shellStyle} className="min-h-screen w-full overflow-x-clip bg-[var(--bg)] text-[var(--ink)]">
      <header data-safe-area-sticky-top style={{ top: 'var(--safe-area-inset-top)' }} className="sticky z-40 border-b border-[var(--line)] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#inicio" className="flex min-w-0 items-center" aria-label="PRINTSTUDIO Toner & Publicidad — Ir al inicio">
            <img src={logoImg} alt="PRINTSTUDIO — Toner & Publicidad" className="h-11 w-auto object-contain sm:h-12" />
          </a>
          <nav className="hidden items-center gap-5 text-sm font-bold text-[var(--muted)] lg:flex" aria-label="Secciones">
            <a href="#quienes" className="hover:text-[var(--navy)]">Quiénes somos</a>
            <a href="#offset" className="hover:text-[var(--navy)]">Offset</a>
            <a href="#digital" className="hover:text-[var(--navy)]">Digital</a>
            <a href="#personalizado" className="hover:text-[var(--navy)]">Personalizado</a>
            <a href="#galeria" className="hover:text-[var(--navy)]">Galería</a>
            <a href="#impresoras" className="hover:text-[var(--navy)]">Impresoras</a>
            <a href="#contacto" className="hover:text-[var(--navy)]">Contacto</a>
          </nav>
          <a href={WA} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-2.5 text-sm font-black text-[#0a2342] shadow-sm"> <MessageCircle size={18} /> WhatsApp</a>
        </div>
      </header>

      <main id="inicio">
        {/* HERO — LOGO REAL, GRANDE, CENTRADO, SOBRE FONDO BLANCO LIMPIO */}
        <section className="border-b border-[var(--line)] bg-white">
          <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 sm:py-16 lg:py-20">
            <span className="inline-flex flex-wrap items-center justify-center rounded-full bg-[var(--yellow)] px-4 py-2 text-xs font-black tracking-[.14em] text-[#0a2342]">PRECIOS CLIENTE / CORPORATIVO · CATÁLOGO CORPORATIVO 2026</span>

            <div className="mt-8 flex flex-col items-center">
              <img src={logoImg} alt="Logo oficial PRINTSTUDIO: impresora azul marino con gotas magenta, cyan y amarilla, texto PRINTSTUDIO con la S en amarillo y debajo TONER & PUBLICIDAD" className="w-full max-w-[520px] object-contain sm:max-w-[640px] lg:max-w-[720px]" />
            </div>

            <h2 className="text-balance mx-auto mt-8 max-w-2xl text-3xl font-black leading-[1.05] sm:text-5xl">Impulsamos tu negocio con creatividad que vende</h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">Diseño, publicidad, soluciones de impresión, venta y renta de impresoras y una comercializadora joven. Todo lo que tu negocio necesita, en un solo lugar.</p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <CatalogDownloadButton large />
              <a href={WA} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-4 font-black text-[#0a2342] shadow-lg shadow-green-500/20"><MessageCircle /> Cotizar por WhatsApp</a>
              <a href={WA2} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border-2 border-[#25d366] px-6 py-4 font-black text-[#0a2342]">Cotizar al (77) 5196-5018</a>
              <a href="#quienes" className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--navy)] px-6 py-4 font-black text-[var(--navy)]">Ver el catálogo <ArrowRight size={18} /></a>
            </div>
            <div className="mt-7 flex flex-wrap justify-center gap-2 text-xs font-black tracking-widest"><span className="rounded-full bg-[var(--navy)] px-3 py-1.5 text-white">IMPRESIÓN</span><span className="rounded-full bg-[var(--magenta)] px-3 py-1.5 text-white">PERSONALIZADO</span><span className="rounded-full bg-[var(--yellow)] px-3 py-1.5 text-[#0a2342]">GRAN FORMATO</span><span className="rounded-full bg-[var(--cyan)] px-3 py-1.5 text-white">COMERCIALIZADORA</span></div>
          </div>
        </section>

        {/* 01 QUIÉNES SOMOS */}
        <section id="quienes" className="bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHead num="01" kicker="¿QUIÉNES SOMOS?" title="¿Quiénes somos?" accent="var(--magenta)" />
            <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
              <div className="rounded-[28px] border border-[var(--line)] bg-white p-6 sm:p-9">
                <p className="text-xl leading-relaxed font-semibold sm:text-2xl">Somos una agencia creativa especializada en diseño, publicidad, soluciones de impresión, venta y renta de impresoras y una comercializadora joven. ¿Algún proyecto de comunicación visual entre manos, compra de suministros para tu empresa? Conócenos.</p>
                <div className="stripe mt-7 h-1.5 w-full rounded-full" />
                <p className="mt-5 text-[var(--muted)] leading-relaxed">Un solo equipo para tu comunicación visual, tus impresos, tus promocionales y el equipamiento de tu empresa.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {[{ icon: Printer, t: 'Diseño y publicidad', d: 'Comunicación visual para tu negocio.' }, { icon: Layers, t: 'Soluciones de impresión', d: 'Offset, digital y gran formato.' }, { icon: Wrench, t: 'Venta y renta', d: 'Impresoras y multifuncionales.' }, { icon: Store, t: 'Comercializadora joven', d: 'Amplio catálogo de marcas y productos.' }].map((x) => { const Icon = x.icon; return <div key={x.t} className="rounded-3xl border border-[var(--line)] bg-white p-5"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--navy)] text-white"><Icon size={22} /></span><h3 className="mt-4 text-lg font-black">{x.t}</h3><p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{x.d}</p></div>; })}
              </div>
            </div>
          </div>
        </section>

        {/* 02 OFFSET */}
        <section id="offset" className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHead num="02" kicker="IMPRESIÓN OFFSET" title="Impresión Offset" accent="var(--yellow)" />
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--muted)]">Soluciones de impresión tradicional de alta definición y tirajes corporativos.</p>
            <div className="mt-10 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
              <div className="rounded-[28px] bg-[var(--navy)] p-6 text-white sm:p-8">
                <h3 className="font-display text-3xl tracking-wide">LO QUE INCLUYE</h3>
                <ul className="mt-5 space-y-3">
                  <CheckItem>Diseño personalizado</CheckItem>
                  <CheckItem>CTP (directo a plancha)</CheckItem>
                  <CheckItem>Impresión de alta calidad</CheckItem>
                  <CheckItem>Acabados (plegados, encuadernación, barniz, laminados...)</CheckItem>
                </ul>
                <div className="mt-7 rounded-2xl bg-white/10 p-5">
                  <p className="text-xs font-black tracking-[.22em] text-[var(--yellow)]">FOLLETOS COMERCIALES</p>
                  <p className="mt-2 text-xl font-black">Dípticos y Trípticos</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/80">Folletos comerciales para presentar tu negocio, tus servicios y tus promociones.</p>
                </div>
              </div>
              <div className="overflow-hidden rounded-[28px] border border-[var(--line)]">
                <div className="border-b border-[var(--line)] bg-[var(--surface)] px-6 py-5"><h3 className="text-lg font-black">Papelería, sustratos, gramajes y formatos</h3></div>
                <dl>
                  <div className="grid gap-2 border-b border-[var(--line)] px-6 py-5 sm:grid-cols-[180px_1fr]"><dt className="font-black text-[var(--navy)]">Papelería y Publicidad</dt><dd className="leading-relaxed text-[var(--muted)]">Recetas médicas, Notas de remisión, Carpetas personalizadas, Tarjetas de presentación (con o sin diseño), Flyers, Sellos de tampón y automáticos...</dd></div>
                  <div className="grid gap-2 border-b border-[var(--line)] px-6 py-5 sm:grid-cols-[180px_1fr]"><dt className="font-black text-[var(--navy)]">Sustratos y Papeles</dt><dd className="leading-relaxed text-[var(--muted)]">Papel estucado (mate o brillo) u offset</dd></div>
                  <div className="grid gap-2 border-b border-[var(--line)] px-6 py-5 sm:grid-cols-[180px_1fr]"><dt className="font-black text-[var(--navy)]">Gramajes Disponibles</dt><dd className="leading-relaxed text-[var(--muted)]">Diferentes gramajes (80, 90, 135, 150, 170, 200 grs.)</dd></div>
                  <div className="grid gap-2 px-6 py-5 sm:grid-cols-[180px_1fr]"><dt className="font-black text-[var(--navy)]">Formatos</dt><dd className="leading-relaxed text-[var(--muted)]">Formatos estándar o tamaños personalizados</dd></div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* 03 DIGITAL */}
        <section id="digital" className="bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHead num="03" kicker="IMPRESIÓN DIGITAL" title="Impresión Digital — Pequeño y Gran Formato" accent="var(--cyan)" />
            <p className="mt-6 max-w-2xl text-2xl font-black text-[var(--navy)]">Una necesidad, una solución.</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <article className="rounded-[28px] border border-[var(--line)] bg-white p-6 sm:p-8">
                <span className="inline-flex rounded-full bg-[var(--yellow)] px-3 py-1 text-xs font-black tracking-widest text-[#0a2342]">PEQUEÑO FORMATO</span>
                <h3 className="mt-4 text-2xl font-black">Para el día a día de tu negocio</h3>
                <ul className="mt-5 space-y-2.5"><CheckItem>Impresión a color A4, carta y tabloide</CheckItem><CheckItem>Monocromática</CheckItem><CheckItem>Flyers</CheckItem><CheckItem>Carpetas</CheckItem><CheckItem>Diplomas</CheckItem><CheckItem>Invitaciones</CheckItem><CheckItem>Sublimación</CheckItem><CheckItem>Etiquetas en papel adhesivo</CheckItem></ul>
              </article>
              <article className="rounded-[28px] bg-[var(--navy)] p-6 text-white sm:p-8">
                <span className="inline-flex rounded-full bg-[var(--magenta)] px-3 py-1 text-xs font-black tracking-widest text-white">GRAN FORMATO</span>
                <h3 className="mt-4 text-2xl font-black">Para que te vean desde lejos</h3>
                <ul className="mt-5 space-y-2.5"><CheckItem>Impresión en lona</CheckItem><CheckItem>Para sublimación</CheckItem><CheckItem>Vinil (mate o brillo)</CheckItem><CheckItem>Vinil microperforado</CheckItem><CheckItem>Vinil holográfico</CheckItem><CheckItem>Vinil transparente</CheckItem></ul>
              </article>
            </div>
          </div>
        </section>

        {/* 04 PERSONALIZADO */}
        <section id="personalizado" className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHead num="04" kicker="PERSONALIZADO" title="Personalizado" accent="var(--magenta)" />
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--muted)]">Personalización integral de textiles y artículos promocionales.</p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <div className="rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-6"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--magenta)] text-white"><Shirt size={22} /></span><h3 className="mt-4 text-xl font-black">Artículos</h3><ul className="mt-3 space-y-2 text-[15px] leading-relaxed"><li>Playeras</li><li>Termos</li><li>Tazas</li><li>Gorras</li><li>Sudaderas</li><li className="font-bold">Y muchos más.</li></ul></div>
              <div className="rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-6"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--yellow)] text-[#0a2342]"><Layers size={22} /></span><h3 className="mt-4 text-xl font-black">Materiales</h3><ul className="mt-3 space-y-2 text-[15px] leading-relaxed"><li>Algodón</li><li>Poliéster</li><li>Piqué</li><li>Brush</li><li>Bombay</li></ul></div>
              <div className="rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-6"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--cyan)] text-white"><Sparkles size={22} /></span><h3 className="mt-4 text-xl font-black">Técnicas</h3><ul className="mt-3 space-y-2 text-[15px] leading-relaxed"><li>DTF textil</li><li>Sublimación</li><li>Fullprint</li><li>DTF UV</li><li>Bordado</li><li>Grabado láser</li><li>Vinil de corte</li></ul></div>
            </div>
            <div className="mt-6 overflow-hidden rounded-[28px] bg-[var(--navy)] px-6 py-8 text-center text-white sm:px-10 sm:py-10">
              <p className="font-display text-3xl leading-[.95] tracking-wide sm:text-5xl">TODO LO QUE TU NEGOCIO NECESITA <span className="text-[var(--yellow)]">EN UN SOLO LUGAR</span></p>
              <p className="mt-3 text-lg font-bold text-white/90">Queremos que veas más — ¡Y más!</p>
            </div>
          </div>
        </section>

        {/* GALERÍA — solo trabajos reales, SIN fachada */}
        <section id="galeria" className="bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHead num="★" kicker="GALERÍA" title="Trabajos Reales" accent="var(--yellow)" />
            <p className="mt-6 max-w-2xl leading-relaxed text-[var(--muted)]">Trabajos reales de PRINTSTUDIO. Cada foto en su propia tarjeta, con su etiqueta.</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <article className="overflow-hidden rounded-[26px] border border-[var(--line)] bg-white shadow-sm">
                <div className="aspect-[4/3] overflow-hidden bg-[#eef2f7]"><img src={mandilImg} alt="Mandil bordado con el mensaje ¿Puedo Ayudarte? Te atiendo con gusto" className="h-full w-full object-cover" /></div>
                <div className="p-5"><span className="rounded-full bg-[var(--navy)] px-3 py-1 text-[11px] font-black tracking-widest text-white">BORDADO</span><h3 className="mt-3 text-xl font-black leading-tight">Mandil bordado</h3><p className="mt-1 leading-relaxed text-[var(--muted)]">“¿Puedo Ayudarte? Te atiendo con gusto”</p></div>
              </article>
              <article className="overflow-hidden rounded-[26px] border border-[var(--line)] bg-white shadow-sm">
                <div className="aspect-[4/3] overflow-hidden bg-[#eef2f7]"><img src={lonaImg} alt="Lona gran formato Autos Seminuevos Valpuesta" className="h-full w-full object-cover" /></div>
                <div className="p-5"><span className="rounded-full bg-[var(--magenta)] px-3 py-1 text-[11px] font-black tracking-widest text-white">LONA · GRAN FORMATO</span><h3 className="mt-3 text-xl font-black leading-tight">Lona gran formato</h3><p className="mt-1 leading-relaxed text-[var(--muted)]">Autos Seminuevos Valpuesta</p></div>
              </article>
              <article className="overflow-hidden rounded-[26px] border border-[var(--line)] bg-white shadow-sm">
                <div className="aspect-[4/3] overflow-hidden bg-[#eef2f7]"><img src={copasImg} alt="Copas personalizadas Telebachillerato Michoacán Generación 2023-2026" className="h-full w-full object-cover" /></div>
                <div className="p-5"><span className="rounded-full bg-[var(--cyan)] px-3 py-1 text-[11px] font-black tracking-widest text-white">COPAS PERSONALIZADAS</span><h3 className="mt-3 text-xl font-black leading-tight">Copas personalizadas</h3><p className="mt-1 leading-relaxed text-[var(--muted)]">Telebachillerato Michoacán · Generación 2023-2026</p></div>
              </article>
              <article className="overflow-hidden rounded-[26px] border border-[var(--line)] bg-white shadow-sm">
                <div className="aspect-[4/3] overflow-hidden bg-[#eef2f7]"><img src={tazaImg} alt="Taza Erandeni Cocina Desde 2007" className="h-full w-full object-cover" /></div>
                <div className="p-5"><span className="rounded-full bg-[var(--yellow)] px-3 py-1 text-[11px] font-black tracking-widest text-[#0a2342]">TAZA · SUBLIMACIÓN</span><h3 className="mt-3 text-xl font-black leading-tight">Taza personalizada</h3><p className="mt-1 leading-relaxed text-[var(--muted)]">Erandeni Cocina · Desde 2007</p></div>
              </article>
              <article className="overflow-hidden rounded-[26px] border border-[var(--line)] bg-white shadow-sm">
                <div className="aspect-[4/3] overflow-hidden bg-[#eef2f7]"><img src={lizumbaImg} alt="Playera rosa LIZUMBA" className="h-full w-full object-cover" /></div>
                <div className="p-5"><span className="rounded-full bg-[var(--magenta)] px-3 py-1 text-[11px] font-black tracking-widest text-white">PLAYERA</span><h3 className="mt-3 text-xl font-black leading-tight">Playera rosa</h3><p className="mt-1 leading-relaxed text-[var(--muted)]">LIZUMBA</p></div>
              </article>
              <article className="overflow-hidden rounded-[26px] border border-[var(--line)] bg-white shadow-sm">
                <div className="aspect-[4/3] overflow-hidden bg-[#eef2f7]"><img src={jdmImg} alt="Playera y vaso JDM INDEP. Taller Automotriz" className="h-full w-full object-cover" /></div>
                <div className="p-5"><span className="rounded-full bg-[var(--navy)] px-3 py-1 text-[11px] font-black tracking-widest text-white">PLAYERA + VASO</span><h3 className="mt-3 text-xl font-black leading-tight">Playera + vaso</h3><p className="mt-1 leading-relaxed text-[var(--muted)]">JDM INDEP. · Taller Automotriz</p></div>
              </article>
            </div>
          </div>
        </section>

        {/* 05 IMPRESORAS */}
        <section id="impresoras" className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHead num="05" kicker="IMPRESORAS Y COMPUTADORAS" title="Impresoras y Computadoras — Venta / Renta / Reparación" accent="var(--cyan)" />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <div className="rounded-[28px] bg-[var(--navy)] p-6 text-white sm:p-7"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--yellow)] text-[#0a2342]"><Printer size={22} /></span><h3 className="mt-4 text-xl font-black">Renta de Multifuncionales</h3><p className="mt-2 leading-relaxed text-white/85">Instalación integral para tu empresa, sin comprar equipo.</p></div>
              <div className="rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-7"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--magenta)] text-white"><Wrench size={22} /></span><h3 className="mt-4 text-xl font-black">Instalación Integral</h3><p className="mt-2 leading-relaxed text-[var(--muted)]">Instalamos tu multifuncional nuevo, incluye mantenimiento y consumibles.</p><h3 className="mt-5 text-xl font-black">Equipamiento a Medida</h3><p className="mt-2 leading-relaxed text-[var(--muted)]">El equipo adecuado para la operación de tu empresa.</p></div>
              <div className="rounded-[28px] border-2 border-[var(--yellow)] bg-[#fff8d6] p-6 sm:p-7"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--yellow)] text-[#0a2342]"><ShoppingBag size={22} /></span><h3 className="mt-4 text-xl font-black">Esquema de Pago</h3><p className="mt-2 font-display text-3xl leading-none tracking-wide text-[var(--navy)]">PAGA SOLO LO QUE IMPRIMES</p><p className="mt-3 text-2xl font-black text-[var(--magenta)]">30 centavos</p><p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">Por impresión, con el esquema de renta de multifuncionales.</p></div>
            </div>
          </div>
        </section>

        {/* 06 CONSUMIBLES */}
        <section id="consumibles" className="bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHead num="06" kicker="CONSUMIBLES" title="Consumibles" accent="var(--yellow)" />
            <div className="mt-10 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
              <div className="rounded-[28px] border border-[var(--line)] bg-white p-6 sm:p-8"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--navy)] text-white"><Droplets size={24} /></span><h3 className="mt-4 text-2xl font-black">Todas las marcas de tóner y cartuchos de tinta.</h3><p className="mt-2 leading-relaxed text-[var(--muted)]">Originales y compatibles.</p></div>
              <div className="flex flex-wrap content-center items-center gap-3">
                {['HP', 'Epson', 'Canon', 'Brother', 'Samsung', 'Xerox'].map((b, i) => <span key={b} className={`rounded-full px-6 py-4 font-display text-2xl tracking-wide shadow-sm sm:text-3xl ${i % 3 === 0 ? 'bg-[var(--navy)] text-white' : i % 3 === 1 ? 'bg-[var(--magenta)] text-white' : 'bg-[var(--yellow)] text-[#0a2342]'}`}>{b}</span>)}
              </div>
            </div>
          </div>
        </section>

        {/* 07 COMERCIALIZADORA — COMPLETA, CON SUS 4 LÍNEAS */}
        <section id="comercializadora" className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHead num="07" kicker="NUEVO SERVICIO" title="Nuevo Servicio — Comercializadora" accent="var(--magenta)" />
            <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.15fr]">
              <div className="rounded-[28px] bg-[var(--navy)] p-6 text-white sm:p-8">
                <p className="text-xl leading-relaxed font-semibold sm:text-2xl">Somos una comercializadora joven.</p>
                <p className="mt-4 leading-relaxed text-white/85">Contamos con amplio catálogo de marcas y productos, precios competitivos y atención personalizada.</p>
                <div className="stripe mt-7 h-1.5 w-full rounded-full" />
                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                  <div><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--cyan)] text-white"><Store size={22} /></span><h3 className="mt-3 font-black">Amplio catálogo</h3><p className="mt-1 text-sm leading-relaxed text-white/75">De marcas y productos.</p></div>
                  <div><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--yellow)] text-[#0a2342]"><ShoppingBag size={22} /></span><h3 className="mt-3 font-black">Precios competitivos</h3><p className="mt-1 text-sm leading-relaxed text-white/75">Para tu empresa.</p></div>
                  <div><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--magenta)] text-white"><HeartHandshake size={22} /></span><h3 className="mt-3 font-black">Atención personalizada</h3><p className="mt-1 text-sm leading-relaxed text-white/75">De principio a fin.</p></div>
                </div>
                <a href={WA} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-4 font-black text-[#0a2342] shadow-lg"><MessageCircle size={20} /> Cotización sin compromiso</a>
              </div>
              <div>
                <h3 className="text-xl font-black">Nuestras 4 líneas de productos</h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <article className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--yellow)] text-[#0a2342]"><Coffee size={24} /></span><h4 className="mt-4 text-xl font-black">Cafetería</h4><p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">Todo para tu cafetería y tu oficina.</p><span className="mt-4 inline-flex rounded-full bg-[var(--navy)] px-3 py-1 text-[11px] font-black tracking-widest text-white">LÍNEA 01</span></article>
                  <article className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--magenta)] text-white"><PenLine size={24} /></span><h4 className="mt-4 text-xl font-black">Papelería</h4><p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">Papelería para tu negocio y tu escuela.</p><span className="mt-4 inline-flex rounded-full bg-[var(--navy)] px-3 py-1 text-[11px] font-black tracking-widest text-white">LÍNEA 02</span></article>
                  <article className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--cyan)] text-white"><Hammer size={24} /></span><h4 className="mt-4 text-xl font-black">Ferretería</h4><p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">Ferretería para tu taller y tu empresa.</p><span className="mt-4 inline-flex rounded-full bg-[var(--navy)] px-3 py-1 text-[11px] font-black tracking-widest text-white">LÍNEA 03</span></article>
                  <article className="rounded-3xl border-2 border-[var(--yellow)] bg-[#fff8d6] p-6"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--navy)] text-white"><SprayCan size={24} /></span><h4 className="mt-4 text-xl font-black leading-tight">Productos de limpieza (a granel)</h4><p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">Limpieza a granel para tu negocio.</p><span className="mt-4 inline-flex rounded-full bg-[var(--magenta)] px-3 py-1 text-[11px] font-black tracking-widest text-white">LÍNEA 04</span></article>
                </div>
                <p className="mt-5 text-center text-lg font-black text-[var(--navy)]">Y mucho más...</p>
              </div>
            </div>
          </div>
        </section>

        {/* DESCARGAR CATÁLOGO — ANTES DE UBICACIÓN */}
        <section aria-label="Descargar catálogo" className="bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20">
            <div className="rounded-[28px] bg-[var(--navy)] px-6 py-10 text-center text-white sm:px-10">
              <p className="text-xs font-black tracking-[.22em] text-[var(--yellow)]">CATÁLOGO CORPORATIVO 2026</p>
              <h2 className="text-balance mx-auto mt-3 max-w-2xl font-display text-4xl leading-[.95] tracking-wide sm:text-5xl">LLÉVATE EL CATÁLOGO COMPLETO</h2>
              <p className="mx-auto mt-3 max-w-xl leading-relaxed text-white/85">Precios cliente / corporativo, servicios y trabajos reales de PRINTSTUDIO en un solo archivo PDF.</p>
              <div className="mt-7 flex justify-center"><CatalogDownloadButton large /></div>
              <p className="mt-4 text-sm text-white/70 [overflow-wrap:anywhere]">Archivo: CATALOGOPRINTSTUDIOMORELIA2026.pdf</p>
            </div>
          </div>
        </section>

        {/* FINAL ÚNICA - UBICACIÓN Y CONTACTO — AQUÍ SÍ VA LA FACHADA */}
        <section id="contacto" className="border-t-4 border-[var(--navy)] bg-[var(--surface)]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <SectionHead num="●" kicker="UBICACIÓN Y CONTACTO" title="Ubicación y Contacto" accent="var(--cyan)" />
            <div className="mt-10 grid items-start gap-8 lg:grid-cols-2">
              <figure className="overflow-hidden rounded-[28px] border-4 border-[var(--navy)] bg-white shadow-xl">
                <img src={facadeImg} alt="Foto real de la fachada del negocio, local 8 con letrero grande PRINTSTUDIO, toldo y ventanales con Computadoras, Impresoras, Tintas, Tóner, Artículos Personalizados, Copiadoras, PC's y Sublimación" className="block aspect-[4/3] w-full object-cover" />
                <figcaption className="bg-[var(--navy)] px-5 py-4 text-center font-display text-2xl tracking-wide text-white">LOCAL 8 · PRINT<span className="text-[var(--yellow)]">STUDIO</span></figcaption>
              </figure>
              <div className="space-y-4">
                <div className="rounded-[28px] border border-[var(--line)] bg-white p-6"><div className="flex gap-4"><MapPin className="shrink-0 text-[var(--magenta)]" size={26} /><div><h3 className="text-lg font-black">Dirección</h3><p className="mt-1 text-lg leading-relaxed">Calle Erandeni 700, Interior 8, Fracc. Erandeni, Morelia, Michoacán</p><a href={MAPS} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-1 font-black text-[var(--navy)]">Cómo llegar <ArrowRight size={16} /></a></div></div></div>
                <div className="rounded-[28px] border border-[var(--line)] bg-white p-6"><div className="flex gap-4"><Phone className="shrink-0 text-[var(--magenta)]" size={26} /><div><h3 className="text-lg font-black">Teléfonos</h3><p className="mt-1 text-lg leading-relaxed [overflow-wrap:anywhere]"><a href="tel:+524431734626" className="font-black text-[var(--navy)]">(44) 3173-4626</a><span className="text-[var(--muted)]"> | </span><a href="tel:+527751965018" className="font-black text-[var(--navy)]">(77) 5196-5018</a></p><p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">Escríbenos por WhatsApp para cotizar sin compromiso.</p><div className="mt-3 flex flex-wrap gap-2"><a href={WA} target="_blank" rel="noopener" className="rounded-full bg-[#25d366] px-4 py-2 text-sm font-black text-[#0a2342]">WhatsApp 443 173 4626</a><a href={WA2} target="_blank" rel="noopener" className="rounded-full bg-[#25d366] px-4 py-2 text-sm font-black text-[#0a2342]">WhatsApp 775 196 5018</a></div></div></div></div>
                <div className="rounded-[28px] bg-[var(--navy)] p-6 text-white"><p className="text-xs font-black tracking-[.22em] text-[var(--yellow)]">EN LA FACHADA TAMBIÉN SE LEE</p><div className="mt-3 flex flex-wrap gap-2">{['Computadoras', 'Impresoras', 'Tintas', 'Tóner', 'Artículos Personalizados', 'Copiadoras', "PC's", 'Sublimación'].map((s) => <span key={s} className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold">{s}</span>)}</div></div>
                <a href={WA} target="_blank" rel="noopener" className="flex items-center justify-between rounded-full bg-[#25d366] px-6 py-4 font-black text-[#0a2342] shadow-lg"><span>Avísanos que vas en camino</span><MessageCircle /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--navy)] text-white"><div className="mx-auto max-w-7xl px-4 py-10 text-center sm:px-6"><div className="mx-auto w-fit rounded-2xl bg-white px-5 py-3"><img src={logoImg} alt="PRINTSTUDIO — Toner & Publicidad" className="h-16 w-auto object-contain sm:h-20" /></div><p className="mt-5 text-white/80">PRINTSTUDIO Toner &amp; Publicidad - Catálogo Corporativo 2026</p><p className="mt-2 text-sm text-white/70">Calle Erandeni 700, Interior 8, Fracc. Erandeni, Morelia, Michoacán · (44) 3173-4626 | (77) 5196-5018</p><div className="stripe mx-auto mt-5 h-1.5 w-28 rounded-full" /></div></footer>

      <a href={WA} target="_blank" rel="noopener" aria-label="Abrir WhatsApp de PRINTSTUDIO para cotización sin compromiso" className="fixed bottom-5 right-5 z-50 flex max-w-[calc(100vw-2.5rem)] items-center gap-2 rounded-full bg-[#25d366] px-4 py-3 font-black text-[#0a2342] shadow-2xl shadow-black/40 ring-4 ring-white/60 transition hover:scale-[1.03]"><MessageCircle size={24} className="shrink-0" /><span className="text-sm leading-tight [overflow-wrap:anywhere]">Cotización sin compromiso</span></a>
    </div>
  );
}
