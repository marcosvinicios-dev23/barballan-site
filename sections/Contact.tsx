 const bempUrl = "https://barballan.bemp.online/833-barballan";

const address =
  "Avenida Fausto Ribeiro da Silva, 1257 / Loja 03 - Distrito Industrial Bandeirinhas, Betim - MG";

const whatsappUrl = "https://wa.me/5531975195576";

const instagramUrl = "https://www.instagram.com/barballan_/";

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Avenida+Fausto+Ribeiro+da+Silva,1257,Distrito+Industrial+Bandeirinhas,Betim,MG";

export default function Contact() {
  return (
    <section id="contato" className="bg-zinc-50 text-zinc-900">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">

        {/* TÍTULO */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Onde estamos
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl">
            Venha conhecer a Barballan.
          </h2>

          <p className="mt-6 leading-8 text-zinc-600">
            Estamos esperando você para uma experiência completa de estilo,
            cuidado e atendimento.
          </p>
        </div>

        {/* INFORMAÇÕES + LOCALIZAÇÃO */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">

          {/* INFORMAÇÕES */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">

            <h3 className="text-2xl font-semibold text-zinc-950">
              Informações
            </h3>

            {/* ENDEREÇO */}
            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Endereço
              </p>

              <p className="mt-2 leading-7 text-zinc-600">
                {address}
              </p>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-blue-600 transition hover:text-blue-500"
              >
                Abrir no Google Maps →
              </a>
            </div>

            {/* HORÁRIOS */}
            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Horário de funcionamento
              </p>

              <div className="mt-3 space-y-2 text-sm text-zinc-600">

                {[
                  ["Segunda", "08:00 - 20:00"],
                  ["Terça", "08:00 - 20:00"],
                  ["Quarta", "08:00 - 20:00"],
                  ["Quinta", "08:00 - 20:00"],
                  ["Sexta", "08:00 - 20:00"],
                  ["Sábado", "08:00 - 20:00"],
                ].map(([day, hours]) => (
                  <div
                    key={day}
                    className="flex justify-between border-b border-zinc-100 pb-2"
                  >
                    <span>{day}</span>
                    <span>{hours}</span>
                  </div>
                ))}

                <div className="flex justify-between pt-1">
                  <span>Domingo</span>
                  <span className="text-zinc-400">Fechado</span>
                </div>

              </div>
            </div>

            {/* CONTATO */}
            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Contato
              </p>

              <div className="mt-3 flex flex-col gap-3">

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-600 transition hover:text-blue-600"
                >
                  WhatsApp: (31) 97519-5576
                </a>

                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-600 transition hover:text-blue-600"
                >
                  Instagram: @BARBALLAN_
                </a>

              </div>
            </div>

            {/* AGENDAMENTO */}
            <a
              href={bempUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block rounded-lg bg-blue-600 px-6 py-4 text-center font-semibold text-white transition hover:bg-blue-500"
            >
              Agendar Agora
            </a>

          </div>

          {/* LOCALIZAÇÃO */}
          <div className="flex min-h-[500px] items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">

            <div className="px-8 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-3xl">
                📍
              </div>

              <h3 className="mt-5 text-xl font-semibold text-zinc-950">
                Barballan
              </h3>

              <p className="mx-auto mt-3 max-w-sm leading-7 text-zinc-600">
                Avenida Fausto Ribeiro da Silva, 1257 / Loja 03
                <br />
                Distrito Industrial Bandeirinhas
                <br />
                Betim - MG
              </p>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-lg border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-700 transition hover:border-blue-600 hover:text-blue-600"
              >
                Ver localização
              </a>

            </div>

          </div>

        </div>

        {/* DIFERENCIAIS */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Ambiente climatizado",
            "Atende crianças",
            "Esportes ao vivo",
            "Música ambiente",
            "TV",
            "Wi-Fi",
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-zinc-200 bg-white px-5 py-4 text-center text-sm text-zinc-600 shadow-sm"
            >
              {item}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}