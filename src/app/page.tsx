import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-clinic-navy">
        <div className="absolute inset-0 z-0">
          <Image
            src="/cita-dental-dentista.webp"
            alt="Consultorio dental moderno"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay azul oscuro sutil para que el texto sea legible pero la foto destaque al 100% */}
          <div className="absolute inset-0 bg-clinic-navy/70 md:bg-clinic-navy/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-clinic-navy via-transparent to-transparent opacity-90" />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-2xl text-white">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative w-20 h-20 md:w-28 md:h-28 shrink-0 drop-shadow-xl">
                <Image
                  src="/logo.webp"
                  alt="Logo Dentista Cuernavaca Dra. Anita Armada"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white leading-tight text-xl md:text-3xl drop-shadow-md">
                  Dentista Cuernavaca:
                </span>
                <span className="text-clinic-cyan font-medium text-sm md:text-lg drop-shadow-md">
                  Dra. Anita Armada
                </span>
              </div>
            </div>

            <span className="inline-block py-1.5 px-4 rounded-full bg-clinic-turquoise/20 text-clinic-cyan font-semibold text-sm mb-6 border border-clinic-turquoise/30 backdrop-blur-sm">
              Excelencia en Salud Dental
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight drop-shadow-lg text-white">
              Tu mejor sonrisa comienza con profesionales de confianza
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-xl font-medium drop-shadow-md">
              Atención personalizada, tecnología de vanguardia y un ambiente de total higiene para que pierdas el miedo al dentista.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-clinic-turquoise hover:bg-white text-clinic-navy px-8 py-3.5 rounded-full font-bold text-lg transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-2xl hover:-translate-y-1 text-center w-full sm:w-auto">
                Agendar Valoración
              </button>
              <Link href="#servicios" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-3.5 rounded-full font-bold text-lg transition-all duration-300 shadow-sm text-center w-full sm:w-auto">
                Ver Tratamientos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="bg-white border-y border-gray-100 py-8">
        <div className="container mx-auto px-4 md:px-6">
          <p className="text-center text-sm font-semibold text-gray-400 mb-6 uppercase tracking-wider">
            Miembros de y certificados por
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
            {/* Logos placeholder text for now */}
            <span className="font-bold text-xl">Asociación Dental Mexicana</span>
            <span className="font-bold text-xl">Colegio de Odontólogos</span>
            <span className="font-bold text-xl">ISO 9001</span>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="section-padding bg-clinic-light">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="heading-secondary mb-4">Especialidades Dentales</h2>
            <p className="text-clinic-slate max-w-2xl mx-auto">
              Brindamos soluciones integrales con los más altos estándares de higiene y calidad para toda la familia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Ortodoncia", img: "/Perfecting Smiles_ Your Guide to Orthodontic Choices in NYC (1).webp", desc: "Alineación perfecta para una sonrisa estética y funcional." },
              { title: "Implantes Dentales", img: "/dent9.webp", desc: "Recupera la funcionalidad y estética de tus dientes perdidos." },
              { title: "Odontología General", img: "/Odontologia.webp", desc: "Prevención, limpieza y cuidado integral de tu salud bucal." },
              { title: "Diseño de Sonrisa", img: "/importancia-dentista.webp", desc: "Mejora la estética de tus dientes con carillas y blanqueamiento." },
              { title: "Odontopediatría", img: "/#dentalschool #doctor #dentalcare #work_.webp", desc: "Cuidado especializado y gentil para los más pequeños de casa." },
            ].map((servicio, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <Image
                    src={servicio.img}
                    alt={servicio.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 border border-t-0 border-gray-100 rounded-b-2xl">
                  <h3 className="text-xl font-bold text-clinic-navy mb-2">{servicio.title}</h3>
                  <p className="text-sm text-clinic-slate mb-4 line-clamp-2">
                    {servicio.desc}
                  </p>
                  <Link href={`/servicios/${servicio.title.toLowerCase().replace(/ /g, "-")}`} className="text-clinic-turquoise font-semibold text-sm hover:text-clinic-navy transition-colors flex items-center gap-1">
                    Conocer más
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PERFIL DOCTORA */}
      <section id="perfil" className="section-padding bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2 relative">
              <div className="relative aspect-square max-w-md mx-auto rounded-full overflow-hidden border-8 border-clinic-cyan shadow-2xl">
                <Image
                  src="/descarga (1).webp"
                  alt="Dra. Anita Armada"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute top-10 left-10 w-20 h-20 bg-clinic-turquoise/10 rounded-full blur-xl -z-10" />
            </div>
            <div className="w-full lg:w-1/2">
              <span className="text-clinic-turquoise font-bold tracking-wider uppercase text-sm mb-2 block">Experiencia y Calidez</span>
              <h2 className="heading-secondary mb-6">Conoce a la Dra. Anita Armada</h2>
              <p className="text-clinic-slate mb-4 leading-relaxed">
                Con más de 15 años de experiencia transformando sonrisas, la Dra. Anita Armada se ha posicionado como un referente en odontología integral en Cuernavaca. Su enfoque se centra en brindar tratamientos indoloros en un ambiente donde los pacientes se sienten escuchados y seguros.
              </p>
              <p className="text-clinic-slate mb-8 leading-relaxed">
                "Mi misión es demostrar que ir al dentista puede ser una experiencia relajante y positiva. Trabajamos bajo los más estrictos protocolos de esterilización para tu total tranquilidad."
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="font-bold text-4xl text-clinic-navy mb-1">+15</h4>
                  <p className="text-sm text-gray-500">Años de experiencia</p>
                </div>
                <div>
                  <h4 className="font-bold text-4xl text-clinic-navy mb-1">+5k</h4>
                  <p className="text-sm text-gray-500">Sonrisas restauradas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INSTALACIONES / HIGIENE */}
      <section id="instalaciones" className="section-padding bg-clinic-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Instalaciones de Primer Nivel</h2>
          <p className="text-clinic-cyan max-w-2xl mx-auto mb-12">
            Equipamiento de última generación y protocolos de bioseguridad estrictos para garantizar tratamientos efectivos y seguros.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Gallery Images Placeholder */}
            <div className="relative h-64 rounded-xl overflow-hidden">
              <Image src="/cita-dental-dentista.webp" alt="Instalaciones 1" fill className="object-cover hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden">
              <Image src="/dent9.webp" alt="Instalaciones 2" fill className="object-cover hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden">
              <Image src="/Odontologia.webp" alt="Instalaciones 3" fill className="object-cover hover:scale-110 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>

      {/* RESEÑAS */}
      <section id="resenas" className="section-padding bg-clinic-light">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="heading-secondary mb-12">Lo que dicen nuestros pacientes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm text-left">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map(star => (
                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-clinic-slate italic mb-6">"Excelente trato y profesionalismo. Tenía mucho miedo de ir al dentista pero la Dra. Anita me explicó todo con mucha paciencia. Las instalaciones están impecables."</p>
                <div className="font-bold text-clinic-navy">- Paciente Feliz {i + 1}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
