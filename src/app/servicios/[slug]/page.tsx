import Image from "next/image";
import Link from "next/link";

export default async function Servicio({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  
  // Format slug to title (e.g. "implantes-dentales" -> "Implantes Dentales")
  const title = resolvedParams.slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  
  return (
    <div className="pt-32 pb-20 container mx-auto px-4 md:px-6">
      <Link href="/#servicios" className="text-clinic-turquoise hover:text-clinic-navy font-medium text-sm mb-8 inline-flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Volver a Especialidades
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="heading-primary mb-6">{title}</h1>
          <p className="text-lg text-clinic-slate mb-6 leading-relaxed">
            Nuestros especialistas en {title} cuentan con tecnología de vanguardia para asegurar resultados estéticos y funcionales de la más alta calidad.
          </p>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3 text-clinic-slate">
              <div className="w-2 h-2 rounded-full bg-clinic-turquoise shrink-0" />
              <span>Diagnóstico personalizado y certero</span>
            </li>
            <li className="flex items-center gap-3 text-clinic-slate">
              <div className="w-2 h-2 rounded-full bg-clinic-turquoise shrink-0" />
              <span>Materiales biocompatibles de última generación</span>
            </li>
            <li className="flex items-center gap-3 text-clinic-slate">
              <div className="w-2 h-2 rounded-full bg-clinic-turquoise shrink-0" />
              <span>Resultados garantizados y seguimiento continuo</span>
            </li>
          </ul>
          
          <button className="bg-clinic-navy hover:bg-clinic-turquoise text-white px-8 py-3.5 rounded-full font-bold text-lg transition-all duration-300 shadow-xl w-full sm:w-auto">
            Agendar cita para {title}
          </button>
        </div>
        
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
          <Image 
            src="/cita-dental-dentista.webp" 
            alt={`Tratamiento de ${title}`} 
            fill 
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
