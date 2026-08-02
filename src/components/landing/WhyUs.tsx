import { ClipboardCheck, BellRing, MessageCircle, ShieldCheck } from "lucide-react";

const reasons = [
  {
    icon: ClipboardCheck,
    title: "Un rapport après chaque séance",
    description: "Présence, chapitre étudié, points forts et travail à faire : le parent sait toujours où en est son enfant."
  },
  {
    icon: BellRing,
    title: "Rappels automatiques",
    description: "Notification 24h puis 1h avant chaque séance, par email et sur le site — plus aucun oubli."
  },
  {
    icon: MessageCircle,
    title: "Messagerie directe",
    description: "Échangez avec le professeur de votre enfant, avec pièces jointes et historique complet."
  },
  {
    icon: ShieldCheck,
    title: "Professeurs vérifiés",
    description: "Chaque enseignant est sélectionné et suivi par notre équipe pédagogique."
  }
];

export default function WhyUs() {
  return (
    <section id="pourquoi" className="bg-navy-500 py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-amber-200/80">Pourquoi nous choisir</span>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Conçu pour rassurer les parents, pas seulement planifier des cours</h2>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {reasons.map((r) => (
            <div key={r.title} className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-200">
                <r.icon size={22} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{r.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
