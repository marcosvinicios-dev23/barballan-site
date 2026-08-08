 const services = [
  { name: "Platinado", price: "R$ 140,00", note: "a partir de", duration: "30 min" },
  { name: "Finalização Premium", price: "R$ 30,00", duration: "25 min" },
  { name: "Matização", price: "R$ 25,00", duration: "15 min" },
  { name: "Selagem/Progressiva", price: "R$ 100,00", note: "a partir de", duration: "30 min" },
  { name: "Luzes", price: "R$ 80,00", note: "a partir de", duration: "30 min" },
  { name: "Alisamento/Relaxamento", price: "R$ 35,00", note: "a partir de", duration: "20 min" },
  { name: "Hidratação Facial com Argila", price: "R$ 35,00", duration: "20 min" },
  { name: "Limpeza de Pele Premium", price: "R$ 25,00", duration: "15 min" },
  { name: "Remoção de Cravos Premium", price: "R$ 35,00", duration: "20 min" },
  { name: "Cera Auricular Premium", price: "R$ 25,00", duration: "5 min" },
  { name: "Cera Nasal Premium", price: "R$ 25,00", duration: "5 min" },
  { name: "Lavagem e Hidratação", price: "R$ 25,00", duration: "15 min" },
  { name: "Pintura", price: "R$ 35,00", note: "a partir de", duration: "25 min" },
  { name: "Pintura de barba", price: "R$ 20,00", duration: "10 min" },
  { name: "Acabamento (Pezinho)", price: "R$ 18,00", duration: "10 min" },
  { name: "Sobrancelhas na Cera", price: "R$ 25,00", duration: "15 min" },
  { name: "Sobrancelhas na Navalha", price: "R$ 15,00", duration: "10 min" },
  { name: "Barba + Acabamento (pezinho)", price: "R$ 40,00", duration: "25 min" },
  { name: "Barba Express", price: "R$ 35,00", duration: "20 min" },
  { name: "Barboterapia", price: "R$ 40,00", duration: "20 min" },
  { name: "Bigode De Respeito", price: "R$ 10,00", duration: "5 min" },
  { name: "Cavanhaque", price: "R$ 25,00", duration: "15 min" },
  { name: "Combo Skin Care", price: "R$ 80,00", duration: "40 min" },
  { name: "Combo Cera Nariz & Orelha", price: "R$ 45,00", duration: "10 min" },
  { name: "Corte + Barba + Sobrancelhas", price: "R$ 85,00", duration: "50 min" },
  { name: "Corte + Barboterapia", price: "R$ 80,00", duration: "50 min" },
  { name: "Corte + Pintura (Pigmentação)", price: "R$ 75,00", duration: "50 min" },
  { name: "Corte + Relaxamento (Alisamento)", price: "R$ 75,00", duration: "50 min" },
  { name: "Corte + Barba", price: "R$ 75,00", duration: "50 min" },
  { name: "Corte + Sobrancelhas", price: "R$ 50,00", duration: "40 min" },
  { name: "Corte", price: "R$ 40,00", duration: "40 min" },
];

const bempUrl = "https://barballan.bemp.online/833-barballan";

export default function Services() {
  return (
    <section id="servicos" className="bg-white text-zinc-900">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">

        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Nossos serviços
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl">
            Cuidado, estilo e precisão.
          </h2>

          <p className="mt-6 leading-8 text-zinc-600">
            Escolha o serviço ideal para o seu estilo. Para consultar
            disponibilidade e realizar seu agendamento, acesse nossa agenda.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.name}
              className="group rounded-2xl border border-zinc-200 bg-zinc-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900">
                    {service.name}
                  </h3>

                  <p className="mt-2 text-sm text-zinc-500">
                    {service.duration}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-semibold text-blue-600">
                    {service.price}
                  </p>

                  {service.note && (
                    <p className="mt-1 text-xs text-zinc-500">
                      {service.note}
                    </p>
                  )}
                </div>
              </div>

              <a
                href={bempUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block rounded-lg border border-zinc-300 bg-white px-4 py-3 text-center text-sm font-medium text-zinc-700 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
              >
                Agendar serviço
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}