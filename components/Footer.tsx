 const bempUrl = "https://barballan.bemp.online/833-barballan";

const whatsappUrl = "https://wa.me/5531975195576";

const instagramUrl = "https://www.instagram.com/barballan_/";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white text-zinc-900">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* MARCA */}
          <div>
            <div className="flex items-center">
              <img
                src="/images/logo.jpg"
                alt="Barballan"
                className="h-14 w-auto object-contain"
              />
            </div>

            <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-500">
              Estilo, precisão e experiência em cada corte.
            </p>
          </div>

          {/* MENU */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Navegação
            </h3>

            <nav className="mt-5 flex flex-col gap-3 text-sm text-zinc-600">

              <a href="#inicio" className="transition hover:text-blue-600">
                Início
              </a>

              <a href="#sobre" className="transition hover:text-blue-600">
                Sobre
              </a>

              <a href="#servicos" className="transition hover:text-blue-600">
                Serviços
              </a>

              <a href="#equipe" className="transition hover:text-blue-600">
                Equipe
              </a>

              <a href="#galeria" className="transition hover:text-blue-600">
                Galeria
              </a>

              <a href="#contato" className="transition hover:text-blue-600">
                Contato
              </a>

            </nav>
          </div>

          {/* CONTATO */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Contato
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-zinc-600">

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-blue-600"
              >
                WhatsApp
              </a>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-blue-600"
              >
                Instagram
              </a>

            </div>
          </div>

          {/* AGENDAMENTO */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Agendamento
            </h3>

            <p className="mt-5 text-sm leading-6 text-zinc-500">
              Escolha seu barbeiro, serviço e horário diretamente pela nossa
              plataforma de agendamento.
            </p>

            <a
              href={bempUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Agendar Agora
            </a>
          </div>

        </div>

        {/* LINHA FINAL */}
        <div className="mt-12 flex flex-col gap-4 border-t border-zinc-200 pt-8 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} Barballan. Todos os direitos
            reservados.
          </p>

          <p>
            Betim - MG
          </p>

        </div>

      </div>
    </footer>
  );
}