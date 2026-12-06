import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppButton';

const NAV_ITEMS = [
  { href: '#ciclo', label: 'O Ciclo' },
  { href: '#padroes', label: 'Padrões' },
  { href: '#como-funciona', label: 'Como Funciona' },
  { href: '#duvidas', label: 'Dúvidas' },
  { href: '#sobre', label: 'Sobre' },
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1B26]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1140px] items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
        <a
          href="#"
          className="font-display text-xl font-semibold tracking-tight text-[#F4EFE6] whitespace-nowrap transition-colors hover:text-[#E4C288]"
        >
          Hudson Lucas
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#C2CFD6] whitespace-nowrap transition-colors hover:text-[#F4EFE6]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <WhatsAppButton
            label="Agendar conversa"
            variant="header"
            showIcon={false}
            className="hidden sm:inline-flex"
          />
          <WhatsAppButton
            label="Agendar"
            variant="header"
            showIcon={false}
            className="sm:hidden px-3.5 py-2 text-xs"
          />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-lg border border-white/12 p-2 text-[#C2CFD6] transition-colors hover:border-white/25 hover:text-[#F4EFE6] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0E2330] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#C2CFD6] transition-colors hover:text-[#E4C288]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
