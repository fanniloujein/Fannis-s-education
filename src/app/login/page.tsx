"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Logo from "@/components/ui/Logo";
import AuthLayout from "@/components/ui/AuthLayout";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await signIn("credentials", { email, password, redirect: false });

    setLoading(false);
    if (res?.error) {
      setError(
        res.error === "EMAIL_NON_VERIFIE"
          ? "Merci de vérifier votre adresse email avant de vous connecter."
          : "Email ou mot de passe incorrect."
      );
      return;
    }
    // La redirection précise vers /dashboard/{role} est gérée par le middleware /dashboard.
    router.push("/dashboard/redirect");
  }

  return (
    <AuthLayout>
      <Link href="/" className="mb-8 inline-block">
        <Logo />
      </Link>
      <h1 className="text-2xl font-bold">Connexion</h1>
      <p className="mt-1.5 text-sm text-ink/60">Accédez à votre espace parent, professeur ou administrateur.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="text-sm font-medium text-ink/70">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-navy-500/15 px-4 py-2.5 text-sm outline-none focus:border-navy-500"
            placeholder="vous@exemple.com"
          />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-ink/70">Mot de passe</label>
            <Link href="/forgot-password" className="text-xs font-medium text-navy-500 hover:underline">
              Mot de passe oublié ?
            </Link>
          </div>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-navy-500/15 px-4 py-2.5 text-sm outline-none focus:border-navy-500"
            placeholder="••••••••"
          />
        </div>

        {error && <p className="rounded-lg bg-coral-500/10 px-4 py-2.5 text-sm text-coral-500">{error}</p>}

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Connexion en cours..." : "Se connecter"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-ink/60">
        Pas encore de compte ?{" "}
        <Link href="/register" className="font-semibold text-navy-500 hover:underline">
          Inscrivez votre enfant
        </Link>
      </p>
    </AuthLayout>
  );
}
