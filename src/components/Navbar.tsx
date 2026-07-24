"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import BookingModal from "./BookingModal";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-2" : "bg-white py-4"
          }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 md:gap-4">
            <div className="relative w-12 h-12 md:w-14 md:h-14">
              {/* Se aplica brightness-0 para que el logo blanco se vuelva negro/oscuro y contraste con el fondo blanco */}
              {/*<Image
                src="/logo.webp"
                alt="Logo Dentista Cuernavaca Dra. Anita Armada"
                fill
                className="object-contain filter brightness-0"
                priority
              />
            </div>
            <div className="flex flex-col">
              {/* <span className="font-bold text-clinic-navy leading-tight text-lg md:text-xl">Dentista Cuernavaca:</span>*/}
              {/* <span className="text-sm text-clinic-slate font-medium">Dra. Anita Armada</span>*/}
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            <Link href="#servicios" className="text-clinic-slate hover:text-clinic-turquoise transition-colors font-medium text-sm">
              Servicios
            </Link>
            <Link href="#perfil" className="text-clinic-slate hover:text-clinic-turquoise transition-colors font-medium text-sm">
              Dra. Anita
            </Link>
            <Link href="#instalaciones" className="text-clinic-slate hover:text-clinic-turquoise transition-colors font-medium text-sm">
              Instalaciones
            </Link>
            <Link href="#resenas" className="text-clinic-slate hover:text-clinic-turquoise transition-colors font-medium text-sm">
              Reseñas
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-clinic-turquoise hover:bg-clinic-navy text-white px-5 py-2 md:px-6 md:py-2.5 rounded-full font-semibold text-xs md:text-sm transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Agendar Cita
            </button>
          </div>
        </div>
      </header>

      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
