"use client";

import { useState } from "react";
import {
  LayoutGrid,
  Users,
  GraduationCap,
  UserCog,
  CreditCard,
  BookOpen,
  Bell,
  BarChart3
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid
} from "recharts";
import DashboardShell, { NavItem } from "@/components/dashboard/DashboardShell";
import StatCard from "@/components/dashboard/StatCard";
import {
  demoAdminStats,
  demoRevenueByMonth,
  demoLevelDistribution,
  demoPricingPlans,
  demoStudents,
  demoTeacherStudents,
  demoAdminNotifications
} from "@/data/demo";

const navItems: NavItem[] = [
  { key: "overview", label: "Vue d'ensemble", icon: LayoutGrid },
  { key: "students", label: "Élèves", icon: Users },
  { key: "teachers", label: "Professeurs", icon: GraduationCap },
  { key: "pricing", label: "Tarifs", icon: CreditCard },
  { key: "subjects", label: "Matières", icon: BookOpen },
  { key: "notifications", label: "Notifications", icon: Bell }
];

export default function AdminDashboardPage() {
  const [tab, setTab] = useState("overview");

  return (
    <DashboardShell
      roleLabel="Administration"
      userName="Admin"
      navItems={navItems}
      activeKey={tab}
      onNavigate={setTab}
      notifications={demoAdminNotifications}
    >
      {tab === "overview" && <Overview />}
      {tab === "students" && <StudentsTab />}
      {tab === "teachers" && <TeachersTab />}
      {tab === "pricing" && <PricingTab />}
      {tab === "subjects" && <SubjectsTab />}
      {tab === "notifications" && <NotificationsTab />}
    </DashboardShell>
  );
}

function Overview() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Tableau de bord administrateur</h1>
        <p className="mt-1 text-sm text-ink/55">Vue d&apos;ensemble de la plateforme Fanni&apos;s Education.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Élèves inscrits" value={demoAdminStats.totalStudents} icon={Users} tone="navy" trend={`+${demoAdminStats.newEnrollmentsThisMonth} ce mois`} />
        <StatCard label="Professeurs actifs" value={demoAdminStats.totalTeachers} icon={GraduationCap} tone="amber" />
        <StatCard label="Revenus du mois" value={`${demoAdminStats.monthlyRevenue.toLocaleString("fr-FR")} TND`} icon={BarChart3} tone="leaf" />
        <StatCard label="Paiements en retard" value={demoAdminStats.latePayments} icon={CreditCard} tone="coral" />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="font-display font-semibold">Revenus (6 derniers mois)</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={demoRevenueByMonth}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1E3A8A" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#1E3A8A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E3A8A0F" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#0F1B2D80" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#0F1B2D80" }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#1E3A8A" strokeWidth={2} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-display font-semibold">Répartition par niveau</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demoLevelDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E3A8A0F" vertical={false} />
                <XAxis dataKey="level" tick={{ fontSize: 11, fill: "#0F1B2D80" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#0F1B2D80" }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#F5B93E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function StudentsTab() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Élèves</h1>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-navy-50/60 text-left text-xs uppercase tracking-wide text-ink/50">
            <tr>
              <th className="px-6 py-3">Nom</th>
              <th className="px-6 py-3">Niveau</th>
              <th className="px-6 py-3">École</th>
              <th className="px-6 py-3">Progression</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-500/10">
            {demoStudents.map((s) => (
              <tr key={s.id}>
                <td className="px-6 py-3.5 font-medium">{s.firstName} {s.lastName}</td>
                <td className="px-6 py-3.5 text-ink/60">{s.grade}</td>
                <td className="px-6 py-3.5 text-ink/60">{s.school}</td>
                <td className="px-6 py-3.5">{s.progress}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TeachersTab() {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Professeurs</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {["Amira Trabelsi", "Karim Cherif", "Sonia Gharbi"].map((name) => (
          <div key={name} className="card p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-500 text-sm font-semibold text-white">
              {name.charAt(0)}
            </div>
            <p className="mt-3 font-display font-semibold">{name}</p>
            <p className="text-xs text-ink/50">{demoTeacherStudents.length} élèves suivis</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PricingTab() {
  const [plans, setPlans] = useState(demoPricingPlans);

  function updatePrice(formula: string, price: number) {
    setPlans((p) => p.map((pl) => (pl.formula === formula ? { ...pl, price } : pl)));
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Tarifs</h1>
        <p className="mt-1 text-sm text-ink/55">Seul l&apos;administrateur peut modifier les tarifs de la plateforme.</p>
      </div>
      <div className="card divide-y divide-navy-500/10">
        {plans.map((p) => (
          <div key={p.formula} className="flex items-center justify-between p-5">
            <span className="font-medium">{p.label}</span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={p.price}
                onChange={(e) => updatePrice(p.formula, Number(e.target.value))}
                className="w-28 rounded-lg border border-navy-500/15 px-3 py-2 text-right text-sm outline-none focus:border-navy-500"
              />
              <span className="text-sm text-ink/50">TND</span>
            </div>
          </div>
        ))}
      </div>
      <button className="btn-primary">Enregistrer les tarifs</button>
    </div>
  );
}

function SubjectsTab() {
  const levels = [
    { name: "Primaire", subjects: "Français, Arabe, Mathématiques, Sciences" },
    { name: "Collège", subjects: "Mathématiques, Physique, SVT" },
    { name: "3ème Économie", subjects: "Économie, Informatique" },
    { name: "Bac Économie", subjects: "Économie, Informatique" },
    { name: "3ème Informatique", subjects: "Informatique (tous modules)" },
    { name: "Formation bureautique", subjects: "Word, Excel, PowerPoint" }
  ];
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Matières par niveau</h1>
      <div className="card divide-y divide-navy-500/10">
        {levels.map((l) => (
          <div key={l.name} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-semibold text-navy-600">{l.name}</span>
            <span className="text-sm text-ink/60">{l.subjects}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotificationsTab() {
  const items = [
    { title: "Paiement en retard", detail: "3 familles ont un paiement en retard cette semaine.", tone: "coral" },
    { title: "Nouvelle inscription", detail: "14 nouveaux élèves inscrits ce mois-ci.", tone: "leaf" },
    { title: "Rappels de séance envoyés", detail: "42 rappels envoyés dans les dernières 24h.", tone: "navy" }
  ] as const;

  const toneClasses = { coral: "border-coral-500/30 bg-coral-500/5", leaf: "border-leaf-500/30 bg-leaf-500/5", navy: "border-navy-500/20 bg-navy-50" };

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Notifications système</h1>
      <div className="space-y-3">
        {items.map((n) => (
          <div key={n.title} className={`rounded-xl border p-4 ${toneClasses[n.tone]}`}>
            <p className="font-semibold">{n.title}</p>
            <p className="mt-1 text-sm text-ink/60">{n.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
