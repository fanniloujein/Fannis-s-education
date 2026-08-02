import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-fade-up">
          <span className="eyebrow">Cours particuliers · Formations · Suivi pédagogique</span>
          <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl lg:text-[3.4rem]">
            Le carnet de suivi de votre enfant,{" "}
            <span className="relative inline-block text-navy-500">
              enfin numérique
              <svg
                className="absolute -bottom-1 left-0 w-full"
                height="10"
                viewBox="0 0 200 10"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M0 7 Q50 2 100 6 T200 5" stroke="#FDE68A" strokeWidth="6" fill="none" strokeLinecap="round" />
              </svg>
            </span>
            .
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink/70">
            Fanni&apos;s Education organise les cours particuliers, à domicile ou en ligne, et donne
            aux parents un compte-rendu clair après chaque séance : présence, chapitre étudié,
            points forts, travail à faire — sans rien demander au professeur.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/register" className="btn-primary">
              Inscrire mon enfant <ArrowRight size={16} />
            </Link>
            <Link href="#services" className="btn-secondary">
              Découvrir la plateforme
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink/60">
            {["Primaire au Bac", "Domicile ou en ligne", "Rapport après chaque séance"].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-leaf-500" /> {item}
              </span>
            ))}
          </div>
        </div>

        {/* Signature : mockup d'un rapport quotidien, façon fiche de carnet */}
        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="absolute -right-6 -top-6 h-full w-full rounded-2xl bg-amber-200/60 md:-right-8 md:-top-8" />
          <div className="relative rounded-2xl border border-navy-500/10 bg-white shadow-card">
            <div className="flex items-center gap-2 border-b border-navy-500/10 px-6 py-4">
              {["Résumé", "Présence", "Devoirs"].map((tab, i) => (
                <span
                  key={tab}
                  data-active={i === 0}
                  className="binder-tab !border-b !shadow-none"
                  style={i === 0 ? { boxShadow: "none" } : {}}
                >
                  {tab}
                </span>
              ))}
            </div>
            <div className="bg-ruled-paper px-6 py-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-lg font-semibold">Yasmine — Mathématiques</p>
                  <p className="font-mono text-xs text-ink/50">Séance du 28/07/2026 · Mme Amira Trabelsi</p>
                </div>
                <span className="rounded-full bg-leaf-500/10 px-3 py-1 text-xs font-semibold text-leaf-500">Présente</span>
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                <div>
                  <dt className="font-medium text-ink/50">Chapitre étudié</dt>
                  <dd>Fractions simples et fractions équivalentes</dd>
                </div>
                <div>
                  <dt className="font-medium text-ink/50">Points forts</dt>
                  <dd>Bonne compréhension des notions de base</dd>
                </div>
                <div>
                  <dt className="font-medium text-ink/50">Travail à faire</dt>
                  <dd>Exercices 12 à 15, page 34</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
