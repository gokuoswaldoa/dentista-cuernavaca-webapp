"use client";
import { useState } from "react";

type BookingModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));
  const closeAndReset = () => {
    onClose();
    setTimeout(() => setStep(1), 300);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-clinic-navy/80 backdrop-blur-sm transition-opacity" 
        onClick={closeAndReset}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-clinic-light border-b border-gray-100 p-6 flex justify-between items-center shrink-0">
          <div>
            <h2 className="text-xl font-bold text-clinic-navy">Agendar Cita</h2>
            <p className="text-sm text-clinic-slate">Paso {step} de 4</p>
          </div>
          <button 
            onClick={closeAndReset}
            className="text-gray-400 hover:text-clinic-navy transition-colors bg-gray-100 hover:bg-gray-200 rounded-full p-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-gray-100 shrink-0">
          <div 
            className="h-full bg-clinic-turquoise transition-all duration-300 ease-out"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto grow">
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-lg font-semibold mb-4 text-clinic-navy">¿Cuál es el motivo de tu consulta?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["Revisión General", "Limpieza Dental", "Dolor/Emergencia", "Ortodoncia", "Implantes", "Otro"].map((motivo) => (
                  <button 
                    key={motivo}
                    onClick={nextStep}
                    className="border border-gray-200 hover:border-clinic-turquoise hover:bg-clinic-cyan/30 text-left p-4 rounded-xl transition-all duration-200 font-medium text-clinic-slate flex justify-between items-center group"
                  >
                    {motivo}
                    <svg className="w-4 h-4 text-gray-300 group-hover:text-clinic-turquoise transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-lg font-semibold mb-4 text-clinic-navy">Selecciona Fecha y Hora</h3>
              <div className="bg-clinic-light p-4 rounded-xl border border-gray-100 mb-6 text-sm text-clinic-slate">
                <p>Para esta demostración, simulamos disponibilidad inmediata.</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Día Preferido</label>
                  <select className="w-full border border-gray-300 rounded-lg p-3 text-clinic-slate focus:ring-2 focus:ring-clinic-turquoise focus:border-transparent outline-none">
                    <option>Lunes</option>
                    <option>Martes</option>
                    <option>Miércoles</option>
                    <option>Jueves</option>
                    <option>Viernes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Horario</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="border border-clinic-turquoise bg-clinic-cyan/20 text-clinic-navy py-2 rounded-lg font-medium">Mañana (9am - 1pm)</button>
                    <button className="border border-gray-200 hover:border-gray-300 text-gray-500 py-2 rounded-lg font-medium">Tarde (3pm - 7pm)</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-lg font-semibold mb-4 text-clinic-navy">Tus Datos de Contacto</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                  <input type="text" placeholder="Ej. Juan Pérez" className="w-full border border-gray-300 rounded-lg p-3 text-clinic-slate focus:ring-2 focus:ring-clinic-turquoise focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Número de WhatsApp</label>
                  <input type="tel" placeholder="Ej. 777 123 4567" className="w-full border border-gray-300 rounded-lg p-3 text-clinic-slate focus:ring-2 focus:ring-clinic-turquoise focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico (Opcional)</label>
                  <input type="email" placeholder="correo@ejemplo.com" className="w-full border border-gray-300 rounded-lg p-3 text-clinic-slate focus:ring-2 focus:ring-clinic-turquoise focus:border-transparent outline-none" />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="animate-in fade-in zoom-in-95 duration-500 text-center py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-clinic-navy mb-2">¡Solicitud Recibida!</h3>
              <p className="text-clinic-slate mb-6">
                Hemos registrado tu solicitud de cita exitosamente. Te contactaremos por WhatsApp en breve para confirmar el horario exacto.
              </p>
              <button 
                onClick={closeAndReset}
                className="w-full bg-clinic-navy hover:bg-clinic-navy/90 text-white font-semibold py-3 rounded-xl transition-colors"
              >
                Volver al Inicio
              </button>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {step > 1 && step < 4 && (
          <div className="border-t border-gray-100 p-4 bg-gray-50 flex justify-between shrink-0">
            <button 
              onClick={prevStep}
              className="text-gray-500 hover:text-clinic-navy font-medium px-4 py-2 transition-colors"
            >
              Atrás
            </button>
            <button 
              onClick={nextStep}
              className="bg-clinic-turquoise hover:bg-clinic-turquoise/90 text-white font-semibold px-6 py-2 rounded-xl transition-colors shadow-sm"
            >
              Continuar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
