import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PROCESS_OFFERINGS } from '../data/landingContent';
import { WhatsAppButton } from './WhatsAppButton';

const PSYCHOANALYSIS_GOALS = [
  'investigar experiências do passado;',
  'compreender conflitos que influenciam suas escolhas;',
  'reconhecer comportamentos que se repetem em sua vida afetiva.',
];

export const PsychoanalysisSections: React.FC = () => {
  return (
    <>
      <section className="border-b border-white/10 bg-[#0B1B26] py-16 sm:py-22">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
          <div className="max-w-[780px]">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6AE6E]">
              Entender não basta
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.18] font-semibold text-[#F4EFE6]">
              Você sabe que precisa mudar, mas acaba fazendo tudo de novo?
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#C2CFD6]">
              <p>
                Você promete não aceitar mais certas situações. Decide que será
                diferente. Quando percebe, está agindo da mesma maneira.{' '}
                <strong className="font-semibold text-[#F4EFE6]">
                  Não é fraqueza.
                </strong>{' '}
                Entender racionalmente nem sempre é suficiente para transformar o
                que se repete emocionalmente.
              </p>
              <p>
                Você não reage só ao que acontece agora, mas ao significado que
                aquilo tem na sua história. Uma distância momentânea é sentida
                como rejeição. Um limite, como perda de amor. Por isso, a
                mudança pede novas experiências emocionais, e não só novas
                ideias.
              </p>
            </div>
          </div>

          <figure className="relative mt-10 overflow-hidden rounded-2xl border border-white/12 bg-[#0F2432]">
            <img
              src="/images/image_06.jpg"
              alt="Caminho sinuoso simbolizando a repetição emocional"
              loading="lazy"
              className="aspect-[1000/418] min-h-[220px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061118]/90 via-[#061118]/50 to-[#061118]/25" />
            <figcaption className="absolute inset-0 flex items-center justify-center px-6 text-center">
              <p className="font-display max-w-[680px] text-[clamp(1.25rem,2.6vw,1.95rem)] leading-snug font-medium text-[#F4EFE6] drop-shadow-md">
                Você sabe o caminho… mas algo faz você voltar sempre ao mesmo
                ponto.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        id="como-funciona"
        className="border-b border-[#0B1B26]/10 bg-[#F4EFE6] py-16 text-[#112634] sm:py-22"
      >
        <div className="mx-auto grid max-w-[1140px] items-start gap-10 px-5 sm:px-6 lg:grid-cols-[270px_1fr] lg:gap-14">
          <div className="mx-auto w-full max-w-[260px] lg:sticky lg:top-24 lg:mx-0">
            <div className="overflow-hidden rounded-2xl border border-[#112634]/12 bg-[#E5DDD0] shadow-[0_20px_50px_rgba(11,27,38,0.12)]">
              <img
                src="/images/image_07.jpg"
                alt="Sessão de psicoterapia: um espaço de escuta e acolhimento"
                width={236}
                height={314}
                loading="lazy"
                className="aspect-[236/314] w-full object-cover"
              />
              <div className="border-t border-[#112634]/10 bg-[#EDE6D9] px-4 py-3">
                <p className="text-xs font-medium text-[#375160]">
                  Um espaço de escuta e acolhimento para elaborar o que ficou
                  sem solução.
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-[720px]">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8E6428]">
              Abordagem Psicanalítica
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.18] font-semibold text-[#0E2330]">
              Como a psicanálise compreende a repetição
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#2D4756]">
              <p>
                A psicanálise oferece um espaço de{' '}
                <strong className="font-semibold text-[#0E2330]">
                  escuta e acolhimento
                </strong>{' '}
                para você compreender melhor sua história, seus sentimentos e a
                maneira como constrói seus relacionamentos.
              </p>
              <p>
                Às vezes, aquilo que não conseguimos compreender emocionalmente
                em nossa história não desaparece simplesmente.{' '}
                <strong className="font-semibold text-[#0E2330]">
                  Continua ativo dentro de nós.
                </strong>{' '}
                E, sem perceber, podemos voltar a viver situações que possuem a
                mesma emoção de experiências antigas.
              </p>
            </div>

            <blockquote className="my-7 rounded-2xl border border-[#112634]/12 bg-[#EAE2D3] p-6 sm:p-7">
              <p className="font-display text-lg leading-relaxed italic text-[#0E2330] sm:text-xl">
                “É como se uma parte de nós continuasse tentando resolver hoje
                algo que ficou sem solução no passado.”
              </p>
            </blockquote>

            <div className="space-y-4 text-base leading-relaxed text-[#2D4756]">
              <p>
                Você não está necessariamente escolhendo sofrer. Talvez esteja
                repetindo uma maneira antiga de lidar com algo que ainda não
                conseguiu compreender por completo.
              </p>
              <p className="font-medium text-[#0E2330]">
                Por meio do processo terapêutico, você pode:
              </p>
              <ul className="space-y-2.5">
                {PSYCHOANALYSIS_GOALS.map((goal) => (
                  <li key={goal} className="flex items-start gap-2.5">
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#8E6428]" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
              <p>
                O objetivo é ajudar você a compreender melhor a si mesmo(a),
                desenvolver novas maneiras de lidar com suas emoções e{' '}
                <strong className="font-semibold text-[#0E2330]">
                  construir relacionamentos mais saudáveis
                </strong>
                .
              </p>
              <p>
                Você não precisa continuar vivendo as mesmas histórias sem
                compreender o que está por trás delas.{' '}
                <strong className="font-semibold text-[#0E2330]">
                  O primeiro passo para mudar é começar a olhar para dentro de
                  si.
                </strong>
              </p>
            </div>

            <div className="mt-8">
              <WhatsAppButton
                label="Quero dar o primeiro passo"
                variant="primary"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#0F2432] py-16 sm:py-22">
        <div className="mx-auto grid max-w-[1140px] items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6AE6E]">
              Como a psicanálise ajuda
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.18] font-semibold text-[#F4EFE6]">
              Compreender a sua história para poder escrevê-la de outra forma
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#C2CFD6]">
              <p>
                A psicoterapia psicanalítica oferece um espaço seguro, sigiloso
                e sem julgamentos para investigar o que você nunca conseguiu
                explicar: por que age de certa maneira, por que escolhe certos
                tipos de relacionamento e por que continua aceitando o que lhe
                faz sofrer.
              </p>
              <p>
                Em vez de dar conselhos prontos, o trabalho analítico escuta{' '}
                <strong className="font-semibold text-[#F4EFE6]">você</strong>:
                suas palavras, silêncios, sonhos e a forma como você se
                relaciona. Aos poucos, aquilo que acontecia sem que você
                percebesse começa a ser compreendido, elaborado e transformado.
              </p>
            </div>

            <div className="mt-8">
              <WhatsAppButton label="Quero começar" variant="primary" />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0B1B26] shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
            <img
              src="/images/image_08.jpg"
              alt="Uma mulher abre a porta para um caminho iluminado"
              width={900}
              height={600}
              loading="lazy"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#0B1B26] py-16 sm:py-22">
        <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6AE6E]">
            O que o processo oferece
          </p>
          <h2 className="font-display max-w-[740px] text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.18] font-semibold text-[#F4EFE6]">
            O que muda quando você decide olhar para o que se repete
          </h2>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS_OFFERINGS.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/10 bg-[#122B3A] p-6 transition-colors hover:border-[#D6AE6E]/35"
              >
                <span className="font-display text-sm font-semibold tracking-wider text-[#D6AE6E]">
                  {item.number}
                </span>
                <h3 className="mt-2.5 text-[17px] font-semibold text-[#F4EFE6]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B9C6CC]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <figure className="relative mt-10 overflow-hidden rounded-2xl border border-white/12 bg-[#0F2432]">
            <img
              src="/images/image_09.jpg"
              alt="Horizonte sereno simbolizando um novo caminho nos relacionamentos"
              loading="lazy"
              className="aspect-[1000/539] max-h-[340px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061118]/90 via-[#061118]/50 to-[#061118]/25" />
            <figcaption className="absolute inset-0 flex items-center justify-center px-6 text-center">
              <p className="font-display max-w-[660px] text-[clamp(1.25rem,2.6vw,1.95rem)] leading-snug font-medium text-[#F4EFE6] drop-shadow-md">
                Você não precisa continuar repetindo a mesma história.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
};
