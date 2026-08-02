import Logo from "@/components/ui/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-navy-500/10 bg-navy-900 text-white/70">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              La plateforme qui accompagne parents, élèves et enseignants, du premier cours
              particulier au suivi quotidien.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-white">Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>Cours particuliers</li>
              <li>Cours à domicile</li>
              <li>Cours en ligne</li>
              <li>Formations bureautiques</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-white">Plateforme</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>Espace parent</li>
              <li>Espace professeur</li>
              <li>Administration</li>
              <li>FAQ</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>contact@fannis-education.com</li>
              <li>+216 71 000 000</li>
              <li>Tunis, Tunisie</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40">
          © {new Date().getFullYear()} Fanni&apos;s Education. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
