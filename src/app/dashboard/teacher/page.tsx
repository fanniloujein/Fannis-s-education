"use client";

import { useEffect, useRef, useState } from "react";
import {
  LayoutGrid,
  Users,
  CalendarDays,
  ClipboardEdit,
  MessageSquare,
  FolderUp,
  CheckCircle2,
  XCircle,
  Clock,
  Paperclip
} from "lucide-react";
import DashboardShell, { NavItem } from "@/components/dashboard/DashboardShell";
import StatCard from "@/components/dashboard/StatCard";
import { demoTeacherStudents, demoSchedule, demoConversation, demoTeacherNotifications, ChatMessage } from "@/data/demo";

const navItems: NavItem[] = [
  { key: "overview", label: "Vue d'ensemble", icon: LayoutGrid },
  { key: "students", label: "Mes élèves", icon: Users },
  { key: "sessions", label: "Séances", icon: CalendarDays },
  { key: "report", label: "Rapport quotidien", icon: ClipboardEdit },
  { key: "documents", label: "Documents", icon: FolderUp },
  { key: "messages", label: "Messages", icon: MessageSquare }
];

export default function TeacherDashboardPage() {
  const [tab, setTab] = useState("overview");

  return (
    <DashboardShell
      roleLabel="Espace professeur"
      userName="Amira"
      navItems={navItems}
      activeKey={tab}
      onNavigate={setTab}
      notifications={demoTeacherNotifications}
    >
      {tab === "overview" && <Overview />}
      {tab === "students" && <StudentsTab />}
      {tab === "sessions" && <SessionsTab />}
      {tab === "report" && <ReportForm />}
      {tab === "documents" && <DocumentsTab />}
      {tab === "messages" && <MessagesTab />}
    </DashboardShell>
  );
}

function Overview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Bonjour, Mme Trabelsi 👋</h1>
        <p className="mt-1 text-sm text-ink/55">Voici votre activité de la semaine.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Élèves actifs" value={demoTeacherStudents.length} icon={Users} tone="navy" />
        <StatCard label="Séances cette semaine" value={5} icon={CalendarDays} tone="amber" />
        <StatCard label="Rapports à remplir" value={2} icon={ClipboardEdit} tone="coral" />
        <StatCard label="Taux de présence" value="94%" icon={CheckCircle2} tone="leaf" trend="+1%" />
      </div>
      <div className="card p-5">
        <h2 className="font-display font-semibold">Prochaines séances</h2>
        <div className="mt-4 divide-y divide-navy-500/10">
          {demoSchedule.map((s) => (
            <div key={s.id} className="flex items-center justify-between py-3 text-sm">
              <span className="font-medium">{s.student} — {s.subject}</span>
              <span className="flex items-center gap-1.5 text-ink/55"><Clock size={14} /> {s.day} · {s.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StudentsTab() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Mes élèves</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demoTeacherStudents.map((s) => (
          <div key={s.id} className="card p-5">
            <p className="font-display font-semibold">{s.name}</p>
            <p className="mt-1 text-sm text-ink/55">{s.level}</p>
            <p className="mt-3 text-xs font-medium uppercase tracking-wide text-navy-500/60">{s.subject}</p>
            <p className="mt-3 text-sm text-ink/70">Prochaine séance : {s.nextSession}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SessionsTab() {
  const [statuses, setStatuses] = useState<Record<string, "PRESENT" | "ABSENT" | null>>({});

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Séances</h1>
      <div className="card divide-y divide-navy-500/10">
        {demoSchedule.map((s) => (
          <div key={s.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">{s.student} — {s.subject}</p>
              <p className="text-sm text-ink/55">{s.day} {s.date} · {s.time} · {s.location}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setStatuses((st) => ({ ...st, [s.id]: "PRESENT" }))}
                className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  statuses[s.id] === "PRESENT" ? "border-leaf-500 bg-leaf-500/10 text-leaf-500" : "border-navy-500/15 text-ink/50"
                }`}
              >
                <CheckCircle2 size={14} /> Présent
              </button>
              <button
                onClick={() => setStatuses((st) => ({ ...st, [s.id]: "ABSENT" }))}
                className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  statuses[s.id] === "ABSENT" ? "border-coral-500 bg-coral-500/10 text-coral-500" : "border-navy-500/15 text-ink/50"
                }`}
              >
                <XCircle size={14} /> Absent
              </button>
              <button className="rounded-full border border-navy-500/15 px-3.5 py-1.5 text-xs font-semibold text-ink/50 hover:border-navy-500/40">
                Reporter
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportForm() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="max-w-2xl space-y-5">
      <h1 className="text-2xl font-bold">Rapport quotidien</h1>
      <p className="text-sm text-ink/55">
        À remplir après chaque séance. Le parent est notifié automatiquement dès l&apos;enregistrement.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}
        className="card space-y-4 p-6"
      >
        <div className="grid grid-cols-2 gap-4">
          <label className="block text-sm">
            <span className="font-medium text-ink/70">Élève</span>
            <select className="input">
              {demoTeacherStudents.map((s) => (
                <option key={s.id}>{s.name}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="font-medium text-ink/70">Présence</span>
            <select className="input">
              <option>Présent</option>
              <option>Absent</option>
              <option>Retard</option>
            </select>
          </label>
        </div>
        <label className="block text-sm">
          <span className="font-medium text-ink/70">Chapitre étudié</span>
          <input className="input" placeholder="Ex : Fractions simples" />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="block text-sm">
            <span className="font-medium text-ink/70">Comportement</span>
            <input className="input" placeholder="Ex : Excellent" />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-ink/70">Participation</span>
            <input className="input" placeholder="Ex : Très active" />
          </label>
        </div>
        <label className="block text-sm">
          <span className="font-medium text-ink/70">Points forts</span>
          <textarea className="input" rows={2} />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-ink/70">Points faibles</span>
          <textarea className="input" rows={2} />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-ink/70">Travail à faire</span>
          <textarea className="input" rows={2} />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-ink/70">Commentaire</span>
          <textarea className="input" rows={2} />
        </label>
        <button type="submit" className="btn-primary w-full">Enregistrer et notifier le parent</button>
        {saved && <p className="text-center text-sm font-medium text-leaf-500">Rapport enregistré — le parent a été notifié.</p>}
      </form>
    </div>
  );
}

function DocumentsTab() {
  return (
    <div className="max-w-xl space-y-5">
      <h1 className="text-2xl font-bold">Documents</h1>
      <div className="card flex flex-col items-center gap-3 border-dashed p-10 text-center">
        <FolderUp className="text-navy-500" size={28} />
        <p className="text-sm text-ink/60">Glissez un fichier ou cliquez pour l&apos;envoyer à un élève</p>
        <button className="btn-secondary !py-2 text-sm">Choisir un fichier</button>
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
      { id: `local-${Date.now()}`, from: "teacher", authorName: "Mme Amira Trabelsi", text: draft.trim(), time: new Date().toISOString() }
    ]);
    setDraft("");
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Messages</h1>
        <p className="mt-1 text-sm text-ink/55">Conversation avec Sami Ben Youssef (parent de Yasmine)</p>
      </div>
      <div className="card flex h-[28rem] flex-col overflow-hidden">
        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.from === "teacher" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                  m.from === "teacher" ? "rounded-br-sm bg-navy-500 text-white" : "rounded-bl-sm bg-navy-50 text-ink"
                }`}
              >
                <p>{m.text}</p>
                <p className={`mt-1 text-[10px] ${m.from === "teacher" ? "text-white/60" : "text-ink/40"}`}>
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
            placeholder="Répondre au parent..."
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
