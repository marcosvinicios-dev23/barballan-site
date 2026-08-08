 const galleryItems = [
  {
    title: "Cortes",
    description: "Estilo e precisão em cada detalhe.",
  },
  {
    title: "Ambiente",
    description: "Um espaço pensado para sua experiência.",
  },
  {
    title: "Barba",
    description: "Acabamentos que fazem a diferença.",
  },
  {
    title: "Detalhes",
    description: "Cuidado em cada etapa do atendimento.",
  },
  {
    title: "Fachada",
    description: "Conheça a identidade da Barballan.",
  },
  {
    title: "Experiência",
    description: "Muito mais que um simples corte.",
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="bg-white text-zinc-900">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">

        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Galeria
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl">
            Conheça a Barballan.
          </h2>

          <p className="mt-6 leading-8 text-zinc-600">
            Um pouco do nosso trabalho, do nosso espaço e dos detalhes que
            fazem parte da experiência Barballan.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex aspect-[4/3] items-center justify-center bg-zinc-100 transition duration-500 group-hover:bg-zinc-200">
                <div className="text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-zinc-300 bg-white text-2xl text-blue-600">
                    +
                  </div>

                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-zinc-400">
                    Foto
                  </p>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-zinc-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}