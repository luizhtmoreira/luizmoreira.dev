"use client";

import { Year } from "@/lib/Year";
import GraphHero from "./GraphHero";
import { useLang, useT } from "@/lib/i18n";
import {
  about,
  education,
  experience,
  featuredProjects,
  hero,
  identity,
  metrics,
  otherProjects,
  skills,
  ui,
} from "@/content/profile";

export default function Portfolio() {
  const t = useT();
  const { lang, toggle } = useLang();

  return (
    <main className="relative z-10">
      {/* Navegação */}
      <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-[var(--bg)]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-3.5 md:px-10">
          <span className="v3-mono text-sm font-medium">
            {identity.short}
            <span className="text-[var(--teal)]">.</span>
          </span>
          <div className="flex items-center gap-6">
            <nav className="hidden gap-6 md:flex">
              {[
                { href: "#work", label: t(ui.work) },
                { href: "#projects", label: t(ui.projects) },
                { href: "#about", label: t(about.heading) },
              ].map((l) => (
                <a key={l.href} href={l.href} className="v3-label transition-colors hover:text-[var(--teal)]">
                  {l.label}
                </a>
              ))}
            </nav>
            <button
              onClick={toggle}
              className="v3-label cursor-pointer transition-colors hover:text-[var(--teal)]"
              aria-label={lang === "pt" ? "Switch to English" : "Mudar para português"}
            >
              <span className={lang === "pt" ? "text-[var(--teal)]" : ""}>PT</span>
              <span className="mx-1 text-[var(--rule-bright)]">·</span>
              <span className={lang === "en" ? "text-[var(--teal)]" : ""}>EN</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Hero: texto e grafo em colunas separadas ─────────── */}
      <section className="relative overflow-hidden">
        <div className="v3-grid" aria-hidden />

        <div className="relative z-10 mx-auto grid max-w-[1280px] items-center gap-10 px-6 py-20 md:px-10 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-14">
          {/* Coluna de texto */}
          <div className="flex flex-col">
            <p className="v3-label reveal" style={{ ["--d" as string]: "0ms" }}>
              {identity.name} · {t(identity.location)}
            </p>

            <h1
              className="reveal mt-5 text-[clamp(2.1rem,5.2vw,4.1rem)] font-bold leading-[1.02] tracking-[-0.04em]"
              style={{ ["--d" as string]: "90ms" }}
            >
              {t(hero.tagline)}
            </h1>

            <p
              className="reveal mt-6 max-w-xl text-base leading-relaxed text-[var(--ink-dim)] md:text-lg"
              style={{ ["--d" as string]: "200ms" }}
            >
              {t(hero.blurb)}
            </p>

            <div
              className="reveal mt-9 flex flex-wrap items-center gap-x-7 gap-y-3"
              style={{ ["--d" as string]: "300ms" }}
            >
              <a className="v3-link v3-mono text-sm" href={`mailto:${identity.email}`}>
                {identity.email}
              </a>
              <a className="v3-link v3-mono text-sm" href={identity.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a className="v3-link v3-mono text-sm" href={identity.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Coluna do grafo: área própria, nada se sobrepõe */}
          <div className="reveal relative" style={{ ["--d" as string]: "380ms" }}>
            <div className="v3-glow" aria-hidden />
            <div className="relative h-[clamp(340px,52vw,560px)] w-full">
              <GraphHero />
            </div>
            <p className="v3-label mt-4 hidden text-center lg:block">
              {lang === "pt"
                ? "passe o mouse pelo grafo — os nós são projetos e o que os conecta"
                : "hover the graph — nodes are projects and what connects them"}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* ── Métricas ───────────────────────────────────────── */}
        <section className="border-t border-[var(--rule)] py-20 md:py-28">
          <span className="v3-label">{lang === "pt" ? "Resultados" : "Results"}</span>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {metrics.map((m) => (
              <div key={m.value} className="v3-card on-scroll p-6">
                <div className="v3-figure text-[clamp(1.6rem,3vw,2.3rem)]">{m.value}</div>
                <div className="mt-3 text-sm font-medium">{t(m.label)}</div>
                <div className="mt-1.5 text-xs leading-relaxed text-[var(--ink-faint)]">{t(m.note)}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Experiência ────────────────────────────────────── */}
        <section id="work" className="border-t border-[var(--rule)] py-20 md:py-28">
          <span className="v3-label">{t(ui.work)}</span>
          <div className="mt-10 flex flex-col gap-10">
            {experience.map((job) => (
              <article key={`${job.org}-${t(job.role)}`} className="v3-trace on-scroll">
                <span className="v3-dot" aria-hidden />
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                    {t(job.role)} <span className="text-[var(--teal)]">· {job.org}</span>
                  </h3>
                  <span className="v3-label">{t(job.period)}</span>
                </div>
                <p className="v3-mono mt-2 text-sm text-[var(--ink-dim)]">{t(job.summary)}</p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {job.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-[var(--ink-dim)]">
                      <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-[var(--teal-dim)]" />
                      {t(b)}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ── Projetos em destaque ───────────────────────────── */}
        <section id="projects" className="border-t border-[var(--rule)] py-20 md:py-28">
          <span className="v3-label">{t(ui.featured)}</span>
          <div className="mt-10 flex flex-col gap-6">
            {featuredProjects.map((p) => (
              <article key={p.slug} className="v3-card on-scroll p-7 md:p-10">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h3 className="text-2xl font-semibold tracking-tight md:text-4xl">{t(p.name)}</h3>
                  <span className="v3-label">
                    {p.role ? `${t(p.role)} · ` : ""}
                    {p.year}
                  </span>
                </div>
                <p className="v3-mono mt-2 text-sm text-[var(--teal)]">{t(p.kicker)}</p>
                <p className="mt-6 max-w-3xl text-lg leading-relaxed">{t(p.summary)}</p>

                <div className="mt-7 rounded-sm border-l-2 border-[var(--teal)] bg-[var(--bg)] p-5">
                  <span className="v3-label text-[var(--teal)]">{t(ui.insightLabel)}</span>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-dim)]">{t(p.insight)}</p>
                </div>

                <ul className="mt-7 flex flex-col gap-2.5">
                  {p.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-[var(--ink-dim)]">
                      <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-[var(--teal-dim)]" />
                      {t(b)}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  {p.links.length > 0 ? (
                    p.links.map((l) => (
                      <a
                        key={l.href}
                        className="v3-link v3-mono text-sm"
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t(l.label)} ↗
                      </a>
                    ))
                  ) : (
                    <span className="v3-label">{t(ui.internalSystem)}</span>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="v3-chip">
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Outros projetos ────────────────────────────────── */}
        <section className="border-t border-[var(--rule)] py-20 md:py-28">
          <span className="v3-label">{t(ui.more)}</span>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {otherProjects.map((p) => (
              <a
                key={p.slug}
                href={p.links[0]?.href}
                target="_blank"
                rel="noreferrer"
                className="v3-card on-scroll group block p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold tracking-tight transition-colors group-hover:text-[var(--teal)]">
                    {t(p.name)}
                  </h3>
                  <span className="text-[var(--ink-faint)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--teal)]">
                    ↗
                  </span>
                </div>
                <p className="v3-mono mt-1 text-xs text-[var(--ink-faint)]">{t(p.kicker)}</p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-dim)]">{t(p.summary)}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-faint)]">{t(p.insight)}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="v3-chip">
                      {s}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ── Sobre + formação ───────────────────────────────── */}
        <section id="about" className="border-t border-[var(--rule)] py-20 md:py-28">
          <span className="v3-label">{t(about.heading)}</span>
          <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
            <div className="flex flex-col gap-5">
              {about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`on-scroll leading-relaxed ${
                    i === 0 ? "text-lg text-[var(--ink)]" : "text-base text-[var(--ink-dim)]"
                  }`}
                >
                  {t(p)}
                </p>
              ))}
            </div>

            <div className="v3-card on-scroll h-fit p-6">
              <span className="v3-label text-[var(--teal)]">{t(ui.educationHeading)}</span>
              <p className="mt-3 text-lg font-semibold">{t(education.degree)}</p>
              <p className="v3-mono text-sm text-[var(--ink-dim)]">{t(education.school)}</p>
              <p className="v3-mono mt-1 text-xs text-[var(--ink-faint)]">{t(education.period)}</p>
              <p className="mt-4 text-xs leading-relaxed text-[var(--ink-faint)]">{t(education.coursework)}</p>
              <div className="mt-5 border-t border-[var(--rule)] pt-4">
                <p className="text-sm text-[var(--ink-dim)]">{t(identity.languages)}</p>
                <a
                  className="v3-link v3-mono mt-2 inline-block text-xs"
                  href={identity.certificate}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t(ui.certificateLabel)} ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Habilidades ────────────────────────────────────── */}
        <section className="border-t border-[var(--rule)] py-20 md:py-28">
          <span className="v3-label">{t(ui.skillsHeading)}</span>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {skills.map((group) => (
              <div key={t(group.label)} className="v3-card on-scroll p-6">
                <span className="v3-label text-[var(--teal)]">{t(group.label)}</span>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((s, i) => (
                    <span key={i} className="v3-chip">
                      {t(s)}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Contato ────────────────────────────────────────── */}
        <section className="border-t border-[var(--rule)] py-24 md:py-32">
          <span className="v3-label">{t(ui.contactHeading)}</span>
          <h2 className="on-scroll mt-6 max-w-3xl text-[clamp(1.75rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-[-0.035em]">
            {t(ui.contactBlurb)}
          </h2>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            <a className="v3-link v3-mono text-base" href={`mailto:${identity.email}`}>
              {identity.email}
            </a>
            <a className="v3-link v3-mono text-base" href={identity.github} target="_blank" rel="noreferrer">
              github.com/{identity.githubHandle}
            </a>
            <a className="v3-link v3-mono text-base" href={identity.linkedin} target="_blank" rel="noreferrer">
              linkedin.com/in/{identity.linkedinHandle}
            </a>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule)] py-6">
          <span className="v3-label">
            © <Year /> {identity.name}
          </span>
          <a
            className="v3-label transition-colors hover:text-[var(--teal)]"
            href={identity.certificate}
            target="_blank"
            rel="noreferrer"
          >
            {t(ui.certificateLabel)} ↗
          </a>
        </footer>
      </div>
    </main>
  );
}
