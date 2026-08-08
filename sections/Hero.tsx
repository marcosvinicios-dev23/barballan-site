const bempUrl = "https://barballan.bemp.online/833-barballan";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="bg-zinc-50 text-zinc-900"
    >
      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center lg:py-28">

        {/* TEXTO */}
        <div className="max-w-2xl">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">
            Barbearia Barballan
          </p>

          <h1 className="text-5xl font-black leading-[1.05] tracking-tight text-zinc-950 sm:text-6xl lg:text-7xl">
            Estilo, precisão
            <span className="block text-blue-600">
              e experiência.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-zinc-600">
            Um espaço pensado para quem valoriza um bom corte, cuidado nos
            detalhes e uma experiência diferenciada.
          </p>

          {/* BOTÕES */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">

            <a
              href={bempUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-blue-600 px-7 py-4 text-center font-semibold text-white shadow-sm transition hover:bg-blue-500"
            >
              Agendar Agora
            </a>

            <a
              href="#servicos"
              className="rounded-lg border border-zinc-300 bg-white px-7 py-4 text-center font-semibold text-zinc-800 transition hover:border-blue-600 hover:text-blue-600"
            >
              Conhecer serviços
            </a>

          </div>

          {/* DIFERENCIAIS */}
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-zinc-500">
            <span>✦ Atendimento profissional</span>
            <span>✦ Ambiente climatizado</span>
            <span>✦ Betim - MG</span>
          </div>

        </div>

        {/* ESPAÇO PARA FOTO DO HERO */}
        <div className="relative">

          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">

            <div className="flex h-full items-center justify-center">

              <div className="text-center">

                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-zinc-300 text-3xl text-blue-600">
                  ✂
                </div>

                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-500">
                  Foto da Barballan
                </p>

                <p className="mt-2 text-sm text-zinc-400">
                  Foto principal será adicionada aqui
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}