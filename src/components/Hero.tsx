import { FiHeart, FiArrowDown } from 'react-icons/fi';
import { GiSittingDog } from 'react-icons/gi';

export default function Hero() {
  return (
    <section
      aria-label="Início"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          width={1920}
          height={1080}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Decorative Shapes */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 mb-8">
          <GiSittingDog className="w-5 h-5 text-primary-400" aria-hidden="true" />
          <span className="text-white text-sm font-medium tracking-wide">
            Cuidando do seu pet com amor
          </span>
          <FiHeart className="w-4 h-4 text-red-400" aria-hidden="true" />
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
          Seu pet merece o{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-500">
            melhor cuidado
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
          Oferecemos serviços completos de banho, tosa, veterinário e muito mais.
          Tudo para garantir a saúde e felicidade do seu companheiro.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/5519997103303?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20para%20meu%20pet."
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 transition-all duration-300 hover:scale-105"
          >
            <span>Agende agora</span>
            <FiArrowDown className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" aria-hidden="true" />
          </a>
          <a
            href="#sobre"
            className="inline-flex items-center gap-2 border-2 border-white/40 text-white font-semibold px-8 py-4 rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
          >
            Conheça-nos
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#sobre"
        aria-label="Rolar para a seção Sobre"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce"
      >
        <FiArrowDown className="w-6 h-6 text-white/70" aria-hidden="true" />
      </a>
    </section>
  );
}
