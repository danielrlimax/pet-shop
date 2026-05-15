import { FiInstagram, FiFacebook, FiYoutube, FiMapPin, FiPhone, FiMail, FiClock, FiHeart } from 'react-icons/fi';
import { FaTiktok } from 'react-icons/fa';
import { GiSittingDog } from 'react-icons/gi';

const socialLinks = [
  { icon: FiInstagram, href: '#', label: 'Siga-nos no Instagram' },
  { icon: FiFacebook, href: '#', label: 'Curta nossa página no Facebook' },
  { icon: FiYoutube, href: '#', label: 'Inscreva-se no nosso canal do YouTube' },
  { icon: FaTiktok, href: '#', label: 'Siga-nos no TikTok' },
];

const contactCards = [
  {
    icon: FiMapPin,
    title: 'Visite-nos',
    lines: ['Rua dos Animais, 123', 'Centro - São Paulo, SP'],
  },
  {
    icon: FiPhone,
    title: 'Ligue para nós',
    lines: ['(19) 99710-3303'],
  },
  {
    icon: FiMail,
    title: 'Envie um e-mail',
    lines: ['contato@petvida.com.br'],
  },
  {
    icon: FiClock,
    title: 'Horário',
    lines: ['Seg-Sáb: 8h às 19h', 'Dom: 9h às 14h'],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-gray-950 text-white overflow-hidden">
      {/* Top gradient line */}
      <div className="h-1 bg-gradient-to-r from-primary-500 via-accent-400 to-primary-500" aria-hidden="true" />

      {/* Background shapes */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary-500/[0.03] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent-500/[0.03] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary-500/[0.02] rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

      {/* CTA Banner */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-px">
        <div className="relative bg-gradient-to-r from-primary-600 to-primary-500 rounded-b-3xl px-6 sm:px-10 md:px-14 py-10 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-primary-500/20 overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" aria-hidden="true" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-white/5 rounded-full" aria-hidden="true" />

          <div className="relative text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              Agende uma visita hoje!
            </h3>
            <p className="text-white/90 text-base max-w-md">
              Seu pet merece o melhor. Fale conosco e agende um horário especial.
            </p>
          </div>
          <a
            href="https://wa.me/5519997103303?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20para%20meu%20pet."
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex-shrink-0 bg-white text-primary-700 font-bold px-8 py-4 rounded-2xl hover:bg-gray-50 hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-20 pb-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20" aria-hidden="true">
                <GiSittingDog className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight">
                Pet<span className="text-primary-400">Vida</span>
              </span>
            </div>

            <p className="text-gray-400 leading-relaxed mb-8 max-w-sm">
              Há mais de 10 anos cuidando de quem você ama. Nosso compromisso é com a saúde,
              o bem-estar e a felicidade do seu pet, sempre com carinho e profissionalismo.
            </p>

            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-4">
              Siga-nos nas redes
            </p>
            <nav aria-label="Redes sociais" className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="group w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-primary-500 hover:to-primary-600 hover:border-primary-500 hover:scale-110 hover:shadow-lg hover:shadow-primary-500/20 transition-all duration-300"
                >
                  <social.icon className="w-[18px] h-[18px] text-gray-400 group-hover:text-white transition-colors" aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {contactCards.map((card) => (
              <div
                key={card.title}
                className="group bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5 hover:bg-white/[0.06] hover:border-white/10 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4 group-hover:bg-primary-500/20 transition-colors" aria-hidden="true">
                  <card.icon className="w-5 h-5 text-primary-400" />
                </div>
                <p className="text-white font-semibold text-sm mb-2">{card.title}</p>
                {card.lines.map((line) => (
                  <p key={line} className="text-gray-400 text-sm leading-relaxed">{line}</p>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" aria-hidden="true" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 text-sm text-gray-500">
          <span>
            PetVida {new Date().getFullYear()}. Todos os direitos reservados.
          </span>
          <span className="flex items-center gap-1.5">
            Feito com <FiHeart className="w-3.5 h-3.5 text-red-500" aria-hidden="true" /> para todos os pets
          </span>
        </div>
      </div>
    </footer>
  );
}
