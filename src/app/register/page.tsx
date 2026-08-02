import Link from "next/link";
import Logo from "@/components/ui/Logo";
import AuthLayout from "@/components/ui/AuthLayout";
import { Users, GraduationCap, ShieldCheck } from "lucide-react";

export default function RegisterChoicePage() {
  return (
    <AuthLayout>
      <Link href="/" className="mb-8 inline-block">
        <Logo />
      </Link>
      <h1 className="text-2xl font-bold">Créer un compte</h1>
      <p className="mt-1.5 text-sm text-ink/60">
        L&apos;inscription en ligne est réservée aux parents. Les comptes professeur et
        administrateur sont créés par notre équipe.
      </p>

      <div className="mt-8 space-y-3">
        <Link
          href="/register/parent"
          className="flex items-center gap-4 rounded-xl border border-navy-500/15 p-4 transition hover:border-navy-500 hover:bg-navy-50"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-500">
            <Users size={20} />
          </div>
          <div>
            <p className="font-semibold">Je suis parent</p>
            <p className="text-sm text-ink/55">Inscrire mon enfant à des cours particuliers</p>
          </div>
        </Link>

        <div className="flex items-center gap-4 rounded-xl border border-navy-500/10 bg-navy-50/40 p-4 opacity-60">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy-500">
            <GraduationCap size={20} />
          </div>
          <div>
            <p className="font-semibold">Je suis professeur</p>
            <p className="text-sm text-ink/55">Compte créé par l&apos;administration</p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-navy-500/10 bg-navy-50/40 p-4 opacity-60">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy-500">
            <ShieldCheck size={20} />
          </div>
          <div>
            <p className="font-semibold">Administration</p>
            <p className="text-sm text-ink/55">Accès réservé à l&apos;équipe Fanni&apos;s Education</p>
          </div>
        </div>
      </div>

      <p className="mt-8 text-center text-sm text-ink/60">
        Déjà inscrit ?{" "}
        <Link href="/login" className="font-semibold text-navy-500 hover:underline">
          Se connecter
        </Link>
      </p>
    </AuthLayout>
  );
}
