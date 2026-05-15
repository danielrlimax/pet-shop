import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5519997103303?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20para%20meu%20pet."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar pelo WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      {/* Pulse ring — use a simpler animation to reduce GPU paint cost */}
      <span
        className="absolute inset-0 rounded-full bg-green-500 opacity-0 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"
        aria-hidden="true"
      />

      {/* Button */}
      <div className="relative w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-600/40 hover:shadow-green-600/60 hover:scale-110 transition-all duration-300">
        <FaWhatsapp className="w-7 h-7 text-white" aria-hidden="true" />
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" role="tooltip">
        <div className="bg-gray-900 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-lg whitespace-nowrap">
          Fale conosco!
          <div className="absolute top-full right-6 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-gray-900" aria-hidden="true" />
        </div>
      </div>
    </a>
  );
}
