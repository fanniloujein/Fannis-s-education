"use client";

import { useEffect, useRef, useState } from "react";
import { LayoutGrid, CalendarDays, ClipboardList, MessageSquare, User, Clock, MapPin, Paperclip } from "lucide-react";
import DashboardShell, { NavItem } from "@/components/dashboard/DashboardShell";
import StatCard from "@/components/dashboard/StatCard";
import {
  demoStudents,
  demoSchedule,
  demoReports,
  demoConversation,
  demoStudentNotifications,
  ChatMessage
} from "@/data/demo";

const navItems: NavItem[] = [
  { key: "overview", label: "Vue d'ensemble", icon: LayoutGrid },
  { key: "schedule", label: "Mon emploi du temps", icon: CalendarDays },
  { key: "reports", label: "Mes rapports", icon: ClipboardList },
  { key: "messages", label: "Messages", icon: MessageSquare },
  { key: "profile", label: "Profil", icon: User }
];

// Élève connecté pour cette démo : Yasmine
const me = demoStudents[0];
const mySchedule = demoSchedule.filter((s) => s.student === me.firstName);
const myReports = demoReports.filter((r) => r.student === me.firstName);

export default function StudentDashboardPage() {
  const [tab, setTab] = useState("overview");

  return (
    <DashboardShell
      roleLabel="Espace élève"
      userName={me.firstName}
      navItems={navItems}
      activeKey={tab}
      onNavigate={setTab}
      notifications={demoStudentNotifications}
    >
      {tab === "overview" && <Overview />}
      {tab === "schedule" && <ScheduleTab />}
      {tab === "reports" && <ReportsTab />}
      {tab === "messages" && <MessagesTab />}
      {tab === "profile" && <ProfileTab />}
    </DashboardShell>
  );
}

function Overview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Salut, {me.firstName} 👋</h1>
        <p className="mt-1 text-sm text-ink/55">Voici tes prochaines séances et ta progression.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Matières suivies" value={me.subjects.length} icon={ClipboardList} tone="navy" />
        <StatCard label="Séances cette semaine" value={mySchedule.length} icon={CalendarDays} tone="amber" />
        <StatCard label="Progression" value={`${me.progress}%`} icon={LayoutGrid} tone="leaf" />
      </div>

      <div className="card p-5">
        <h2 className="font-display font-semibold">Prochaines séances</h2>
        <div className="mt-4 divide-y divide-navy-500/10">
          {mySchedule.map((s) => (
            <div key={s.id} className="flex items-center justify-between py-3 text-sm">
              <span className="font-medium">{s.subject} — {s.teacher}</span>
              <span className="flex items-center gap-1.5 text-ink/55">
                <Clock size={14} /> {s.day} · {s.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScheduleTab() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Mon emploi du temps</h1>
      <div className="card divide-y divide-navy-500/10">
        {mySchedule.map((s) => (
          <div key={s.id} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">{s.subject}</p>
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
      <h1 className="text-2xl font-bold">Mes rapports</h1>
      {myReports.map((r) => (
        <div key={r.id} className="card overflow-hidden">
          <div className="flex items-center justify-between bg-navy-50/60 px-6 py-3">
            <p className="font-semibold">{r.subject}</p>
            <span className="font-mono text-xs text-ink/50">{r.date}</span>
          </div>
          <div className="grid gap-4 p-6 sm:grid-cols-2">
            <Info label="Chapitre étudié" value={r.chapter} />
            <Info label="Comportement" value={r.behavior} />
            <Info label="Points forts" value={r.strengths} />
            <Info label="Travail à faire" value={r.homework} />
          </div>
        </div>
      ))}
      {myReports.length === 0 && <p className="card p-8 text-center text-sm text-ink/55">Aucun rapport pour le moment.</p>}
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
      { id: `local-${Date.now()}`, from: "parent", authorName: me.firstName, text: draft.trim(), time: new Date().toISOString() }
    ]);
    setDraft("");
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Messages</h1>
        <p className="mt-1 text-sm text-ink/55">Conversation avec ton professeur de mathématiques</p>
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
            placeholder="Écrire un message..."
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
        <Info label="Nom complet" value={`${me.firstName} ${me.lastName}`} />
        <Info label="École" value={me.school} />
        <Info label="Classe" value={me.grade} />
        <Info label="Matières" value={me.subjects.join(", ")} />
      </div>
    </div>
  );
}
