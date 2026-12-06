import React from 'react';
import { Award, GraduationCap, MapPin } from 'lucide-react';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/landingContent';
import { WhatsAppButton, WhatsAppIcon } from './WhatsAppButton';

export const AboutAndCtaFooter: React.FC = () => {
  return (
    <>
      <section
        id="sobre"
        className="border-b border-white/10 bg-[#0F2432] py-16 sm:py-22"
      >
        <div className="mx-auto grid max-w-[1140px] items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6AE6E]">
              Sobre mim · Quem vai guiar você
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.18] font-semibold text-[#F4EFE6]">
              Muito prazer, sou Hudson Lucas
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#C2CFD6]">
              <p>
                Meu propósito é criar um espaço{' '}
                <strong className="font-semibold text-[#F4EFE6]">
                  seguro e acolhedor
                </strong>{' '}
                onde a escuta profunda se une a abordagens científicas para
                guiar você em sua jornada de autoconhecimento e cura. Minha
                trajetória une a profundidade da Psicanálise à Neuroeducação,
                permitindo uma compreensão integrativa da mente humana.
              </p>
              <p>
                Acredito que cada pessoa possui os recursos internos para a
                transformação. Em meu trabalho, integro Psicanálise Somática,
                TRMi e TDP, entrelaçando corpo, mente e inconsciente para ajudar
                você a reprocessar traumas e transformar padrões que não servem
                mais.
              </p>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#122B3A] p-5">
                <div className="flex items-center gap-2.5 text-[#E4C288]">
                  <GraduationCap className="h-5 w-5 shrink-0" />
                  <h3 className="text-[15px] font-semibold text-[#F4EFE6]">
                    Formação &amp; Registro
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B9C6CC]">
                  Psicanalista Clínico (ABP/RJ 10.353), Formação Superior em
                  Neuroeducação e Graduando em Ressocialização de Toxicômanos.
                  Pós-graduado em Psicobiologia e pós-graduado em TCC (Terapia
                  Cognitivo-Comportamental).
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#122B3A] p-5">
                <div className="flex items-center gap-2.5 text-[#E4C288]">
                  <Award className="h-5 w-5 shrink-0" />
                  <h3 className="text-[15px] font-semibold text-[#F4EFE6]">
                    Afiliações Institucionais
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B9C6CC]">
                  Membro da ABP® (Associação Brasileira de Psicanálise),
                  reconhecida pela ABRAPIP (Orlando, Flórida) e afiliada ao IMH
                  (Colombo, Sri Lanka).
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[440px] lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0B1B26] shadow-[0_26px_65px_rgba(0,0,0,0.45)]">
              <img
                src="/images/image_10.jpg"
                alt="Hudson Lucas, Psicanalista Integrativo"
                width={800}
                height={816}
                loading="lazy"
                className="aspect-[800/816] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#07131B] py-20 sm:py-28">
        <img
          src="/images/image_11.jpg"
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#07131B]/85 via-[#07131B]/75 to-[#07131B]/95"
        />

        <div className="relative mx-auto max-w-[780px] px-5 text-center sm:px-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6AE6E]">
            Talvez seja hora
          </p>
          <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.85rem)] leading-[1.15] font-semibold text-[#F4EFE6]">
            Talvez seja hora de parar de repetir e começar a{' '}
            <em className="font-medium text-[#E4C288]">compreender.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-[600px] text-base leading-relaxed text-[#D4DFE4]">
            Você não precisa esperar mais um relacionamento terminar para olhar
            para aquilo que está se repetindo. A terapia pode ser o começo de
            uma nova compreensão sobre você, sua história e seus
            relacionamentos.
          </p>

          <div className="mt-8 flex justify-center">
            <WhatsAppButton
              label={`Falar no WhatsApp: ${WHATSAPP_DISPLAY}`}
              variant="primary"
              className="w-full sm:w-auto"
            />
          </div>

          <div className="mt-6 flex flex-col items-center gap-1.5 text-sm">
            <p className="inline-flex items-center gap-1.5 font-semibold text-[#E4C288]">
              <MapPin className="h-4 w-4" />
              Atendimento Presencial e Online
            </p>
            <p className="max-w-[520px] text-xs text-[#A9BBC4]">
              Você não precisa continuar vivendo inconscientemente aquilo que
              ainda não conseguiu compreender.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#061017] py-9 text-center text-xs leading-relaxed text-[#95A7B0]">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
          <p className="text-sm font-medium text-[#E8EEF1]">
            Hudson Lucas · Psicanalista Integrativo · ABP/RJ 10.353 ·
            @hudsonlucaspsc
          </p>
          <p className="mt-2">
            A psicoterapia não substitui acompanhamento médico quando
            necessário.
          </p>
        </div>
      </footer>

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#052310] shadow-[0_12px_32px_rgba(37,211,102,0.38)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C288]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
};
