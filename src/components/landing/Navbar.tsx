import Link from "next/link";
import Logo from "@/components/ui/Logo";

const links = [
  { href: "#services", label: "Nos services" },
  { href: "#pourquoi", label: "Pourquoi nous" },
  { href: "#programmes", label: "Programmes" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy-500/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-ink/70 transition hover:text-navy-500">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden text-sm font-semibold text-navy-600 hover:text-navy-500 sm:block">
            Connexion
          </Link>
          <Link href="/register" className="btn-primary !px-5 !py-2.5 text-sm">
            Inscrire mon enfant
          </Link>
        </div>
      </div>
    </header>
  );
}
