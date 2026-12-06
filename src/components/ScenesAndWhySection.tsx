import React from 'react';
import { motion } from 'motion/react';
import { SCENES } from '../data/landingContent';

export const ScenesAndWhySection: React.FC = () => {
  return (
    <>
      <section
        id="ciclo"
        className="border-b border-white/10 bg-[#0F2432] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-[1140px] px-5 sm:px-6">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6AE6E]">
            Você se reconhece?
          </p>
          <h2 className="font-display max-w-[740px] text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.18] font-semibold text-[#F4EFE6]">
            Um relacionamento termina, outro começa… e a dor volta
          </h2>
          <p className="mt-4 max-w-[740px] text-base leading-relaxed text-[#B9C6CC]">
            Depois de algum tempo, você sente de novo rejeição, abandono ou
            falta de reconhecimento. Talvez o problema não esteja apenas em quem
            você escolhe, mas em algo que continua se repetindo dentro de você.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SCENES.map((scene, index) => (
              <motion.article
                key={scene.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group relative aspect-square overflow-hidden rounded-2xl border border-white/12 bg-[#0B1B26]"
              >
                <img
                  src={scene.image}
                  alt={scene.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07131C] via-[#07131C]/55 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="text-[15.5px] leading-snug font-semibold text-[#F4EFE6]">
                    {scene.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] font-medium text-[#E4C288]">
                    {scene.subtitle}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#0B1B26] py-16 sm:py-22">
        <div className="mx-auto grid max-w-[1140px] items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D6AE6E]">
              Por que acontece
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.18] font-semibold text-[#F4EFE6]">
              Repetimos justamente aquilo que nos faz sofrer
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#C2CFD6]">
              <p>
                Nossa história emocional começa muito antes do primeiro amor, na
                convivência com quem cuidou de nós. Ali aprendemos o que esperar
                do afeto: “para ser amada, preciso agradar”, “para evitar
                conflito, me calo”, “para não ser abandonada, faço de tudo”.
              </p>
              <p>
                Um dia isso foi proteção. Na vida adulta, a mesma estratégia
                vira um padrão de sofrimento, e você nem percebe que está
                reproduzindo uma forma antiga de buscar segurança.
              </p>
              <p className="text-[#E8EEF1]">
                Isso não significa que você procura sofrer, nem que seja culpada
                pelo que os outros fizeram. Significa que há algo a ser
                compreendido, e isso tem saída.
              </p>
            </div>
          </div>

          <blockquote className="relative rounded-2xl border border-[#D6AE6E]/25 bg-[#122B3A] p-7 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
            <span
              aria-hidden="true"
              className="font-display block text-5xl leading-none text-[#D6AE6E]/60"
            >
              “
            </span>
            <p className="font-display mt-2 text-xl leading-relaxed italic text-[#F4EFE6] sm:text-2xl">
              Talvez você esteja tentando receber hoje o amor que sentiu falta
              ontem.
            </p>
            <footer className="mt-5 border-t border-white/10 pt-4 text-xs tracking-wide uppercase text-[#D6AE6E]">
              Raiz emocional da repetição
            </footer>
          </blockquote>
        </div>
      </section>
    </>
  );
};
