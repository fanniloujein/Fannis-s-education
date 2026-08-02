"use client";

import { useEffect, useRef, useState } from "react";
import {
  LayoutGrid,
  CalendarDays,
  CreditCard,
  MessageSquare,
  ClipboardList,
  User,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Paperclip
} from "lucide-react";
import DashboardShell, { NavItem } from "@/components/dashboard/DashboardShell";
import StatCard from "@/components/dashboard/StatCard";
import {
  demoParent,
  demoStudents,
  demoSchedule,
  demoReports,
  demoPayments,
  demoConversation,
  demoParentNotifications,
  ChatMessage
} from "@/data/demo";

const navItems: NavItem[] = [
  { key: "overview", label: "Vue d'ensemble", icon: LayoutGrid },
  { key: "schedule", label: "Emploi du temps", icon: CalendarDays },
  { key: "reports", label: "Rapports quotidiens", icon: ClipboardList },
  { key: "payments", label: "Paiements", icon: CreditCard },
  { key: "messages", label: "Messages", icon: MessageSquare },
  { key: "profile", label: "Profil", icon: User }
];

export default function ParentDashboardPage() {
  const [tab, setTab] = useState("overview");

  return (
    <DashboardShell
      roleLabel="Espace parent"
      userName={demoParent.firstName}
      navItems={navItems}
      activeKey={tab}
      onNavigate={setTab}
      notifications={demoParentNotifications}
    >
      {tab === "overview" && <Overview />}
      {tab === "schedule" && <ScheduleTab />}
      {tab === "reports" && <ReportsTab />}
      {tab === "payments" && <PaymentsTab />}
      {tab === "messages" && <MessagesTab />}
      {tab === "profile" && <ProfileTab />}
    </DashboardShell>
  );
}

function Overview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Bonjour, {demoParent.firstName} 👋</h1>
        <p className="mt-1 text-sm text-ink/55">Voici un résumé de la progression de vos enfants.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Enfants inscrits" value={demoStudents.length} icon={User} tone="navy" />
        <StatCard label="Séances cette semaine" value={demoSchedule.length} icon={CalendarDays} tone="amber" />
        <StatCard label="Taux de présence" value="96%" icon={CheckCircle2} tone="leaf" trend="+2%" />
        <StatCard label="Paiement en attente" value="320 TND" icon={AlertCircle} tone="coral" />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {demoStudents.map((s) => (
          <div key={s.id} className="card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display font-semibold">{s.firstName} {s.lastName}</p>
                <p className="text-xs text-ink/50">{s.school} · {s.grade}</p>
              </div>
              <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-medium text-navy-500">{s.subjects.length} matières</span>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-ink/50">
                <span>Progression globale</span>
                <span>{s.progress}%</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-navy-500/10">
                <div className="h-2 rounded-full bg-navy-500" style={{ width: `${s.progress}%` }} />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {s.subjects.map((sub) => (
                <span key={sub} className="rounded-full border border-navy-500/15 px-2.5 py-1 text-xs text-ink/60">
                  {sub}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScheduleTab() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Emploi du temps</h1>
      <div className="card divide-y divide-navy-500/10">
        {demoSchedule.map((s) => (
          <div key={s.id} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">{s.subject} — {s.student}</p>
              <p className="text-sm text-ink/55">{s.teacher}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-ink/60">
              <span className="flex items-center gap-1.5"><CalendarDays size={15} /> {s.day} {s.date}</span>
              <span className="flex items-center gap-1.5"><Clock size={15} /> {s.time}</span>
              <span className="flex items-center gap-1.5"><MapPin size={15} /> {s.location}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportsTab() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Rapports quotidiens</h1>
      {demoReports.map((r) => (
        <div key={r.id} className="card overflow-hidden">
          <div className="flex items-center justify-between bg-navy-50/60 px-6 py-3">
            <p className="font-semibold">{r.student} — {r.subject}</p>
            <span className="font-mono text-xs text-ink/50">{r.date}</span>
          </div>
          <div className="grid gap-4 p-6 sm:grid-cols-2">
            <Info label="Chapitre étudié" value={r.chapter} />
            <Info label="Comportement" value={r.behavior} />
            <Info label="Participation" value={r.participation} />
            <Info label="Exercices réalisés" value={r.exercisesDone} />
            <Info label="Points forts" value={r.strengths} />
            <Info label="Points faibles" value={r.weaknesses} />
            <Info label="Travail à faire" value={r.homework} />
            <Info label="Commentaire" value={r.comment} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium text-ink/45">{label}</p>
      <p className="mt-0.5 text-sm">{value}</p>
    </div>
  );
}

function PaymentsTab() {
  const statusStyle: Record<string, string> = {
    PAYE: "bg-leaf-500/10 text-leaf-500",
    EN_ATTENTE: "bg-amber-100 text-amber-400",
    EN_RETARD: "bg-coral-500/10 text-coral-500"
  };
  const statusLabel: Record<string, string> = { PAYE: "Payé", EN_ATTENTE: "En attente", EN_RETARD: "En retard" };

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Paiements</h1>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-navy-50/60 text-left text-xs uppercase tracking-wide text-ink/50">
            <tr>
              <th className="px-6 py-3">Formule</th>
              <th className="px-6 py-3">Montant</th>
              <th className="px-6 py-3">Échéance</th>
              <th className="px-6 py-3">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-500/10">
            {demoPayments.map((p) => (
              <tr key={p.id}>
                <td className="px-6 py-3.5">{p.formula}</td>
                <td className="px-6 py-3.5 font-mono">{p.amount} TND</td>
                <td className="px-6 py-3.5 text-ink/60">{p.dueDate}</td>
                <td className="px-6 py-3.5">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[p.status]}`}>
                    {statusLabel[p.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MessagesTab() {
  const [messages, setMessages] = useState<ChatMessage[]>(demoConversation);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function send() {
    if (!draft.trim()) return;
    setMessages((m) => [
      ...m,
      {
        id: `local-${Date.now()}`,
        from: "parent",
        authorName: `${demoParent.firstName} ${demoParent.lastName}`,
        text: draft.trim(),
        time: new Date().toISOString()
      }
    ]);
    setDraft("");
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Messages</h1>
        <p className="mt-1 text-sm text-ink/55">Conversation avec Mme Amira Trabelsi (Mathématiques — Yasmine)</p>
      </div>
      <div className="card flex h-[28rem] flex-col overflow-hidden">
        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.from === "parent" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                  m.from === "parent" ? "rounded-br-sm bg-navy-500 text-white" : "rounded-bl-sm bg-navy-50 text-ink"
                }`}
              >
                <p>{m.text}</p>
                <p className={`mt-1 text-[10px] ${m.from === "parent" ? "text-white/60" : "text-ink/40"}`}>
                  {new Date(m.time).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <div className="flex items-center gap-3 border-t border-navy-500/10 p-4">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            className="input !mt-0 flex-1"
            placeholder="Écrire un message au professeur..."
          />
          <button className="rounded-full p-2.5 text-navy-500 hover:bg-navy-50">
            <Paperclip size={18} />
          </button>
          <button onClick={send} className="btn-primary !px-5 !py-2.5">
            Envoyer
          </button>
        </div>
      </div>
    </div>
  );
}

function ProfileTab() {
  return (
    <div className="max-w-xl space-y-5">
      <h1 className="text-2xl font-bold">Profil</h1>
      <div className="card space-y-4 p-6">
        <Info label="Nom complet" value={`${demoParent.firstName} ${demoParent.lastName}`} />
        <Info label="Email" value={demoParent.email} />
        <Info label="Téléphone" value={demoParent.phone} />
        <Info label="Adresse" value={demoParent.address} />
      </div>
    </div>
  );
}
