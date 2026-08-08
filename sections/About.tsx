export default function About() {
  return (
    <section
      id="sobre"
      className="bg-white py-24 text-zinc-900"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">

        {/* TEXTO */}
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Sobre a Barballan
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Mais que uma barbearia.
            <br />
            Uma experiência.
          </h2>

          <p className="mt-6 leading-8 text-zinc-600">
            A Barballan nasceu com o propósito de oferecer mais do que um
            simples corte. Nosso espaço foi pensado para proporcionar
            conforto, estilo e uma experiência diferenciada para cada cliente.
          </p>

          <p className="mt-4 leading-8 text-zinc-600">
            Aqui, cada detalhe importa. Do atendimento ao acabamento final,
            buscamos entregar qualidade, precisão e um ambiente onde você
            possa se sentir à vontade.
          </p>
        </div>

        {/* FOTO */}
        <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 shadow-sm">
          <img
            src="/images/unnamed.jpg"
            alt="Interior da Barballan"
            className="h-[500px] w-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}