import { FiScissors, FiDroplet, FiShield, FiTruck } from 'react-icons/fi';
import { GiDogBowl, GiHealthNormal } from 'react-icons/gi';

const services = [
  {
    icon: FiDroplet,
    title: 'Banho & Hidratação',
    description: 'Banhos relaxantes com produtos premium e hidratação profunda para pelos saudáveis.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: FiScissors,
    title: 'Tosa Profissional',
    description: 'Tosas higiênicas e estéticas realizadas por profissionais experientes e carinhosos.',
    color: 'bg-primary-50 text-primary-700',
  },
  {
    icon: GiHealthNormal,
    title: 'Veterinário',
    description: 'Atendimento veterinário completo com consultas, vacinas e exames preventivos.',
    color: 'bg-accent-50 text-accent-700',
  },
  {
    icon: GiDogBowl,
    title: 'Alimentação',
    description: 'Rações premium e dietas especiais selecionadas para cada necessidade do seu pet.',
    color: 'bg-orange-50 text-orange-700',
  },
  {
    icon: FiShield,
    title: 'Pet Sitter',
    description: 'Cuidamos do seu pet com todo carinho enquanto você viaja ou precisa se ausentar.',
    color: 'bg-purple-50 text-purple-700',
  },
  {
    icon: FiTruck,
    title: 'Leva e Traz',
    description: 'Serviço de transporte para buscar e levar seu pet com total segurança e conforto.',
    color: 'bg-teal-50 text-teal-700',
  },
];

export default function About() {
  return (
    <section id="sobre" aria-label="Sobre nós" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Area: About Text + Image */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20 md:mb-28">
          {/* Text Content */}
          <div>
            <p className="inline-flex items-center gap-2 bg-primary-50 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-500" aria-hidden="true" />
              <span className="text-primary-800 text-sm font-semibold tracking-wide uppercase">
                Sobre Nós
              </span>
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              Mais de{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-700">
                10 anos
              </span>{' '}
              cuidando de quem você ama
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Na <strong className="text-gray-900">PetVida</strong>, acreditamos que cada pet é único e merece
              tratamento especial. Nossa equipe de profissionais apaixonados trabalha todos os dias para
              oferecer o melhor em cuidados, saúde e bem-estar para o seu companheiro.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Contamos com instalações modernas, equipamentos de última geração e uma equipe treinada
              para cuidar do seu pet como se fosse nosso.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6" role="list" aria-label="Estatísticas">
              <div role="listitem" className="text-center sm:text-left">
                <p className="text-3xl md:text-4xl font-extrabold text-primary-700">5k+</p>
                <p className="text-gray-600 text-sm font-medium mt-1">Clientes Felizes</p>
              </div>
              <div role="listitem" className="text-center sm:text-left">
                <p className="text-3xl md:text-4xl font-extrabold text-primary-700">10+</p>
                <p className="text-gray-600 text-sm font-medium mt-1">Anos de Experiência</p>
              </div>
              <div role="listitem" className="text-center sm:text-left">
                <p className="text-3xl md:text-4xl font-extrabold text-primary-700">15</p>
                <p className="text-gray-600 text-sm font-medium mt-1">Profissionais</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-gray-200">
              <img
                src="/images/about-pets.jpg"
                alt="Equipe PetVida cuidando de pets com carinho"
                width={800}
                height={500}
                loading="lazy"
                decoding="async"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" aria-hidden="true" />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-white rounded-2xl shadow-xl p-4 sm:p-5 flex items-center gap-3">
              <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center" aria-hidden="true">
                <FiShield className="w-6 h-6 text-accent-700" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">100% Confiável</p>
                <p className="text-gray-600 text-xs">Segurança em primeiro lugar</p>
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="text-center mb-14">
          <p className="inline-flex items-center gap-2 bg-accent-50 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-accent-500" aria-hidden="true" />
            <span className="text-accent-800 text-sm font-semibold tracking-wide uppercase">
              Nossos Serviços
            </span>
          </p>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Tudo que seu pet precisa
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" role="list" aria-label="Lista de serviços">
          {services.map((service) => (
            <article
              key={service.title}
              role="listitem"
              className="group bg-white border border-gray-100 rounded-2xl p-6 md:p-8 hover:shadow-xl hover:shadow-gray-100 hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${service.color} mb-5`} aria-hidden="true">
                <service.icon className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h4>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
