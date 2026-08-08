 const team = [
  {
    name: "Kennedy Loiola",
    role: "Barbeiro",
    description:
      "Profissional dedicado a entregar precisão, estilo e um atendimento de qualidade.",
    specialties: "Cortes, barba e acabamento",
  },
  {
    name: "Lucca Martins",
    role: "Barbeiro",
    description:
      "Focado em detalhes e em criar um visual que combine com cada cliente.",
    specialties: "Cortes, acabamento e estilo",
  },
  {
    name: "Gabriel Henrique",
    role: "Barbeiro",
    description:
      "Atendimento personalizado e atenção em cada etapa do serviço.",
    specialties: "Cortes, barba e pigmentação",
  },
  {
    name: "Allan Silva",
    role: "Barbeiro",
    description:
      "Experiência e cuidado para proporcionar um resultado impecável.",
    specialties: "Cortes, barba e acabamento",
  },
];

const bempUrl = "https://barballan.bemp.online/833-barballan";

export default function Team() {
  return (
    <section id="equipe" className="bg-zinc-50 text-zinc-900">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">

        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Nossa equipe
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl">
            Profissionais que entendem de estilo.
          </h2>

          <p className="mt-6 leading-8 text-zinc-600">
            Conheça nossa equipe e escolha o profissional que combina com
            o seu estilo.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div
              key={member.name}
              className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex aspect-[4/5] items-center justify-center bg-zinc-100">
                <div className="text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-2xl font-bold text-blue-600 shadow-sm">
                    {member.name
                      .split(" ")
                      .map((name) => name[0])
                      .join("")}
                  </div>

                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-zinc-400">
                    Foto
                  </p>
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm font-medium text-blue-600">
                  {member.role}
                </p>

                <h3 className="mt-2 text-xl font-semibold text-zinc-900">
                  {member.name}
                </h3>

                <p className="mt-4 text-sm leading-6 text-zinc-600">
                  {member.description}
                </p>

                <p className="mt-4 text-xs uppercase tracking-wide text-zinc-500">
                  {member.specialties}
                </p>

                <a
                  href={bempUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                  Agendar
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}