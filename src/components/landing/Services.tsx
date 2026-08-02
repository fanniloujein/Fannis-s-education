import { Home, Laptop, Users2, FileSpreadsheet } from "lucide-react";

const services = [
  {
    icon: Users2,
    title: "Cours particuliers",
    description:
      "Du primaire au bac, dans toutes les matières clés : un professeur dédié qui suit la progression réelle de l'élève."
  },
  {
    icon: Home,
    title: "Cours à domicile",
    description: "Le professeur se déplace chez vous, aux horaires qui conviennent à toute la famille."
  },
  {
    icon: Laptop,
    title: "Cours en ligne",
    description: "Séances en visioconférence avec tableau interactif, pour apprendre depuis n'importe où."
  },
  {
    icon: FileSpreadsheet,
    title: "Formations bureautiques",
    description: "Word, Excel et PowerPoint, pour enfants comme pour adultes, avec un parcours adapté au niveau."
  }
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-2xl">
        <span className="eyebrow">Nos services</span>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Un accompagnement pédagogique complet</h2>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="card animate-fade-up p-6"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-500">
              <s.icon size={22} />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
