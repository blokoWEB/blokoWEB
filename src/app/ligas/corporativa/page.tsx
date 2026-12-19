import { ArrowRight, MessageCircle } from "lucide-react";
import ParallaxDive from "@/components/ParallaxDive";
import ScrollReveal from "@/components/ScrollReveal";
import { pageMetadata } from "@/lib/seo";
import { ligaCorporativa as liga, site } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Liga Corporativa de Padel em Bragança",
  description:
    "Liga Corporativa BLOKO: equipas de 3 a 4 jogadores, 15 jornadas e mais de 1000€ em prémios. Inscrições de 11 a 18 de Janeiro, arranque a 25 de Janeiro de 2027.",
  path: "/ligas/corporativa",
  image: "/images/ligas/liga-corporativa-smash-og.jpg",
});

const eyebrow = "font-display text-xs tracking-[0.3em] uppercase text-[var(--color-blue-soft)] mb-4";
const heading = "font-display font-bold text-3xl md:text-4xl uppercase";

const whatsappHref = `${site.whatsappUrl}?text=${encodeURIComponent(
  "Olá! Quero saber mais sobre a Liga Corporativa."
)}`;

const ctaBase =
  "inline-flex items-center gap-2 font-display uppercase tracking-wide whitespace-nowrap px-5 sm:px-6 py-3.5 rounded-full text-sm sm:text-base";

/** "Inscrever equipa" fica inativo ("Em breve") até haver link de inscrição em `liga.registerUrl`. */
function LigaCta({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {liga.registerUrl ? (
        <a
          href={liga.registerUrl}
          target="_blank"
          rel="noreferrer"
          className={`${ctaBase} bg-[var(--color-lime)] text-black glow-lime hover:bg-[var(--color-lime-soft)] transition-colors`}
        >
          Inscrever equipa <ArrowRight size={15} />
        </a>
      ) : (
        <button
          type="button"
          disabled
          className={`${ctaBase} cursor-not-allowed bg-[var(--color-lime)] text-black`}
        >
          Inscrever equipa
          <span className="rounded-full bg-black px-2 py-1 text-[10px] text-white">Em breve</span>
        </button>
      )}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        className={`${ctaBase} border border-white/20 text-white hover:border-[var(--color-lime)] hover:text-[var(--color-lime)] transition-colors`}
      >
        <MessageCircle size={15} /> Falar connosco
      </a>
    </div>
  );
}

export default function LigaCorporativaPage() {
  return (
    <div>
      <ParallaxDive image="/images/ligas/liga-corporativa-smash.jpg" desktopPosition="center top">
        <p className="font-display text-xs tracking-[0.4em] uppercase text-[var(--color-lime)] mb-4">
          Está de volta
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-7xl uppercase text-white">
          Liga <span className="block text-gradient-lime">Corporativa</span>
        </h1>
        <p className="mt-6 mb-8 max-w-xl text-white/80">
          Inscrições de 11 a 18 de Janeiro. Arranque a 25 de Janeiro de 2027.
        </p>
        <LigaCta className="justify-center" />
      </ParallaxDive>

      {/* Equipa */}
      <section className="container-bloko py-16 sm:py-24 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <ScrollReveal>
          <p className={eyebrow}>O formato</p>
          <h2 className={heading}>Representa a tua empresa</h2>
          <p className="mt-6 text-lg text-white">
            Ou encontra uma que patrocine a tua equipa. Não precisas de trabalhar lá: basta que a
            empresa dê o nome à equipa.
          </p>
          <p className="mt-4 text-[var(--color-text-muted)]">
            Em cada jornada, a equipa escolhe quem vai a jogo. Assim, nunca falham uma jornada.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <dl className="border-t border-white/15">
            {liga.numbers.map((n) => (
              <div
                key={n.label}
                className="flex items-center gap-6 border-b border-white/15 py-6"
              >
                <dd className="order-first w-32 sm:w-44 shrink-0 font-display font-extrabold text-4xl sm:text-5xl text-[var(--color-lime)]">
                  {n.value}
                </dd>
                <dt className="text-[var(--color-text-muted)]">
                  <span className="block font-semibold text-white">{n.label}</span>
                  {n.note}
                </dt>
              </div>
            ))}
          </dl>
        </ScrollReveal>
      </section>

      {/* Jornadas */}
      <section className="bg-[var(--color-bg-elevated)] py-16 sm:py-24">
        <div className="container-bloko grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <ScrollReveal>
            <p className={eyebrow}>Como funciona</p>
            <h2 className={heading}>Tu decides quando jogas</h2>
            <p className="mt-6 text-[var(--color-text-muted)]">
              Cada semana há uma jornada. As equipas combinam entre si o dia e a hora do jogo.
            </p>
            <p className="mt-6 border-l-4 border-[var(--color-lime)] pl-5">
              <span className="block font-semibold text-[var(--color-lime)]">
                1 jogo por semana, obrigatório.
              </span>
              Jornada por cumprir = perda de pontos.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div aria-hidden="true" className="grid grid-cols-5 gap-2 sm:gap-3">
              {Array.from({ length: liga.rounds }, (_, i) => (
                <span
                  key={i}
                  className="flex aspect-[5/3] items-center justify-center rounded-lg border border-white/20 font-display text-sm"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              ))}
            </div>
            <p className="mt-4 font-display text-sm uppercase tracking-wide">
              {liga.rounds} jornadas
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Fase final */}
      <section className="container-bloko py-16 sm:py-24 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <ScrollReveal>
          <p className={eyebrow}>Fase final</p>
          <h2 className={heading}>8 equipas na fase final</h2>
          <div className="mt-8 space-y-6">
            <p className="flex items-center gap-5">
              <span className="w-20 shrink-0 font-display font-extrabold text-5xl text-[var(--color-lime)]">
                6
              </span>
              melhores equipas apuradas diretamente
            </p>
            <p className="flex items-center gap-5">
              <span className="w-20 shrink-0 font-display font-extrabold text-5xl">+2</span>
              equipas entre o 7.º e o 14.º lugar
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div aria-hidden="true" className="space-y-1.5">
            {Array.from({ length: 16 }, (_, i) => i + 1).map((place) => (
              <div
                key={place}
                className={`rounded px-3 py-1 font-display text-xs ${
                  place <= 6
                    ? "bg-[var(--color-lime)] text-black"
                    : place <= 14
                      ? "border border-white/50"
                      : "border border-dashed border-white/20 text-[var(--color-text-muted)]"
                }`}
              >
                {place}.º
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Prémios */}
      <section className="bg-[var(--color-lime)] text-black py-16 sm:py-20">
        <div className="container-bloko text-center">
          <h2 className="font-display font-extrabold uppercase">
            <span className="block text-xl sm:text-3xl">Mais de</span>
            <span className="block text-6xl sm:text-8xl md:text-9xl leading-tight">1000€</span>
            <span className="block text-xl sm:text-3xl">em prémios</span>
          </h2>
        </div>
      </section>

      {/* Datas */}
      <section id="inscricoes" className="container-bloko scroll-mt-24 py-16 sm:py-24">
        <ScrollReveal className="max-w-3xl">
          <p className={eyebrow}>Datas</p>
          <h2 className={heading}>Garante a tua vaga</h2>
          <p className="mt-6 text-[var(--color-text-muted)]">
            São só 16 vagas. Inscreve a tua equipa assim que abrirem.
          </p>
          <ol className="my-10 border-t border-white/15">
            {liga.dates.map((d) => (
              <li
                key={d.date}
                className="flex items-baseline gap-5 sm:gap-10 border-b border-white/15 py-5"
              >
                <time
                  dateTime={d.date}
                  className={`w-24 sm:w-36 shrink-0 font-display font-bold text-xl sm:text-3xl uppercase ${
                    d.highlight ? "text-[var(--color-lime)]" : ""
                  }`}
                >
                  {d.day}
                </time>
                <span>
                  {d.label}
                  {d.time && (
                    <span className="whitespace-nowrap text-[var(--color-lime)]"> às {d.time}</span>
                  )}
                </span>
              </li>
            ))}
          </ol>
          <LigaCta />
        </ScrollReveal>
      </section>
    </div>
  );
}
