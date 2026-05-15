import { useState, useEffect, useCallback } from 'react';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { GiCat, GiSittingDog, GiBirdHouse } from 'react-icons/gi';
import type { IconType } from 'react-icons';

interface Testimonial {
  name: string;
  pet: string;
  icon: IconType;
  rating: number;
  text: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Maria Silva',
    pet: 'Mãe da Luna (Golden Retriever)',
    icon: GiSittingDog,
    rating: 5,
    text: 'Simplesmente incrível! A Luna adora ir ao PetVida. A equipe trata ela com tanto carinho que ela fica animada toda vez que chegamos. O banho e tosa ficam perfeitos!',
  },
  {
    name: 'Carlos Mendes',
    pet: 'Pai do Thor (Labrador)',
    icon: GiSittingDog,
    rating: 5,
    text: 'Melhor pet shop da região! O atendimento veterinário é excepcional, me tranquilizam em cada consulta. O Thor está sempre saudável e feliz graças ao PetVida. Recomendo de olhos fechados!',
  },
  {
    name: 'Ana Costa',
    pet: 'Mãe da Mimi (Gata Persa)',
    icon: GiCat,
    rating: 5,
    text: 'A Mimi é super medrosa, mas na PetVida ela fica calma. Os profissionais são pacientes e carinhosos. O serviço de leva e traz é um diferencial maravilhoso!',
  },
  {
    name: 'Roberto Alves',
    pet: 'Pai do Kiko (Periquito)',
    icon: GiBirdHouse,
    rating: 5,
    text: 'Encontrei tudo que precisava para o meu Kiko. A equipe me ajudou a escolher a alimentação ideal e os melhores acessórios. Atendimento nota 10!',
  },
  {
    name: 'Fernanda Lima',
    pet: 'Mãe do Bob (Bulldog)',
    icon: GiSittingDog,
    rating: 5,
    text: 'O Bob tem pele sensível e eles cuidam dele com produtos especiais. Depois que começamos a frequentar o PetVida, a pele dele melhorou muito. Profissionais de verdade!',
  },
  {
    name: 'Juliana Reis',
    pet: 'Mãe da Nina (SRD)',
    icon: GiSittingDog,
    rating: 5,
    text: 'Resgatei a Nina da rua e o PetVida me ajudou com todo o processo de cuidado inicial. Vacinação, banho, tratamento... são incríveis e super acessíveis!',
  },
];

const QuoteIcon = ({ className }: { className: string }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
    role="img"
  >
    <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
  </svg>
);

const Stars = ({ count, className }: { count: number; className: string }) => (
  <div className="flex gap-1" role="img" aria-label={`Avaliação: ${count} de 5 estrelas`}>
    {Array.from({ length: count }).map((_, i) => (
      <FiStar key={i} className={`fill-current ${className}`} aria-hidden="true" />
    ))}
  </div>
);

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [bottomOffset, setBottomOffset] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const active = testimonials[activeIndex];

  const getBottomCards = useCallback(() => {
    const pool = testimonials
      .map((t, i) => ({ ...t, originalIndex: i }))
      .filter((_, i) => i !== activeIndex);
    const cards: (Testimonial & { originalIndex: number })[] = [];
    for (let i = 0; i < 3; i++) {
      cards.push(pool[(bottomOffset + i) % pool.length]);
    }
    return cards;
  }, [activeIndex, bottomOffset]);

  const bottomCards = getBottomCards();

  useEffect(() => {
    const interval = setInterval(() => {
      setBottomOffset((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const goTo = (index: number) => {
    if (index === activeIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex(index);
      setIsTransitioning(false);
    }, 200);
  };

  const goPrev = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setIsTransitioning(false);
    }, 200);
  };

  const goNext = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
      setIsTransitioning(false);
    }, 200);
  };

  return (
    <section
      aria-label="Depoimentos de clientes"
      className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400" aria-hidden="true" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-100/40 rounded-full blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-100/40 rounded-full blur-3xl" aria-hidden="true" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="inline-flex items-center gap-2 bg-primary-50 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-primary-500" aria-hidden="true" />
            <span className="text-primary-800 text-sm font-semibold tracking-wide uppercase">
              Depoimentos
            </span>
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            O que dizem nossos{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-700">
              clientes
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A satisfação dos nossos clientes e seus pets é a nossa maior recompensa.
          </p>
        </div>

        {/* Main highlighted card */}
        <div className="relative mb-8" role="region" aria-label="Depoimento em destaque" aria-live="polite">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Depoimento anterior"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 sm:-translate-x-5 z-20 w-11 h-11 rounded-full bg-white border border-gray-200 shadow-lg flex items-center justify-center text-gray-700 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-300 hover:scale-110 cursor-pointer"
          >
            <FiChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Próximo depoimento"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 sm:translate-x-5 z-20 w-11 h-11 rounded-full bg-white border border-gray-200 shadow-lg flex items-center justify-center text-gray-700 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-300 hover:scale-110 cursor-pointer"
          >
            <FiChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>

          <blockquote
            className={`bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl p-8 sm:p-10 md:p-12 shadow-2xl shadow-primary-500/20 transition-all duration-300 ${
              isTransitioning ? 'opacity-0 scale-[0.97]' : 'opacity-100 scale-100'
            }`}
          >
            <QuoteIcon className="w-12 h-12 text-white/15 mb-6" />

            <p className="text-white text-lg sm:text-xl leading-relaxed mb-8 max-w-3xl">
              {active.text}
            </p>

            <div className="flex items-center justify-between flex-wrap gap-4">
              <footer className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center" aria-hidden="true">
                  <active.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <cite className="text-white font-bold text-lg not-italic">{active.name}</cite>
                  <p className="text-white/70 text-sm">{active.pet}</p>
                </div>
              </footer>

              <Stars count={active.rating} className="w-5 h-5 text-yellow-300" />
            </div>

            {/* Dots */}
            <div className="flex items-center justify-center gap-2 mt-8" role="tablist" aria-label="Navegar depoimentos">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  onClick={() => goTo(i)}
                  aria-selected={i === activeIndex}
                  aria-label={`Depoimento ${i + 1} de ${testimonials.length}`}
                  className={`rounded-full transition-all duration-300 cursor-pointer ${
                    i === activeIndex
                      ? 'w-8 h-2.5 bg-white'
                      : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </blockquote>
        </div>

        {/* Bottom cycling cards */}
        <div className="grid sm:grid-cols-3 gap-4 md:gap-6" role="list" aria-label="Outros depoimentos">
          {bottomCards.map((testimonial) => (
            <button
              key={testimonial.originalIndex}
              type="button"
              onClick={() => goTo(testimonial.originalIndex)}
              aria-label={`Ver depoimento de ${testimonial.name}`}
              className="text-left bg-white border border-gray-100 rounded-2xl p-5 md:p-6 shadow-sm hover:shadow-xl hover:border-primary-200 hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
            >
              <QuoteIcon className="w-7 h-7 text-primary-200 mb-3 group-hover:text-primary-400 transition-colors" />

              <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-3">
                {testimonial.text}
              </p>

              <Stars count={testimonial.rating} className="w-3.5 h-3.5 text-yellow-400" />

              <div className="flex items-center gap-3 mt-4">
                <div className="w-10 h-10 rounded-full bg-primary-50 group-hover:bg-primary-100 flex items-center justify-center transition-colors" aria-hidden="true">
                  <testimonial.icon className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{testimonial.name}</p>
                  <p className="text-gray-500 text-xs">{testimonial.pet}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
