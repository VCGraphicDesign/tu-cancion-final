import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Home, LayoutDashboard, Menu, X, Music, Music2 } from 'lucide-react';
import { authService } from '../services/firebase';

const VISITS_ENDPOINT = 'https://abacus.jasoncameron.dev/hit/tucancion.app/visitas';
let visitsRequestPromise: Promise<number | null> | null = null;

const fetchVisitsOnce = (): Promise<number | null> => {
  if (!visitsRequestPromise) {
    visitsRequestPromise = fetch(VISITS_ENDPOINT)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) =>
        typeof data?.value === 'number' && Number.isFinite(data.value) ? data.value : null
      )
      .catch(() => null);
  }
  return visitsRequestPromise;
};

interface LayoutProps {
  user: any; 
  onLogout: () => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [visits, setVisits] = useState<number | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;

    fetchVisitsOnce().then((value) => {
      if (isMountedRef.current && value !== null) {
        setVisits(value);
      }
    });

    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // URL de tu logo
  const logoUrl = "https://firebasestorage.googleapis.com/v0/b/tu-cancion-final.firebasestorage.app/o/imagenes%2FLogo_Tu_Cancion_3D_png_redimencionada_sin%20fondo.png?alt=media&token=ce000dcc-c18d-47a1-a9ec-e228fe03e5cc";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* HEADER: Botón Admin intacto entre Inicio y Ejemplos */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 py-4 shadow-sm">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
        >
          <span
            className="header-note-drift text-[#64748b] top-[20%]"
            style={{ ['--note-opacity' as string]: '0.50', animationDuration: '32s', animationDelay: '-6s' }}
          >
            <Music size={22} strokeWidth={1.9} />
          </span>
          <span
            className="header-note-drift hidden sm:inline-flex text-[#64748b] top-[52%]"
            style={{ ['--note-opacity' as string]: '0.50', animationDuration: '38s', animationDelay: '-19s' }}
          >
            <Music2 size={26} strokeWidth={2} />
          </span>
          <span
            className="header-note-drift text-[#64748b] top-[76%]"
            style={{ ['--note-opacity' as string]: '0.50', animationDuration: '28s', animationDelay: '-14s' }}
          >
            <Music size={20} strokeWidth={1.8} />
          </span>
          <span
            className="header-note-drift hidden md:inline-flex text-[#64748b] top-[26%]"
            style={{ ['--note-opacity' as string]: '0.50', animationDuration: '36s', animationDelay: '-25s' }}
          >
            <Music2 size={22} strokeWidth={1.9} />
          </span>
          <span
            className="header-note-drift text-[#64748b] top-[50%]"
            style={{ ['--note-opacity' as string]: '0.50', animationDuration: '30s', animationDelay: '-2s' }}
          >
            <Music size={24} strokeWidth={2} />
          </span>
          <span
            className="header-note-drift hidden lg:inline-flex text-[#64748b] top-[72%]"
            style={{ ['--note-opacity' as string]: '0.50', animationDuration: '34s', animationDelay: '-29s' }}
          >
            <Music2 size={25} strokeWidth={1.9} />
          </span>
        </div>

        <div className="container mx-auto px-6 flex items-center justify-between relative z-10">
          
          {/* LOGO: Mantiene dimensiones h-[135px] y min-width 180px */}
          <Link to="/" className="flex items-center lg:ml-[3cm]">
            <img 
              src={logoUrl} 
              alt="Tu Canción Logo" 
              className="h-[135px] w-auto object-contain"
              style={{ minWidth: '180px' }}
            />
          </Link>

          {/* NAVEGACIÓN: Sin cambios, Admin presente */}
          <nav className="hidden md:flex items-center md:gap-4 lg:gap-8 xl:mr-20">
            <Link to="/" className="text-[17px] font-bold text-[#1e5d4d] flex items-center gap-2">
              <Home size={20} />
              Inicio
            </Link>

            {user && user.email === 'admin@tucancion.app' && (
              <Link 
                to="/admin"
                className="text-[17px] font-bold text-[#1e5d4d] flex items-center gap-2"
              >
                <LayoutDashboard size={20} />
                Admin
              </Link>
            )}

            <Link to="/examples" className="text-[17px] font-bold text-[#1e5d4d]">
              Ejemplos
            </Link>

            <Link to="/#precios" className="text-[17px] font-bold text-[#1e5d4d]">
              Precios
            </Link>
            
            {user ? (
              <Link to="/create" className="bg-[#007f6e] text-white px-9 py-3 rounded-full text-[17px] font-bold shadow-md hover:bg-[#006658] transition-all">
                Empezar a Crear
              </Link>
            ) : (
              <Link 
                to="/auth"
                onClick={() => sessionStorage.setItem('authDestination', 'create')}
                className="bg-[#007f6e] text-white px-9 py-3 rounded-full text-[17px] font-bold shadow-md hover:bg-[#006658] transition-all"
              >
                Empezar a Crear
              </Link>
            )}
            {user && user.uid && (
            <button 
             onClick={async () => {
                await authService.logout();
                onLogout();
                // Limpiar todo el storage
                localStorage.clear();
                sessionStorage.clear();
                // Forzar recarga completa
                window.location.replace('/');
              }}
             className="bg-red-600 text-white px-6 py-3 rounded-full text-[17px] font-bold shadow-md hover:bg-red-700 transition-all"
  >
             Cerrar Sesión
            </button>
 )}
          </nav>

          {/* Menú móvil */}
          <button 
            className="md:hidden text-[#1e5d4d] p-1 focus:outline-none" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* Menú móvil desplegable */}
        {isMobileMenuOpen && (
          <nav className="md:hidden border-t border-gray-100 mt-3 pt-4 pb-2 px-6 bg-white flex flex-col gap-4 max-h-[calc(100vh-168px)] overflow-y-auto relative z-10">
            <Link 
              to="/" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-[17px] font-bold text-[#1e5d4d] flex items-center gap-2 py-2"
            >
              <Home size={20} />
              Inicio
            </Link>

            {user && user.email === 'admin@tucancion.app' && (
              <Link 
                to="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[17px] font-bold text-[#1e5d4d] flex items-center gap-2 py-2"
              >
                <LayoutDashboard size={20} />
                Admin
              </Link>
            )}

            <Link 
              to="/examples" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-[17px] font-bold text-[#1e5d4d] py-2"
            >
              Ejemplos
            </Link>

            <Link 
              to="/#precios" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-[17px] font-bold text-[#1e5d4d] py-2"
            >
              Precios
            </Link>
            
            {user ? (
              <Link 
                to="/create" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-[#007f6e] text-white px-9 py-3 rounded-full text-[17px] font-bold shadow-md hover:bg-[#006658] transition-all text-center"
              >
                Empezar a Crear
              </Link>
            ) : (
              <Link 
                to="/auth"
                onClick={() => {
                  sessionStorage.setItem('authDestination', 'create');
                  setIsMobileMenuOpen(false);
                }}
                className="bg-[#007f6e] text-white px-9 py-3 rounded-full text-[17px] font-bold shadow-md hover:bg-[#006658] transition-all text-center"
              >
                Empezar a Crear
              </Link>
            )}

            {user && user.uid && (
              <button 
                onClick={async () => {
                  setIsMobileMenuOpen(false);
                  await authService.logout();
                  onLogout();
                  // Limpiar todo el storage
                  localStorage.clear();
                  sessionStorage.clear();
                  // Forzar recarga completa
                  window.location.replace('/');
                }}
                className="bg-red-600 text-white px-6 py-3 rounded-full text-[17px] font-bold shadow-md hover:bg-red-700 transition-all text-center"
              >
                Cerrar Sesión
              </button>
            )}
          </nav>
        )}
      </header>

      {/* CUERPO: Mantiene el fondo original bg-background */}
      <main className="flex-grow pt-[172px] bg-background">
        {children}
      </main>

      {/* FOOTER: Diseño de AI Studio con Music importado correctamente */}
      <footer className="bg-[#121212] text-gray-400 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            <div>
              <div className="flex items-center gap-2 text-white font-bold mb-4">
                <Music size={20} />
                <span>Tu Canción</span>
              </div>
              <p className="text-sm leading-relaxed">
                No dejes que se borre lo que sientes. Haz que viva siempre en una canción. Tu historia en canción.
              </p>
            </div>

           <div>
              <h4 className="text-white font-bold mb-4">Enlaces</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-white transition-colors">Inicio</Link></li>
                <li><Link to="/examples" className="hover:text-white transition-colors">Ejemplos</Link></li>
                <li>
                  <Link 
                     to={(user && user.uid) ? "/create" : "/auth"}
                    className="hover:text-white transition-colors"
                  >
                    Empezar a Crear
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/legal" className="hover:text-white transition-colors">Política de Privacidad y Tratamiento de Datos Personales</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs">
            © {new Date().getFullYear()} Tu Canción. Todos los derechos reservados.
            {visits !== null && (
              <p className="mt-2 text-[11px] text-gray-500 tabular-nums">
                Visitas: {visits.toLocaleString('es-CL')}
              </p>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;