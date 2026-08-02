import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <span className="eyebrow">Contact</span>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Une question avant de vous inscrire ?</h2>
          <p className="mt-3 max-w-md text-ink/65">
            Notre équipe pédagogique vous répond sous 24h pour vous orienter vers le bon
            programme.
          </p>
          <div className="mt-8 space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-navy-500" /> contact@fannis-education.com
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-navy-500" /> +216 71 000 000
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-navy-500" /> Tunis, Tunisie
            </div>
          </div>
        </div>

        <form className="card space-y-4 p-6">
          <div>
            <label className="text-sm font-medium text-ink/70">Nom complet</label>
            <input className="mt-1.5 w-full rounded-lg border border-navy-500/15 px-4 py-2.5 text-sm outline-none focus:border-navy-500" placeholder="Votre nom" />
          </div>
          <div>
            <label className="text-sm font-medium text-ink/70">Email</label>
            <input type="email" className="mt-1.5 w-full rounded-lg border border-navy-500/15 px-4 py-2.5 text-sm outline-none focus:border-navy-500" placeholder="vous@exemple.com" />
          </div>
          <div>
            <label className="text-sm font-medium text-ink/70">Message</label>
            <textarea rows={4} className="mt-1.5 w-full rounded-lg border border-navy-500/15 px-4 py-2.5 text-sm outline-none focus:border-navy-500" placeholder="Comment pouvons-nous vous aider ?" />
          </div>
          <button type="submit" className="btn-primary w-full">Envoyer le message</button>
        </form>
      </div>
    </section>
  );
}
