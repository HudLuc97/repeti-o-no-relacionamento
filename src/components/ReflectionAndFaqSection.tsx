import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, REFLECTION_QUESTIONS } from '../data/landingContent';
import { WhatsAppButton } from './WhatsAppButton';

export const ReflectionAndFaqSection: React.FC = () => {
  const [activeQuestion, setActiveQuestion] = useState<string | null>(
    REFLECTION_QUESTIONS[0].number
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  return (
    <>
      <section className="border-b border-white/10 bg-[#0F2432] py-16 sm:py-22">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
          <div className="max-w-[740px]">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6AE6E]">
              Para começar hoje
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.18] font-semibold text-[#F4EFE6]">
              Quatro perguntas para você se fazer agora
            </h2>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {REFLECTION_QUESTIONS.map((item) => {
              const isExpanded = activeQuestion === item.number;
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() =>
                    setActiveQuestion(isExpanded ? null : item.number)
                  }
                  aria-expanded={isExpanded}
                  className={`flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C288] ${
                    isExpanded
                      ? 'border-[#D6AE6E]/50 bg-[#163647]'
                      : 'border-white/10 bg-[#122B3A] hover:border-white/20'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-base font-semibold text-[#E4C288]">
                        {item.number}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#D6AE6E] transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                    <h3 className="mt-3 text-[17px] leading-snug font-semibold text-[#F4EFE6]">
                      {item.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B9C6CC]">
                      {item.prompts}
                    </p>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 border-t border-white/10 pt-3.5 text-xs leading-relaxed text-[#E4C288]">
                      {item.insight}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/10 bg-[#0B1B26]/70 p-6 sm:flex-row sm:items-center">
            <p className="max-w-[600px] text-[15px] leading-relaxed text-[#C2CFD6]">
              Se ao responder você sentiu que sozinha é difícil ir além, é
              muito comum.{' '}
              <strong className="font-semibold text-[#F4EFE6]">
                É para isso que a terapia existe.
              </strong>
            </p>
            <WhatsAppButton
              label="Agendar minha primeira conversa"
              variant="compact"
              className="w-full shrink-0 sm:w-auto"
            />
          </div>
        </div>
      </section>

      <section
        id="duvidas"
        className="border-b border-white/10 bg-[#0B1B26] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-[820px] px-5 sm:px-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6AE6E]">
            Dúvidas comuns
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.18] font-semibold text-[#F4EFE6]">
            Antes de dar o primeiro passo
          </h2>

          <div className="mt-8 space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#D6AE6E]/40 bg-[#132E3E]'
                      : 'border-white/10 bg-[#0F2432] hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C288]"
                  >
                    <span className="text-base font-semibold text-[#F4EFE6]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#E4C288] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 px-6 pt-4 pb-5 text-[15px] leading-relaxed text-[#C2CFD6]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
