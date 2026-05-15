import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';

const contactInfo = [
  {
    icon: FiMapPin,
    label: 'Endereço',
    value: 'Rua dos Animais, 123 - Centro, São Paulo - SP',
    color: 'bg-blue-50 text-blue-700',
  },
  {
    icon: FiPhone,
    label: 'Telefone',
    value: '(19) 99710-3303',
    color: 'bg-accent-50 text-accent-700',
  },
  {
    icon: FiMail,
    label: 'E-mail',
    value: 'contato@petvida.com.br',
    color: 'bg-primary-50 text-primary-700',
  },
  {
    icon: FiClock,
    label: 'Horário',
    value: 'Seg-Sáb: 8h às 19h | Dom: 9h às 14h',
    color: 'bg-purple-50 text-purple-700',
  },
];

export default function Contact() {
  return (
    <section id="contato" aria-label="Informações de contato" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="inline-flex items-center gap-2 bg-accent-50 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-accent-500" aria-hidden="true" />
            <span className="text-accent-800 text-sm font-semibold tracking-wide uppercase">
              Contato
            </span>
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Entre em{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-accent-700">
              contato
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Estamos prontos para atender você e seu pet. Visite-nos ou entre em contato!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">
          {/* Contact Info */}
          <address className="lg:col-span-2 space-y-4 not-italic">
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors"
              >
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${info.color}`} aria-hidden="true">
                  <info.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    {info.label}
                  </p>
                  <p className="text-gray-900 font-medium">{info.value}</p>
                </div>
              </div>
            ))}
          </address>

          {/* Map */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100">
              <iframe
                title="Localização do PetVida no mapa"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975939998195!2d-46.65342!3d-23.5505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAxLjgiUyA0NsKwMzknMTIuMyJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
