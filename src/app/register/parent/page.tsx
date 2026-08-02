"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, UploadCloud } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { EducationLevel, LEVEL_LABELS, getSubjectsForLevel } from "@/lib/subjects";

const STEPS = ["Compte", "Parent", "Enfant", "Niveau", "Matières", "Récapitulatif"];

interface FormState {
  email: string;
  password: string;
  parentFirstName: string;
  parentLastName: string;
  phone: string;
  address: string;
  childFirstName: string;
  childLastName: string;
  birthDate: string;
  gender: "M" | "F";
  school: string;
  grade: string;
  level: EducationLevel | "";
  bureauticParticipant: "ENFANT" | "ADULTE" | "";
  selectedSubjects: string[];
  wantsStudentAccount: boolean;
  studentEmail: string;
}

const initialState: FormState = {
  email: "",
  password: "",
  parentFirstName: "",
  parentLastName: "",
  phone: "",
  address: "",
  childFirstName: "",
  childLastName: "",
  birthDate: "",
  gender: "F",
  school: "",
  grade: "",
  level: "",
  bureauticParticipant: "",
  selectedSubjects: [],
  wantsStudentAccount: false,
  studentEmail: ""
};

export default function ParentRegistrationWizard() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const levelRule = form.level ? getSubjectsForLevel(form.level as EducationLevel) : null;

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function selectLevel(level: EducationLevel) {
    const rule = getSubjectsForLevel(level);
    // Pré-cocher automatiquement pour "all" (Primaire) et "fixed" (3ème Informatique)
    const defaultSelection =
      rule.selectionMode === "all" || rule.selectionMode === "fixed"
        ? rule.subjects.map((s) => s.id)
        : [];
    setForm((f) => ({ ...f, level, selectedSubjects: defaultSelection, bureauticParticipant: "" }));
  }

  function toggleSubject(id: string) {
    setForm((f) => ({
      ...f,
      selectedSubjects: f.selectedSubjects.includes(id)
        ? f.selectedSubjects.filter((s) => s !== id)
        : [...f.selectedSubjects, id]
    }));
  }

  const canContinue = useMemo(() => {
    switch (step) {
      case 0:
        return form.email.length > 3 && form.password.length >= 6;
      case 1:
        return form.parentFirstName && form.parentLastName && form.phone && form.address;
      case 2:
        return (
          !!form.childFirstName &&
          !!form.childLastName &&
          !!form.birthDate &&
          (!form.wantsStudentAccount || form.studentEmail.includes("@"))
        );
      case 3:
        return !!form.level && (form.level !== "FORMATION_BUREAUTIQUE" || !!form.bureauticParticipant);
      case 4:
        return form.selectedSubjects.length > 0;
      default:
        return true;
    }
  }, [step, form]);

  function next() {
    if (step < STEPS.length - 1) setStep(step + 1);
  }
  function back() {
    if (step > 0) setStep(step - 1);
  }

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [studentCredentials, setStudentCredentials] = useState<{ email: string; temporaryPassword: string } | null>(null);

  async function handleFinalSubmit() {
    setSubmitting(true);
    setSubmitError(null);

    const selectedSubjectNames =
      levelRule?.subjects.filter((s) => form.selectedSubjects.includes(s.id)).map((s) => s.name) || [];

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
          parentFirstName: form.parentFirstName,
          parentLastName: form.parentLastName,
          phone: form.phone,
          address: form.address,
          childFirstName: form.childFirstName,
          childLastName: form.childLastName,
          birthDate: form.birthDate,
          gender: form.gender,
          school: form.school,
          grade: form.grade,
          level: form.level,
          bureauticParticipant: form.bureauticParticipant || undefined,
          selectedSubjectNames,
          wantsStudentAccount: form.wantsStudentAccount,
          studentEmail: form.wantsStudentAccount ? form.studentEmail : undefined
        })
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.error || `Erreur serveur (${res.status}). Merci de réessayer.`);
      }

      if (data?.studentAccount) {
        setStudentCredentials(data.studentAccount);
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Une erreur est survenue, merci de réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-leaf-500/10 text-leaf-500">
          <Check size={30} />
        </div>
        <h1 className="mt-6 text-2xl font-bold">Inscription confirmée</h1>
        <p className="mt-3 text-ink/65">
          Le dossier de <span className="font-semibold">{form.childFirstName}</span> a été créé.
          Votre compte est prêt : vous pouvez vous connecter dès maintenant avec{" "}
          <span className="font-semibold">{form.email}</span>. L&apos;emploi du temps sera généré
          selon les matières choisies.
        </p>

        {studentCredentials && (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-left">
            <p className="text-sm font-semibold text-navy-700">Accès de {form.childFirstName}</p>
            <p className="mt-1 text-xs text-ink/60">
              Communiquez ces identifiants à votre enfant — il pourra ensuite changer son mot de passe.
            </p>
            <div className="mt-3 space-y-1 font-mono text-sm">
              <p>Email : {studentCredentials.email}</p>
              <p>Mot de passe temporaire : {studentCredentials.temporaryPassword}</p>
            </div>
          </div>
        )}
        <Link href="/login" className="btn-primary mt-8">
          Aller à la connexion
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-50/40">
      <header className="border-b border-navy-500/10 bg-paper px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link href="/">
            <Logo />
          </Link>
          <Link href="/login" className="text-sm font-medium text-navy-500 hover:underline">
            Déjà inscrit ? Se connecter
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-10">
        {/* Onglets de progression, façon classeur */}
        <div className="flex flex-wrap gap-1.5">
          {STEPS.map((label, i) => (
            <div
              key={label}
              data-active={i === step}
              className="binder-tab flex items-center gap-2 !py-2 text-xs"
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                  i === step ? "bg-white text-navy-500" : i < step ? "bg-leaf-500 text-white" : "bg-navy-500/10 text-navy-500/50"
                }`}
              >
                {i < step ? <Check size={10} /> : i + 1}
              </span>
              {label}
            </div>
          ))}
        </div>

        <div className="card mt-0 rounded-tl-none p-8">
          {step === 0 && (
            <Section title="Créer votre compte" subtitle="Utilisé pour vous connecter à votre espace parent.">
              <Field label="Email">
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="input"
                  placeholder="vous@exemple.com"
                />
              </Field>
              <Field label="Mot de passe">
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  className="input"
                  placeholder="6 caractères minimum"
                />
              </Field>
            </Section>
          )}

          {step === 1 && (
            <Section title="Votre fiche parent" subtitle="Ces informations servent à vous contacter.">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Prénom">
                  <input value={form.parentFirstName} onChange={(e) => update("parentFirstName", e.target.value)} className="input" />
                </Field>
                <Field label="Nom">
                  <input value={form.parentLastName} onChange={(e) => update("parentLastName", e.target.value)} className="input" />
                </Field>
              </div>
              <Field label="Téléphone">
                <input value={form.phone} onChange={(e) => update("phone", e.target.value)} className="input" placeholder="+216 XX XXX XXX" />
              </Field>
              <Field label="Adresse">
                <input value={form.address} onChange={(e) => update("address", e.target.value)} className="input" placeholder="Rue, ville" />
              </Field>
            </Section>
          )}

          {step === 2 && (
            <Section title="Ajouter votre enfant" subtitle="Vous pourrez ajouter d'autres enfants plus tard.">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Prénom">
                  <input value={form.childFirstName} onChange={(e) => update("childFirstName", e.target.value)} className="input" />
                </Field>
                <Field label="Nom">
                  <input value={form.childLastName} onChange={(e) => update("childLastName", e.target.value)} className="input" />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Date de naissance">
                  <input type="date" value={form.birthDate} onChange={(e) => update("birthDate", e.target.value)} className="input" />
                </Field>
                <Field label="Sexe">
                  <div className="flex gap-2">
                    {(["F", "M"] as const).map((g) => (
                      <button
                        type="button"
                        key={g}
                        onClick={() => update("gender", g)}
                        className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium ${
                          form.gender === g ? "border-navy-500 bg-navy-50 text-navy-600" : "border-navy-500/15 text-ink/60"
                        }`}
                      >
                        {g === "F" ? "Fille" : "Garçon"}
                      </button>
                    ))}
                  </div>
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field label="École">
                  <input value={form.school} onChange={(e) => update("school", e.target.value)} className="input" />
                </Field>
                <Field label="Classe">
                  <input value={form.grade} onChange={(e) => update("grade", e.target.value)} className="input" />
                </Field>
              </div>
              <Field label="Photo (optionnel)">
                <div className="flex items-center gap-3 rounded-lg border border-dashed border-navy-500/25 px-4 py-4 text-sm text-ink/50">
                  <UploadCloud size={18} /> Glissez une photo ou cliquez pour parcourir
                </div>
              </Field>

              <div className="rounded-xl border border-navy-500/15 p-4">
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={form.wantsStudentAccount}
                    onChange={(e) => update("wantsStudentAccount", e.target.checked)}
                    className="h-4 w-4 rounded border-navy-500/30 text-navy-500"
                  />
                  <span className="text-sm font-medium">Créer un accès personnel pour que mon enfant se connecte lui-même</span>
                </label>
                {form.wantsStudentAccount && (
                  <div className="mt-3">
                    <Field label="Email de l'élève">
                      <input
                        type="email"
                        value={form.studentEmail}
                        onChange={(e) => update("studentEmail", e.target.value)}
                        className="input"
                        placeholder="email-de-lelève@exemple.com"
                      />
                    </Field>
                    <p className="mt-2 text-xs text-ink/50">
                      Un mot de passe temporaire sera généré et affiché à la fin de l&apos;inscription.
                    </p>
                  </div>
                )}
              </div>
            </Section>
          )}

          {step === 3 && (
            <Section title="Quel est le niveau de votre enfant ?" subtitle="La plateforme adapte automatiquement les matières proposées.">
              <div className="grid gap-3 sm:grid-cols-2">
                {(Object.keys(LEVEL_LABELS) as EducationLevel[]).map((lvl) => (
                  <button
                    type="button"
                    key={lvl}
                    onClick={() => selectLevel(lvl)}
                    className={`rounded-xl border p-4 text-left text-sm font-medium transition ${
                      form.level === lvl ? "border-navy-500 bg-navy-50 text-navy-600" : "border-navy-500/15 hover:border-navy-500/40"
                    }`}
                  >
                    {LEVEL_LABELS[lvl]}
                  </button>
                ))}
              </div>

              {form.level === "FORMATION_BUREAUTIQUE" && (
                <Field label="Le participant est">
                  <div className="flex gap-2">
                    {(["ENFANT", "ADULTE"] as const).map((p) => (
                      <button
                        type="button"
                        key={p}
                        onClick={() => update("bureauticParticipant", p)}
                        className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium ${
                          form.bureauticParticipant === p ? "border-navy-500 bg-navy-50 text-navy-600" : "border-navy-500/15 text-ink/60"
                        }`}
                      >
                        {p === "ENFANT" ? "Enfant" : "Adulte"}
                      </button>
                    ))}
                  </div>
                </Field>
              )}
            </Section>
          )}

          {step === 4 && levelRule && (
            <Section
              title="Choix des matières"
              subtitle={
                levelRule.selectionMode === "all"
                  ? "Toutes les matières sont cochées par défaut : décochez celles que vous ne souhaitez pas."
                  : levelRule.selectionMode === "fixed"
                  ? "Ce niveau inclut automatiquement tous les modules d'informatique."
                  : "Sélectionnez une ou plusieurs matières."
              }
            >
              <div className="grid gap-3 sm:grid-cols-2">
                {levelRule.subjects.map((s) => {
                  const checked = form.selectedSubjects.includes(s.id);
                  const disabled = levelRule.selectionMode === "fixed";
                  return (
                    <button
                      type="button"
                      key={s.id}
                      disabled={disabled}
                      onClick={() => toggleSubject(s.id)}
                      className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-medium transition disabled:cursor-not-allowed ${
                        checked ? "border-navy-500 bg-navy-50 text-navy-600" : "border-navy-500/15 hover:border-navy-500/40"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                          checked ? "border-navy-500 bg-navy-500 text-white" : "border-navy-500/30"
                        }`}
                      >
                        {checked && <Check size={13} />}
                      </span>
                      {s.name}
                    </button>
                  );
                })}
              </div>
            </Section>
          )}

          {step === 5 && (
            <Section title="Récapitulatif" subtitle="Vérifiez les informations avant de valider l'inscription.">
              <RecapRow label="Parent" value={`${form.parentFirstName} ${form.parentLastName} · ${form.phone}`} />
              <RecapRow label="Email" value={form.email} />
              <RecapRow label="Enfant" value={`${form.childFirstName} ${form.childLastName}`} />
              <RecapRow label="Niveau" value={form.level ? LEVEL_LABELS[form.level as EducationLevel] : ""} />
              <RecapRow
                label="Matières"
                value={
                  levelRule?.subjects
                    .filter((s) => form.selectedSubjects.includes(s.id))
                    .map((s) => s.name)
                    .join(", ") || "—"
                }
              />
              {form.bureauticParticipant && <RecapRow label="Participant" value={form.bureauticParticipant === "ENFANT" ? "Enfant" : "Adulte"} />}
              {form.wantsStudentAccount && <RecapRow label="Accès élève" value={form.studentEmail} />}
            </Section>
          )}

          {step === 5 && submitError && (
            <p className="mt-4 rounded-lg bg-coral-500/10 px-4 py-2.5 text-sm text-coral-500">{submitError}</p>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-navy-500/10 pt-6">
            <button
              type="button"
              onClick={back}
              disabled={step === 0}
              className="flex items-center gap-1 text-sm font-medium text-ink/60 disabled:opacity-0"
            >
              <ChevronLeft size={16} /> Retour
            </button>
            {step < STEPS.length - 1 ? (
              <button type="button" onClick={next} disabled={!canContinue} className="btn-primary disabled:cursor-not-allowed disabled:opacity-40">
                Continuer <ChevronRight size={16} />
              </button>
            ) : (
              <button type="button" onClick={handleFinalSubmit} disabled={submitting} className="btn-accent disabled:cursor-not-allowed disabled:opacity-60">
                {submitting ? "Validation en cours..." : "Valider l'inscription"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="animate-fade-up space-y-5">
      <div>
        <h2 className="text-xl font-bold">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-ink/60">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink/70">{label}</span>
      {children}
    </label>
  );
}

function RecapRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-navy-500/10 py-3 text-sm last:border-0">
      <span className="text-ink/50">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
