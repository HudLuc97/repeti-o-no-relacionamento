import React from 'react';
import { Check, ShieldCheck, MapPin } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppButton';

const HERO_PAINS = [
  'A mesma sensação de rejeição e abandono',
  'A mesma necessidade de agradar para ser amada',
  'O mesmo medo de perder, mesmo quando “sabe” que não deveria',
];

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#0E2330] via-[#0B1B26] to-[#0B1B26] pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#D6AE6E]/[0.06] blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[1140px] items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6AE6E]">
            Repetição nos relacionamentos · Atendimento Presencial e Online
          </p>

          <h1 className="font-display text-[clamp(2.15rem,4.3vw,3.45rem)] leading-[1.09] font-semibold tracking-tight text-[#F4EFE6]">
            Por que você sempre vive{' '}
            <em className="font-medium text-[#E4C288]">a mesma história</em> no
            amor?
          </h1>

          <p className="mt-5 max-w-[540px] text-lg leading-relaxed font-medium text-[#E8EEF1] sm:text-[19px]">
            Pessoas diferentes. Relacionamentos diferentes. Mas, no final, a
            mesma dor.
          </p>

          <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
            {HERO_PAINS.map((pain) => (
              <li
                key={pain}
                className="flex items-start gap-3 text-[15.5px] leading-snug text-[#C7D3D9]"
              >
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D6AE6E]/15 text-[#E4C288]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <span>{pain}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-[580px] text-[15.5px] leading-relaxed text-[#B9C6CC]">
            Isso não é azar, nem falta de força de vontade. Na psicanálise, a
            repetição pode revelar conflitos inconscientes que ainda não foram
            elaborados.{' '}
            <strong className="font-semibold text-[#F4EFE6]">
              E o que é compreendido pode deixar de se repetir.
            </strong>
          </p>

          <div className="mt-8 flex flex-col items-start gap-4">
            <WhatsAppButton
              label="Quero entender o que se repete comigo"
              variant="primary"
              className="w-full sm:w-auto"
            />

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#9EB0B8]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#D6AE6E]" />
                Atendimento sigiloso e acolhedor · Sem compromisso para o
                primeiro contato
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#E4C288]">
                <MapPin className="h-4 w-4" />
                Presencial (RJ) e Online
              </span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
          <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#122B3A] shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
            <img
              src="/images/image_01.jpg"
              alt="Hudson Lucas, psicanalista e terapeuta integrativo"
              width={900}
              height={985}
              className="aspect-[900/985] w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08151E] via-[#08151E]/75 to-transparent px-6 pt-16 pb-5">
              <p className="font-display text-lg font-medium text-[#F4EFE6]">
                Hudson Lucas
              </p>
              <p className="mt-0.5 text-xs tracking-wide text-[#D6AE6E]">
                Psicanalista Integrativo · ABP/RJ 10.353
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
