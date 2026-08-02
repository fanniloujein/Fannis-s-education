"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/ui/Logo";
import AuthLayout from "@/components/ui/AuthLayout";
import { MailCheck } from "lucide-react";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // En production : POST /api/auth/forgot-password -> envoi d'un email via Resend
    setSent(true);
  }

  return (
    <AuthLayout>
      <Link href="/" className="mb-8 inline-block">
        <Logo />
      </Link>

      {!sent ? (
        <>
          <h1 className="text-2xl font-bold">Mot de passe oublié</h1>
          <p className="mt-1.5 text-sm text-ink/60">
            Indiquez votre email, nous vous envoyons un lien de réinitialisation.
          </p>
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
            <button type="submit" className="btn-primary w-full">
              Envoyer le lien de réinitialisation
            </button>
          </form>
        </>
      ) : (
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-leaf-500/10 text-leaf-500">
            <MailCheck size={26} />
          </div>
          <h1 className="mt-5 text-xl font-bold">Email envoyé</h1>
          <p className="mt-2 text-sm text-ink/60">
            Si un compte existe pour <span className="font-medium">{email}</span>, un lien de
            réinitialisation vient d&apos;être envoyé.
          </p>
        </div>
      )}

      <p className="mt-8 text-center text-sm text-ink/60">
        <Link href="/login" className="font-semibold text-navy-500 hover:underline">
          Retour à la connexion
        </Link>
      </p>
    </AuthLayout>
  );
}
