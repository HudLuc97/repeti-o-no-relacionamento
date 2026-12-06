import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { PATTERNS } from '../data/landingContent';
import { WhatsAppButton } from './WhatsAppButton';

export const PatternsInteractiveSection: React.FC = () => {
  const [selectedTitles, setSelectedTitles] = useState<string[]>([]);

  const togglePattern = (title: string) => {
    setSelectedTitles((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const personalizedMessage =
    selectedTitles.length > 0
      ? `Oi Hudson, gostaria de saber mais sobre a Consulta. Ao ler sobre a repetição nos relacionamentos, me identifiquei com: ${selectedTitles.join(', ')}.`
      : undefined;

  return (
    <section
      id="padroes"
      className="border-b border-white/10 bg-[#0F2432] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6AE6E]">
              Sete padrões comuns
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.18] font-semibold text-[#F4EFE6]">
              Quantos deles fazem parte da sua vida?
            </h2>
          </div>
          <p className="max-w-[400px] text-sm leading-relaxed text-[#B9C6CC]">
            Toque nos padrões que você reconhece hoje. Se quiser, você pode
            levar essa seleção diretamente para sua primeira conversa.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PATTERNS.map((pattern, index) => {
            const isSelected = selectedTitles.includes(pattern.title);
            const isLast = index === PATTERNS.length - 1;

            return (
              <button
                key={pattern.number}
                type="button"
                onClick={() => togglePattern(pattern.title)}
                aria-pressed={isSelected}
                className={`group text-left rounded-2xl border p-6 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C288] ${
                  isLast ? 'sm:col-span-2 lg:col-span-1' : ''
                } ${
                  isSelected
                    ? 'border-[#E4C288] bg-[#173A4B] shadow-[0_12px_32px_rgba(214,174,110,0.12)]'
                    : 'border-white/10 bg-[#122B3A] hover:border-[#D6AE6E]/45 hover:bg-[#153445]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-lg font-semibold text-[#E4C288]">
                    {pattern.number}
                  </span>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border text-xs transition-colors ${
                      isSelected
                        ? 'border-[#E4C288] bg-[#E4C288] text-[#0B1B26]'
                        : 'border-white/20 text-transparent group-hover:border-[#D6AE6E]/50'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                </div>

                <h3 className="mt-3 text-[17px] font-semibold text-[#F4EFE6]">
                  {pattern.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B9C6CC]">
                  {pattern.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#D6AE6E]/25 bg-[#0B1B26]/80 p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D6AE6E]/15 text-[#E4C288]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              {selectedTitles.length === 0 ? (
                <>
                  <p className="text-[15px] font-semibold text-[#F4EFE6]">
                    Reconheceu algum desses ciclos na sua história?
                  </p>
                  <p className="mt-0.5 text-sm text-[#B9C6CC]">
                    Mesmo que pareçam difíceis de explicar agora, podemos
                    investigar isso juntos com sigilo e acolhimento.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[15px] font-semibold text-[#F4EFE6]">
                    {selectedTitles.length}{' '}
                    {selectedTitles.length === 1
                      ? 'padrão selecionado'
                      : 'padrões selecionados'}
                  </p>
                  <p className="mt-0.5 text-sm text-[#E4C288]">
                    {selectedTitles.join(' · ')}
                  </p>
                </>
              )}
            </div>
          </div>

          <WhatsAppButton
            label={
              selectedTitles.length > 0
                ? 'Levar esses pontos para o WhatsApp'
                : 'Conversar sobre o que se repete'
            }
            message={personalizedMessage}
            variant="compact"
            className="w-full shrink-0 sm:w-auto"
          />
        </div>
      </div>
    </section>
  );
};
