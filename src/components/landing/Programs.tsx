const programs = [
  { level: "Primaire", subjects: "Français · Arabe · Mathématiques · Sciences" },
  { level: "Collège", subjects: "Mathématiques · Physique · SVT" },
  { level: "3ème Économie", subjects: "Économie · Informatique" },
  { level: "Bac Économie", subjects: "Économie · Informatique" },
  { level: "3ème Informatique", subjects: "Informatique — tous modules" },
  { level: "Formation bureautique", subjects: "Word · Excel · PowerPoint" }
];

export default function Programs() {
  return (
    <section id="programmes" className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-2xl">
        <span className="eyebrow">Programmes</span>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Un parcours pour chaque niveau</h2>
        <p className="mt-3 text-ink/65">
          À l&apos;inscription, choisissez le niveau de votre enfant : la plateforme propose
          automatiquement les matières disponibles.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-navy-500/10">
        {programs.map((p, i) => (
          <div
            key={p.level}
            className={`flex flex-col justify-between gap-1 px-6 py-5 sm:flex-row sm:items-center ${
              i % 2 === 0 ? "bg-white" : "bg-navy-50/60"
            }`}
          >
            <span className="font-display font-semibold text-navy-600">{p.level}</span>
            <span className="text-sm text-ink/60">{p.subjects}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
