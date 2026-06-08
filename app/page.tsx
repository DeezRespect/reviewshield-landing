import WaitlistForm from "@/components/WaitlistForm";

// ─── NAVBAR ─────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 py-4 bg-gray-950/80 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center gap-2">
        <span className="text-xl">🛡️</span>
        <span className="font-semibold text-white text-sm tracking-tight">
          ReviewShield
        </span>
      </div>
      <a
        href="#waitlist"
        className="text-xs font-medium bg-emerald-500 hover:bg-emerald-400 text-gray-950 
                   px-4 py-2 rounded-lg transition-colors duration-200"
      >
        Acceso anticipado
      </a>
    </nav>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="relative px-5 pt-32 pb-20 md:pt-40 md:pb-28 max-w-2xl mx-auto text-center overflow-hidden">
      {/* Glow de fondo */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Badge */}
      <div className="animate-fade-up inline-flex items-center gap-2 bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse-slow" />
        Beta abierta · Primeros 20 negocios gratis
      </div>

      {/* Headline */}
      <h1 className="animate-fade-up delay-100 text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-5">
        Tu negocio pierde clientes
        <br />
        por{" "}
        <span className="relative inline-block">
          <span className="text-red-400">reseñas sin responder.</span>
          <svg
            className="absolute -bottom-1 left-0 w-full"
            viewBox="0 0 300 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 6 C60 2, 140 2, 298 6"
              stroke="#f87171"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.5"
            />
          </svg>
        </span>
      </h1>

      {/* Subheadline */}
      <p className="animate-fade-up delay-200 text-lg md:text-xl text-gray-400 leading-relaxed mb-8 max-w-xl mx-auto">
        ReviewShield detecta cada nueva reseña de Google y genera una respuesta
        en <span className="text-white font-medium">tu tono</span> en segundos.
        Vos solo aprobás con un tap.
      </p>

      {/* CTA */}
      <div className="animate-fade-up delay-300 flex flex-col sm:flex-row gap-3 justify-center mb-8">
        <a
          href="#waitlist"
          className="group inline-flex items-center justify-center gap-1.5 bg-emerald-500
                     hover:bg-emerald-400 text-gray-950 font-bold px-8 py-4 rounded-xl
                     text-base transition-all duration-200 active:scale-95
                     shadow-lg shadow-emerald-500/20 hover:shadow-emerald-400/30 hover:shadow-xl"
        >
          Quiero acceso anticipado
          <span className="inline-block transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>

      {/* Microcopy */}
      <p className="animate-fade-up delay-400 text-xs text-gray-500">
        Sin tarjeta de crédito · Beta 100% gratuita · Solo negocios locales
      </p>

      {/* Fake review card — visual demo */}
      <ReviewDemo />
    </section>
  );
}

function ReviewDemo() {
  return (
    <div className="animate-fade-up delay-500 mt-14 text-left max-w-sm mx-auto">
      <p className="text-xs text-gray-600 text-center mb-3 uppercase tracking-wider font-medium">
        Así funciona
      </p>

      {/* Review entrante */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 mb-2">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-7 h-7 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-white">
            M
          </div>
          <div>
            <p className="text-xs font-medium text-white">María González</p>
            <div className="flex gap-0.5">
              {[1, 2, 3].map((s) => (
                <span key={s} className="text-yellow-400 text-xs">
                  ★
                </span>
              ))}
              {[4, 5].map((s) => (
                <span key={s} className="text-gray-700 text-xs">
                  ★
                </span>
              ))}
            </div>
          </div>
          <span className="ml-auto text-xs text-gray-600">hace 2 min</span>
        </div>
        <p className="text-xs text-gray-400 leading-relaxed">
          "Tardaron mucho en atenderme, casi 40 minutos de espera."
        </p>
      </div>

      {/* Flecha */}
      <div className="flex items-center justify-center gap-2 py-1">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-emerald-900" />
        <span className="text-xs text-emerald-500 font-medium">
          🤖 IA generó respuesta
        </span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-emerald-900" />
      </div>

      {/* Respuesta sugerida */}
      <div className="bg-emerald-950/40 border border-emerald-800/40 rounded-2xl p-4">
        <p className="text-xs text-gray-300 leading-relaxed mb-3">
          "Hola María, lamentamos mucho la espera que tuviste que pasar.
          Entendemos lo valioso que es tu tiempo y esto no refleja el estándar
          que queremos darte. ¿Podés contactarnos para compensar tu visita?"
        </p>
        <div className="flex gap-2">
          <button className="flex-1 bg-emerald-500 text-gray-950 text-xs font-semibold py-2 rounded-lg">
            ✓ Publicar
          </button>
          <button className="flex-1 bg-gray-800 text-gray-400 text-xs font-medium py-2 rounded-lg">
            ✏️ Editar
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── HOW IT WORKS ────────────────────────────────────────────────────────────

function HowItWorks() {
  const steps = [
    {
      emoji: "🔔",
      title: "Detectamos la reseña",
      desc: "Monitoreamos tu perfil de Google Business cada 30 minutos, las 24 horas, los 7 días.",
    },
    {
      emoji: "🤖",
      title: "La IA genera la respuesta",
      desc: "En tu tono: formal, empático o cálido. Aprende de tus respuestas aprobadas anteriores.",
    },
    {
      emoji: "✅",
      title: "Vos aprobás con un tap",
      desc: "Te llega una notificación al celular. Revisás, editás si querés, y publicás en Google.",
    },
  ];

  return (
    <section className="px-5 py-16 max-w-2xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">
        Cómo funciona
      </h2>
      <p className="text-gray-500 text-center text-sm mb-10">
        Tres pasos. Sin configuración técnica.
      </p>

      <div className="relative flex flex-col gap-3">
        {/* Línea vertical conectora */}
        <div className="absolute left-8 top-12 bottom-12 w-px bg-gradient-to-b from-emerald-800 via-emerald-900 to-transparent hidden sm:block" />

        {steps.map((step, i) => (
          <div
            key={i}
            className="relative flex items-start gap-4 bg-gray-900/60 border border-gray-800 
                       rounded-2xl p-5 hover:border-gray-700 transition-colors duration-300"
          >
            {/* Número + emoji */}
            <div className="relative flex-shrink-0 w-10 h-10 bg-gray-800 border border-gray-700 rounded-xl flex items-center justify-center text-lg">
              {step.emoji}
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-emerald-500 text-gray-950 text-xs font-bold rounded-full flex items-center justify-center">
                {i + 1}
              </span>
            </div>
            <div>
              <p className="font-semibold text-white mb-1">{step.title}</p>
              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── PAIN POINTS ─────────────────────────────────────────────────────────────

function PainPoints() {
  const pains = [
    {
      before: "😤 Una reseña negativa sin respuesta → el próximo cliente elige otro",
      after: "🛡️ Respondés en minutos, mostrás que te importa",
    },
    {
      before: "⏰ Revisar Google Business manualmente todos los días",
      after: "🔔 Te avisamos automáticamente, vos solo aprobás",
    },
    {
      before: "✍️ Pensar qué escribir cuando estás en el trabajo",
      after: "🤖 La IA escribe por vos, en tu tono, listo para publicar",
    },
  ];

  return (
    <section className="px-5 py-12 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-center mb-2">
        ¿Te suena familiar?
      </h2>
      <p className="text-gray-500 text-center text-sm mb-8">
        ReviewShield transforma cada uno de estos problemas
      </p>
      <div className="flex flex-col gap-3">
        {pains.map((p, i) => (
          <div key={i} className="bg-gray-900/50 border border-gray-800 rounded-2xl p-4">
            <p className="text-sm text-gray-500 mb-2 line-through decoration-red-900">
              {p.before}
            </p>
            <p className="text-sm text-gray-200">{p.after}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── FOR WHO ─────────────────────────────────────────────────────────────────

function ForWho() {
  const types = [
    { emoji: "🏥", label: "Consultorios" },
    { emoji: "💪", label: "Gimnasios" },
    { emoji: "🍽️", label: "Restaurantes" },
    { emoji: "🏨", label: "Hoteles" },
    { emoji: "💇", label: "Peluquerías" },
    { emoji: "🔧", label: "Talleres" },
    { emoji: "🐾", label: "Veterinarias" },
    { emoji: "📚", label: "Instituciones" },
    { emoji: "🏢", label: "Y más..." },
  ];

  return (
    <section className="px-5 py-12 max-w-2xl mx-auto text-center">
      <h2 className="text-2xl font-bold mb-2">¿Para quién es?</h2>
      <p className="text-gray-500 mb-8 text-sm">
        Para cualquier negocio local con perfil de Google Business
      </p>
      <div className="grid grid-cols-3 gap-3">
        {types.map((t) => (
          <div
            key={t.label}
            className="group bg-gray-900/60 border border-gray-800 hover:border-emerald-800/60 
                       rounded-2xl py-5 px-2 flex flex-col items-center gap-2 
                       transition-all duration-300 hover:bg-emerald-950/20"
          >
            <span className="text-2xl">{t.emoji}</span>
            <span className="text-xs font-medium text-gray-400 group-hover:text-gray-200 transition-colors">
              {t.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── PRICING PREVIEW ─────────────────────────────────────────────────────────

function PricingPreview() {
  return (
    <section className="px-5 py-12 max-w-2xl mx-auto text-center">
      <div className="bg-gradient-to-b from-gray-900 to-gray-900/50 border border-gray-800 rounded-3xl p-6 md:p-8">
        <div className="inline-flex items-center gap-2 bg-amber-950/60 border border-amber-800/40 text-amber-400 text-xs font-medium px-3 py-1.5 rounded-full mb-4">
          🔥 Precio fundador — solo por tiempo limitado
        </div>
        <div className="flex items-end justify-center gap-1 mb-1">
          <span className="text-5xl font-bold text-white">$9</span>
          <span className="text-gray-500 mb-2">/mes USD</span>
        </div>
        <p className="text-gray-600 text-xs mb-1">
          <s>Precio público: $22/mes</s>
        </p>
        <p className="text-gray-400 text-sm mb-6">
          Para los primeros 20 fundadores que se unan a la beta
        </p>
        <ul className="text-sm text-gray-300 text-left flex flex-col gap-2 mb-6 max-w-xs mx-auto">
          {[
            "Monitoreo 24/7 de reseñas Google",
            "Respuestas IA ilimitadas",
            "Notificaciones push al instante",
            "Solicitudes de reseña por WhatsApp",
            "Analytics de sentimiento",
            "Soporte directo del fundador",
          ].map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span className="text-emerald-400 font-bold">✓</span>
              {f}
            </li>
          ))}
        </ul>
        <a
          href="#waitlist"
          className="block w-full max-w-xs mx-auto bg-emerald-500 hover:bg-emerald-400 
                     text-gray-950 font-bold py-3.5 rounded-xl text-sm transition-all 
                     duration-200 active:scale-95"
        >
          Asegurar precio fundador →
        </a>
      </div>
    </section>
  );
}

// ─── WAITLIST SECTION ────────────────────────────────────────────────────────

function WaitlistSection() {
  return (
    <section id="waitlist" className="px-5 py-16 max-w-2xl mx-auto">
      <div className="relative bg-gray-900 border border-gray-800 rounded-3xl p-6 md:p-8 overflow-hidden">
        {/* Glow decorativo */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Sumate a la lista de espera
          </h2>
          <p className="text-gray-400 text-sm max-w-sm mx-auto">
            Los primeros{" "}
            <strong className="text-white">20 negocios</strong> entran a la
            beta{" "}
            <strong className="text-emerald-400">completamente gratis</strong>.
            Te contacto yo personalmente cuando esté listo.
          </p>
        </div>

        <WaitlistForm />
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="px-5 py-8 border-t border-gray-900 text-center">
      <p className="text-gray-700 text-xs">
        © {new Date().getFullYear()} ReviewShield · Hecho en Comodoro Rivadavia, Argentina 🇦🇷
      </p>
      <p className="text-gray-500 text-xs mt-1">
        hola@reviewshield.app
      </p>
    </footer>
  );
}

// ─── PAGE ────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <Hero />
      <HowItWorks />
      <PainPoints />
      <ForWho />
      <PricingPreview />
      <WaitlistSection />
      <Footer />
    </main>
  );
}
