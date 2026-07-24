import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-clinic-navy text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand & Info */}
          <div className="flex flex-col">
            <Link href="/" className="flex items-center gap-3 mb-6 bg-white/10 p-3 rounded-xl inline-block w-max">
              <div className="relative w-10 h-10">
                <Image
                  src="/logo.webp"
                  alt="Logo Dentista Cuernavaca"
                  fill
                  className="object-contain filter brightness-0 invert"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white leading-tight">Dra. Anita Armada</span>
                <span className="text-xs text-clinic-cyan font-medium">Cirujana Dentista</span>
              </div>
            </Link>
            <p className="text-sm text-gray-300 leading-relaxed mb-6">
              Comprometidos con tu salud dental y la estética de tu sonrisa, brindando atención cálida y profesional en Cuernavaca.
            </p>
          </div>

          {/* Contact */}
          <div className="flex flex-col">
            <h3 className="text-lg font-bold text-clinic-cyan mb-6">Contacto</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-clinic-turquoise shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Av. Cuauhtémoc 155, Colonia Chapultepec, 62450 Cuernavaca, Mor., México Torre Médica</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-clinic-turquoise shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+52 777 130 6450</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-clinic-turquoise shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>dentista.cuernavaca@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col">
            <h3 className="text-lg font-bold text-clinic-cyan mb-6">Enlaces Rápidos</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="#servicios" className="hover:text-clinic-turquoise transition-colors">Tratamientos</Link></li>
              <li><Link href="#perfil" className="hover:text-clinic-turquoise transition-colors">Nuestra Doctora</Link></li>
              <li><Link href="#instalaciones" className="hover:text-clinic-turquoise transition-colors">Instalaciones</Link></li>
              <li><Link href="/politica-privacidad" className="hover:text-clinic-turquoise transition-colors">Aviso de Privacidad</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} Dentista Cuernavaca Dra. Anita Armada. Todos los derechos reservados.</p>
          <div className="mt-4 md:mt-0">
            {/*Diseño Profesional &copy; Consultores Next.js*/}
          </div>
        </div>
      </div>
    </footer>
  );
}
