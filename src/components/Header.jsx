import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const { pathname } = useLocation()

  return (
    <header className="bg-dark-900/80 backdrop-blur border-b border-dark-700 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold hover:text-primary-400 transition-colors">
          <span className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-sm">L</span>
          Lumba Demo
        </Link>
        <nav className="flex gap-6">
          <Link
            to="/"
            className={`text-sm transition-colors ${pathname === '/' ? 'text-primary-400' : 'text-dark-300 hover:text-white'}`}
          >
            Inicio
          </Link>
          <Link
            to="/gallery"
            className={`text-sm transition-colors ${pathname === '/gallery' ? 'text-primary-400' : 'text-dark-300 hover:text-white'}`}
          >
            Galería
          </Link>
        </nav>
      </div>
    </header>
  )
}
