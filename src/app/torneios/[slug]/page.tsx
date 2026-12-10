import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  Images,
  PlayCircle,
  Trophy,
  Users,
} from "lucide-react";
import ParallaxDive from "@/components/ParallaxDive";
import ScrollReveal from "@/components/ScrollReveal";
import TournamentGallerySection from "@/components/TournamentGallerySection";
import TournamentCompetition from "@/components/TournamentCompetition";
import { pageMetadata } from "@/lib/seo";
import YouTubeShowcase from "@/components/YouTubeShowcase";
import TournamentReplays from "@/components/TournamentReplays";
import { fetchPadelteamsStats } from "@/lib/padelteams";
import { fetchLatestVideos, youtubeChannelUrl, youtubeLiveUrl } from "@/lib/youtube";
import { allTournaments, getTournamentSchedule } from "@/lib/tournament-schedule";
import { tournamentDates, tournamentPhase } from "@/lib/tournament-status";

function findTournament(slug: string) {
  return allTournaments.find((t) => t.slug === slug && t.hasDetailPage);
}

export async function generateStaticParams() {
  return allTournaments.filter((t) => t.hasDetailPage).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/torneios/[slug]">) {
  const { slug } = await params;
  const tournament = findTournament(slug);
  if (!tournament) return {};
  return pageMetadata({
    title: tournament.name,
    description: tournament.summary,
    path: `/torneios/${slug}`,
    image: tournament.poster ?? undefined,
  });
}

export default async function TournamentDetailPage({ params }: PageProps<"/torneios/[slug]">) {
  const { slug } = await params;
  const tournament = findTournament(slug);
  if (!tournament) notFound();

  const stats = tournament.padelteamsStatsUrl
    ? await fetchPadelteamsStats(tournament.padelteamsStatsUrl)
    : null;

  const schedule = await getTournamentSchedule(tournament);
  const hasCompetition = !!(tournament.padelteamsCid && schedule);

  // Enquanto o torneio decorre: diretos + últimos vídeos. Depois de terminar: as finais e a lista de todos os jogos.
  const phase = tournamentPhase(tournamentDates(tournament));
  const ongoing = phase === "a-decorrer";
  const finished = phase === "terminado";
  const registrationClosed = ongoing || finished;
  const showYoutube = ongoing && !!tournament.youtubeFilter;
  const galleryDays = (tournament.days ?? []).filter((d) => !d.noGallery);
  const ytVideos = showYoutube
    ? await fetchLatestVideos({ limit: 3, filter: tournament.youtubeFilter })
    : [];

  const replayVideos =
    finished && tournament.youtubeFilter
      ? await fetchLatestVideos({ limit: 60, filter: tournament.youtubeFilter })
      : [];
  // "Final M3", "Final F6"…, na ordem das categorias do torneio.
  const CATEGORY_ORDER = ["m3", "m4", "m5", "m6", "f6", "mx", "x6"];
  const categoryRank = (title: string) => {
    const c = title.match(/final\s+([a-z]\d)/i)?.[1]?.toLowerCase();
    const i = c ? CATEGORY_ORDER.indexOf(c) : -1;
    return i < 0 ? 99 : i;
  };
  const finalVideos = replayVideos
    .filter((v) => /\bfinal\b/i.test(v.title))
    .sort((a, b) => categoryRank(a.title) - categoryRank(b.title));
  // Todos os jogos, do primeiro dia para o último (a lista do canal vem do mais recente para o mais antigo).
  const allGames = [...replayVideos].reverse();
  const showReplays = replayVideos.length > 0;
  const searchUrl = `${youtubeChannelUrl}/search?query=${encodeURIComponent(
    tournament.youtubeFilter ?? tournament.name
  )}`;

  const hasPrizes = !!tournament.prizes?.length;

  const sections = [
    hasPrizes ? { id: "premios", label: "Prémios" } : null,
    tournament.padelteamsCid && schedule ? { id: "competicao", label: "Jogos e grupos" } : null,
    showYoutube ? { id: "diretos", label: "Diretos" } : null,
    showReplays ? { id: "videos", label: "Vídeos" } : null,
    galleryDays.length > 0 ? { id: "galeria", label: "Fotos" } : null,
    { id: "vencedores", label: "Finalistas" },
  ].filter((s): s is { id: string; label: string } => s !== null);

  return (
    <div>
      <ParallaxDive
        image={tournament.cover ?? "/images/real-tournament.jpg"}
        desktopPosition={tournament.coverPosition}
      >
        <p className="font-display text-xs tracking-[0.4em] uppercase text-[var(--color-lime)] mb-4">
          {tournament.tag}
        </p>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-7xl uppercase text-white">
          {tournament.name}
        </h1>
        <p className="mt-6 max-w-xl text-white/70">{tournament.dates}</p>
        {finished && (
          <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-display text-xs uppercase tracking-wide text-white backdrop-blur-sm">
            <Trophy size={14} className="text-[var(--color-lime)]" /> Torneio terminado
          </span>
        )}
      </ParallaxDive>

      <section className="container-bloko py-24">
        <ScrollReveal className="mb-14">
          <Link
            href="/torneios"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wide text-[var(--color-text-muted)] hover:text-white transition-colors mb-8"
          >
            <ArrowLeft size={14} /> Todos os torneios
          </Link>

          <div
            className={
              tournament.poster
                ? "grid lg:grid-cols-[380px_1fr] gap-10 lg:gap-14 items-start"
                : "max-w-3xl"
            }
          >
            {tournament.poster && (
              <div className="relative w-full max-w-[14rem] mx-auto sm:max-w-sm lg:max-w-none lg:mx-0 aspect-[4/5] rounded-2xl overflow-hidden glow-lime">
                <Image
                  src={tournament.poster}
                  alt={tournament.name}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 24rem, 14rem"
                  className="object-cover"
                />
              </div>
            )}

            <div>
              <p className="hidden sm:block text-[var(--color-text-muted)] mb-6">{tournament.summary}</p>

              {tournament.details && tournament.details.length > 0 && (
                <ul className="hidden sm:grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-8">
                  {tournament.details.map((d) => (
                    <li
                      key={d}
                      className="text-sm text-[var(--color-text-muted)] flex items-start gap-2"
                    >
                      <CheckCircle2 size={15} className="text-[var(--color-lime)] shrink-0 mt-0.5" />
                      {d}
                    </li>
                  ))}
                </ul>
              )}

              {stats && (
                <div className="glass-card rounded-2xl p-6 sm:mb-8">
                  <p className="flex items-center gap-2 font-display uppercase text-xs text-[var(--color-lime)] mb-4">
                    <BarChart3 size={15} /> {finished ? "O torneio em números" : "Inscrições em tempo real"}
                  </p>
                  <div className="grid grid-cols-3 gap-4">
                    {stats.categorias !== undefined && (
                      <div>
                        <p className="font-display text-2xl">{stats.categorias}</p>
                        <p className="text-[10px] uppercase tracking-wide text-[var(--color-text-muted)]">
                          Categorias
                        </p>
                      </div>
                    )}
                    {stats.participantes !== undefined && (
                      <div>
                        <p className="font-display text-2xl">{stats.participantes}</p>
                        <p className="text-[10px] uppercase tracking-wide text-[var(--color-text-muted)]">
                          Duplas inscritas
                        </p>
                      </div>
                    )}
                    {stats.jogadores !== undefined && (
                      <div>
                        <p className="font-display text-2xl">{stats.jogadores}</p>
                        <p className="text-[10px] uppercase tracking-wide text-[var(--color-text-muted)]">
                          Jogadores
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Também em telemóvel: Inscrever e Encontrar Parceiro só existem com inscrições abertas;
                  Resultados e Fotos só a partir do primeiro dia (antes disso as secções estão vazias). */}
              <div className="mt-6 sm:mt-0 flex flex-wrap gap-3">
                {tournament.registerUrl && !registrationClosed && (
                  <a
                    href={tournament.registerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 font-display uppercase tracking-wide px-6 py-3.5 rounded-full bg-[var(--color-lime)] text-black glow-lime hover:bg-[var(--color-lime-soft)] transition-colors"
                  >
                    Inscrever <ArrowRight size={15} />
                  </a>
                )}
                {tournament.partnerUrl && !registrationClosed && (
                  <a
                    href={tournament.partnerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 font-display uppercase tracking-wide px-6 py-3.5 rounded-full border border-white/20 text-white hover:border-[var(--color-lime)] hover:text-[var(--color-lime)] transition-colors"
                  >
                    <Users size={15} /> Encontrar Parceiro
                  </a>
                )}
                {registrationClosed && (hasCompetition || tournament.resultsUrl) && (
                  <a
                    href={hasCompetition ? "#competicao" : tournament.resultsUrl}
                    {...(hasCompetition ? {} : { target: "_blank", rel: "noreferrer" })}
                    className="inline-flex items-center gap-2 font-display uppercase tracking-wide px-6 py-3.5 rounded-full border border-white/20 text-white hover:border-[var(--color-lime)] hover:text-[var(--color-lime)] transition-colors"
                  >
                    <Trophy size={15} /> Ver Resultados
                  </a>
                )}
                {registrationClosed && galleryDays.length > 0 && (
                  <a
                    href="#galeria"
                    className="inline-flex items-center gap-2 font-display uppercase tracking-wide px-6 py-3.5 rounded-full border border-white/20 text-white hover:border-[var(--color-lime)] hover:text-[var(--color-lime)] transition-colors"
                  >
                    <Images size={15} /> Ver Fotos
                  </a>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {sections.length > 1 && (
        <nav
          aria-label="Secções do torneio"
          className="sticky top-20 z-30 border-y border-white/10 bg-[var(--color-bg)]/90 backdrop-blur-md"
        >
          <div className="no-scrollbar container-bloko flex gap-2 overflow-x-auto py-3">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="touch-manipulation inline-flex min-h-10 shrink-0 items-center rounded-full border border-white/15 px-4 font-display text-[11px] uppercase tracking-wide text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-lime)] hover:text-[var(--color-lime)]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </nav>
      )}

      {hasPrizes && (
        <section id="premios" className="container-bloko scroll-mt-40 py-12 sm:py-20">
          <ScrollReveal className="max-w-2xl mb-10">
            <p className="font-display text-xs tracking-[0.3em] uppercase text-[var(--color-blue-soft)] mb-4">
              Recompensas
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl uppercase">
              Prémios em jogo
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-5">
            {tournament.prizes!.map((group, i) => (
              <ScrollReveal key={group.title} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full">
                  <p className="flex items-center gap-2 font-display uppercase text-xs text-[var(--color-lime)] mb-4">
                    <Trophy size={15} /> {group.title}
                  </p>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-[var(--color-text-muted)] flex items-start gap-2"
                      >
                        <CheckCircle2 size={15} className="text-[var(--color-lime)] shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {hasCompetition && schedule && (
        <section id="competicao" className="container-bloko scroll-mt-40 py-12 sm:py-20">
          <ScrollReveal className="max-w-2xl mb-10">
            <p className="font-display text-xs tracking-[0.3em] uppercase text-[var(--color-blue-soft)] mb-4">
              Competição
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl uppercase">
              Jogos, grupos e quadro
            </h2>
          </ScrollReveal>
          {/* Sem animação de entrada neste bloco: é muito alto e deslizava 40 px enquanto se fazia scroll. */}
          <TournamentCompetition slug={tournament.slug} initial={schedule} />
          {tournament.padelteamsStatsUrl && (
            <p className="mt-8 text-sm text-[var(--color-text-muted)]">
              Consulte os dados completos em:{" "}
              <a
                href={tournament.padelteamsStatsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[var(--color-lime)] hover:underline"
              >
                PadelTeams <ExternalLink size={13} />
              </a>
            </p>
          )}
        </section>
      )}

      {showYoutube && (
        <div id="diretos" className="scroll-mt-40">
          <YouTubeShowcase
            initialVideos={ytVideos}
            filter={tournament.youtubeFilter}
            limit={3}
            channelUrl={youtubeChannelUrl}
            liveUrl={youtubeLiveUrl}
            eyebrow="Streams"
            title="Diretos e vídeos do torneio"
            sectionClassName="bg-[var(--color-bg-elevated)] py-12 sm:py-20"
          />
        </div>
      )}

      {showReplays && (
        <section id="videos" className="scroll-mt-40 bg-[var(--color-bg-elevated)] py-12 sm:py-20">
          <div className="container-bloko">
            <TournamentReplays
              finals={finalVideos}
              all={allGames}
              channelUrl={youtubeChannelUrl}
              searchUrl={searchUrl}
            />
          </div>
        </section>
      )}

      {galleryDays.length > 0 && (
        <section id="galeria" className="scroll-mt-40 bg-[var(--color-bg-elevated)] py-12 sm:py-20">
          <div className="container-bloko">
            <ScrollReveal className="max-w-2xl mb-10">
              <p className="font-display text-xs tracking-[0.3em] uppercase text-[var(--color-blue-soft)] mb-4">
                Galeria
              </p>
              <h2 className="font-display font-bold text-3xl md:text-4xl uppercase">
                Fotos por dia
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <TournamentGallerySection
                slug={tournament.slug}
                title={tournament.name}
                days={galleryDays}
              />
            </ScrollReveal>
          </div>
        </section>
      )}

      <section id="vencedores" className="container-bloko scroll-mt-40 py-12 sm:py-20">
        <ScrollReveal className="max-w-2xl mb-10">
          <p className="font-display text-xs tracking-[0.3em] uppercase text-[var(--color-blue-soft)] mb-4">
            Pódio
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl uppercase">Finalistas</h2>
        </ScrollReveal>

        {tournament.winners && tournament.winners.length > 0 && tournament.winners.every((w) => w.poster) ? (
          <ScrollReveal>
            <p className="mb-3 text-xs text-[var(--color-text-muted)] md:hidden">
              Desliza para ver todos os finalistas.
            </p>
            <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-3 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
              {tournament.winners.map((w) => (
                <div
                  key={`${w.category}-${w.place}`}
                  className="w-[78vw] max-w-[20rem] shrink-0 snap-center md:w-auto md:max-w-none"
                >
                  <div className="glass-card relative aspect-[4/5] overflow-hidden rounded-2xl">
                    <Image
                      src={w.poster!}
                      alt={`${w.category}${w.place ? ` — ${w.place}º lugar` : ""}: ${w.players}`}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 78vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        ) : tournament.winners && tournament.winners.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tournament.winners.map((w) => (
              <ScrollReveal key={w.category}>
                <div className="glass-card rounded-2xl overflow-hidden h-full">
                  {w.photo ? (
                    <div className="relative aspect-[4/3]">
                      <Image src={w.photo} alt={`Finalistas ${w.category}`} fill className="object-cover" />
                    </div>
                  ) : (
                    <div className="aspect-[4/3] flex items-center justify-center bg-white/5">
                      <Trophy size={28} className="text-[var(--color-lime)]" />
                    </div>
                  )}
                  <div className="p-5">
                    <p className="font-display uppercase text-sm text-[var(--color-lime)] mb-1">
                      {w.category}
                    </p>
                    <p className="text-sm text-white mb-1">{w.players}</p>
                    {w.sponsor && (
                      <p className="text-xs text-[var(--color-text-muted)]">
                        Prémio: {w.sponsor}
                      </p>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="glass-card rounded-2xl p-10 text-center text-[var(--color-text-muted)]">
            Finalistas em breve. Volta depois do torneio.
          </div>
        )}
      </section>

      {tournament.youtube && tournament.youtube.length > 0 && (
        <section className="bg-[var(--color-bg-elevated)] py-24">
          <div className="container-bloko">
            <ScrollReveal className="max-w-2xl mb-10">
              <p className="font-display text-xs tracking-[0.3em] uppercase text-[var(--color-blue-soft)] mb-4">
                Streams
              </p>
              <h2 className="font-display font-bold text-3xl md:text-4xl uppercase">
                Vídeos no YouTube
              </h2>
            </ScrollReveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {tournament.youtube.map((v) => (
                <ScrollReveal key={v.id}>
                  <a
                    href={`https://www.youtube.com/watch?v=${v.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="block glass-card rounded-2xl overflow-hidden group"
                  >
                    <div className="relative aspect-video">
                      <Image
                        src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                        alt={v.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                        <PlayCircle size={40} className="text-white" />
                      </div>
                    </div>
                    <p className="p-4 text-sm">{v.title}</p>
                  </a>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
