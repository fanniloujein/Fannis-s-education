"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Comment se déroule l'inscription de mon enfant ?",
    a: "Vous créez un compte parent, complétez votre fiche puis ajoutez votre enfant. Vous choisissez ensuite son niveau scolaire : la plateforme affiche automatiquement les matières disponibles pour ce niveau."
  },
  {
    q: "Puis-je choisir uniquement certaines matières ?",
    a: "Oui. Selon le niveau, vous pouvez cocher toutes les matières proposées ou seulement celles qui vous intéressent."
  },
  {
    q: "Comment sont fixés les tarifs ?",
    a: "Les tarifs (par séance, hebdomadaire, mensuel, trimestriel ou année complète) sont définis par notre équipe et visibles avant toute confirmation d'inscription."
  },
  {
    q: "Est-ce que je reçois un compte-rendu après chaque cours ?",
    a: "Oui, le professeur remplit un rapport détaillé après chaque séance : présence, chapitre étudié, comportement, points forts, points faibles et travail à faire. Vous recevez une notification dès qu'il est disponible."
  },
  {
    q: "Les cours peuvent-ils avoir lieu en ligne ?",
    a: "Oui, vous choisissez entre cours à domicile ou cours en ligne selon vos préférences et celles du professeur."
  }
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-20">
      <div className="text-center">
        <span className="eyebrow">Questions fréquentes</span>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">Tout ce qu&apos;il faut savoir</h2>
      </div>
      <div className="mt-10 space-y-3">
        {faqs.map((item, i) => (
          <div key={item.q} className="card overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
              aria-expanded={open === i}
            >
              <span className="font-medium">{item.q}</span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-navy-500 transition-transform ${open === i ? "rotate-180" : ""}`}
              />
            </button>
            {open === i && <p className="px-6 pb-5 text-sm leading-relaxed text-ink/65">{item.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
