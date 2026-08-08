"use client";

import { useState } from "react";

const bempUrl = "https://barballan.bemp.online/833-barballan";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Início", "#inicio"],
    ["Sobre", "#sobre"],
    ["Serviços", "#servicos"],
    ["Equipe", "#equipe"],
    ["Galeria", "#galeria"],
    ["Contato", "#contato"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* LOGO */}
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="flex items-center"
        >
          <img
            src="/images/logo.jpg"
            alt="Barballan"
            className="h-14 w-auto object-contain"
          />
        </a>

        {/* MENU DESKTOP */}
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-zinc-700 transition hover:text-blue-600"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* AGENDAR */}
        <a
          href={bempUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 lg:block"
        >
          Agendar Agora
        </a>

        {/* BOTÃO MOBILE */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-300 text-xl text-zinc-900 lg:hidden"
          aria-label="Abrir menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* MENU MOBILE */}
      {menuOpen && (
        <div className="border-t border-zinc-200 bg-white px-6 py-6 lg:hidden">
          <nav className="flex flex-col gap-5">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-base font-medium text-zinc-700 transition hover:text-blue-600"
              >
                {label}
              </a>
            ))}

            <a
              href={bempUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-lg bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Agendar Agora
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}