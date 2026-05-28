import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/30 via-dark-950 to-dark-950" />
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Construí{' '}
              <span className="bg-gradient-to-r from-primary-400 to-blue-300 bg-clip-text text-transparent">
                más rápido
              </span>{' '}
              con agentes AI
            </h1>
            <p className="text-lg text-dark-300 mb-8 leading-relaxed">
              Lumba Core es la red de agentes AI que audita, estructura y acelera tu trabajo. 
              Branding, marketing y producto digital desde un mismo sistema.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/gallery"
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 rounded-lg font-medium transition-colors"
              >
                Ver Galería
              </Link>
              <a
                href="#features"
                className="px-6 py-3 border border-dark-600 hover:border-dark-400 rounded-lg font-medium transition-colors"
              >
                Conocer más
              </a>
            </div>
          </div>
        </div>
        {/* Decorative grid */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-10">
          <div className="grid grid-cols-6 gap-px h-full">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="bg-primary-400/20 rounded" />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">¿Por qué Lumba Core?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Auditoría Automática', desc: 'Cada entregable pasa por un agente auditor antes de salir. Sin excepciones.' },
            { title: 'Brief Obsesivo', desc: 'No arrancamos sin tener claro el objetivo, audiencia y criterios de éxito.' },
            { title: 'Memoria Persistente', desc: 'Cada cliente y proyecto tiene su memoria. Nunca empezás de cero.' },
          ].map((f) => (
            <div key={f.title} className="bg-dark-800 border border-dark-700 rounded-xl p-6 hover:border-primary-600/30 transition-colors">
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-dark-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-dark-900/50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para verlo en acción?</h2>
          <p className="text-dark-400 mb-8">
            Explorá la galería de imágenes con ABM completo — subí, editá y eliminá imágenes al instante.
          </p>
          <Link
            to="/gallery"
            className="inline-block px-8 py-3 bg-primary-600 hover:bg-primary-700 rounded-lg font-medium transition-colors"
          >
            Ir a la Galería →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-800 py-8 text-center text-dark-500 text-sm">
        Built with ⚡ by Lumba Core • OpenClaw Edition
      </footer>
    </div>
  )
}
