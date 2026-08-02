// ============================================================================
// Données de démonstration — utilisées pour que chaque page de l'interface
// soit entièrement fonctionnelle dès le premier lancement, sans base de
// données connectée. En production, ces objets sont remplacés par des
// appels Prisma (voir src/app/api/**).
// ============================================================================

export const demoParent = {
  id: "parent_1",
  firstName: "Sami",
  lastName: "Ben Youssef",
  email: "sami.benyoussef@example.com",
  phone: "+216 22 345 678",
  address: "Rue de Carthage, La Marsa, Tunis"
};

export const demoStudents = [
  {
    id: "student_1",
    firstName: "Yasmine",
    lastName: "Ben Youssef",
    birthDate: "2015-03-12",
    gender: "F",
    school: "École Ibn Khaldoun",
    grade: "CM1",
    level: "PRIMAIRE",
    subjects: ["Français", "Mathématiques", "Sciences"],
    photoUrl: null,
    progress: 78
  },
  {
    id: "student_2",
    firstName: "Rayan",
    lastName: "Ben Youssef",
    birthDate: "2011-09-04",
    gender: "M",
    school: "Collège Pilote de Tunis",
    grade: "8ème",
    level: "COLLEGE",
    subjects: ["Mathématiques", "Physique"],
    photoUrl: null,
    progress: 64
  }
];

export const demoSchedule = [
  {
    id: "sch_1",
    student: "Yasmine",
    subject: "Mathématiques",
    teacher: "Mme Amira Trabelsi",
    day: "Lundi",
    date: "2026-08-03",
    time: "17:00 - 18:00",
    location: "À domicile",
    status: "PLANIFIEE"
  },
  {
    id: "sch_2",
    student: "Rayan",
    subject: "Physique",
    teacher: "M. Karim Cherif",
    day: "Mardi",
    date: "2026-08-04",
    time: "18:30 - 19:30",
    location: "En ligne",
    status: "PLANIFIEE"
  },
  {
    id: "sch_3",
    student: "Yasmine",
    subject: "Français",
    teacher: "Mme Sonia Gharbi",
    day: "Jeudi",
    date: "2026-08-06",
    time: "17:00 - 18:00",
    location: "À domicile",
    status: "PLANIFIEE"
  }
];

export const demoReports = [
  {
    id: "rep_1",
    student: "Yasmine",
    subject: "Mathématiques",
    date: "2026-07-28",
    chapter: "Fractions simples",
    behavior: "Excellent",
    participation: "Très active",
    exercisesDone: "8/8 exercices réalisés",
    strengths: "Bonne compréhension des notions de base",
    weaknesses: "Quelques hésitations sur les fractions équivalentes",
    homework: "Exercices 12 à 15 page 34",
    comment: "Séance très positive, Yasmine progresse rapidement."
  },
  {
    id: "rep_2",
    student: "Rayan",
    subject: "Physique",
    date: "2026-07-29",
    chapter: "Les forces et le mouvement",
    behavior: "Bon",
    participation: "Correcte",
    exercisesDone: "5/6 exercices réalisés",
    strengths: "Bonne logique de raisonnement",
    weaknesses: "Doit revoir les unités de mesure",
    homework: "Réviser le chapitre pour le contrôle",
    comment: "Continuer les efforts, encore un peu de travail sur les unités."
  }
];

export const demoPayments = [
  { id: "pay_1", formula: "Mensuel", amount: 320, status: "PAYE", dueDate: "2026-07-01" },
  { id: "pay_2", formula: "Mensuel", amount: 320, status: "EN_ATTENTE", dueDate: "2026-08-01" }
];

export interface ChatMessage {
  id: string;
  from: "parent" | "teacher";
  authorName: string;
  text: string;
  time: string;
}

export const demoConversation: ChatMessage[] = [
  {
    id: "c1",
    from: "teacher",
    authorName: "Mme Amira Trabelsi",
    text: "Bonjour, Yasmine a très bien travaillé aujourd'hui sur les fractions.",
    time: "2026-07-28T18:10:00"
  },
  {
    id: "c2",
    from: "parent",
    authorName: "Sami Ben Youssef",
    text: "Merci beaucoup pour le retour ! Elle a fait ses exercices à la maison ?",
    time: "2026-07-28T19:02:00"
  },
  {
    id: "c3",
    from: "teacher",
    authorName: "Mme Amira Trabelsi",
    text: "Oui, 8 exercices sur 8. On continue sur les fractions équivalentes lundi.",
    time: "2026-07-28T19:15:00"
  }
];

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "RAPPEL_SEANCE" | "PAIEMENT" | "RAPPORT" | "MESSAGE" | "INSCRIPTION";
}

export const demoParentNotifications: AppNotification[] = [
  { id: "n1", type: "RAPPEL_SEANCE", title: "Séance dans 24h", message: "Mathématiques avec Mme Trabelsi demain à 17:00.", time: "2026-08-02T09:00:00", read: false },
  { id: "n2", type: "RAPPORT", title: "Nouveau rapport disponible", message: "Le rapport de Yasmine (Mathématiques) est prêt.", time: "2026-07-28T18:20:00", read: false },
  { id: "n3", type: "PAIEMENT", title: "Paiement à venir", message: "Votre paiement mensuel de 320 TND est dû le 01/08.", time: "2026-07-26T08:00:00", read: true }
];

export const demoTeacherNotifications: AppNotification[] = [
  { id: "tn1", type: "MESSAGE", title: "Nouveau message", message: "Sami Ben Youssef vous a répondu.", time: "2026-07-28T19:02:00", read: false },
  { id: "tn2", type: "RAPPEL_SEANCE", title: "Séance dans 1h", message: "Rayan Ben Youssef — Physique à 18:30.", time: "2026-08-04T17:30:00", read: true }
];

export const demoAdminNotifications: AppNotification[] = [
  { id: "an1", type: "PAIEMENT", title: "Paiements en retard", message: "3 familles ont un paiement en retard cette semaine.", time: "2026-08-01T08:00:00", read: false },
  { id: "an2", type: "INSCRIPTION", title: "Nouvelle inscription", message: "14 nouveaux élèves inscrits ce mois-ci.", time: "2026-07-30T10:00:00", read: false },
  { id: "an3", type: "RAPPEL_SEANCE", title: "Rappels envoyés", message: "42 rappels de séance envoyés dans les dernières 24h.", time: "2026-07-29T07:00:00", read: true }
];

export const demoStudentNotifications: AppNotification[] = [
  { id: "sn1", type: "RAPPORT", title: "Nouveau rapport", message: "Ton professeur a ajouté un rapport après la séance.", time: "2026-07-28T18:20:00", read: false },
  { id: "sn2", type: "RAPPEL_SEANCE", title: "Séance demain", message: "N'oublie pas ta séance de Mathématiques à 17:00.", time: "2026-08-02T09:00:00", read: false }
];

export const demoTeacherStudents = [
  { id: "student_1", name: "Yasmine Ben Youssef", subject: "Mathématiques", level: "Primaire · CM1", nextSession: "Lun 03/08 · 17:00" },
  { id: "student_3", name: "Nour Jendoubi", subject: "Mathématiques", level: "Collège · 8ème", nextSession: "Mer 05/08 · 16:00" },
  { id: "student_4", name: "Aziz Mansour", subject: "Mathématiques", level: "Bac Économie", nextSession: "Ven 07/08 · 19:00" }
];

export const demoAdminStats = {
  totalStudents: 184,
  totalParents: 132,
  totalTeachers: 24,
  monthlyRevenue: 41280,
  attendanceRate: 92,
  latePayments: 7,
  newEnrollmentsThisMonth: 14
};

export const demoRevenueByMonth = [
  { month: "Fév", revenue: 28400 },
  { month: "Mar", revenue: 31200 },
  { month: "Avr", revenue: 33800 },
  { month: "Mai", revenue: 36100 },
  { month: "Jun", revenue: 38650 },
  { month: "Jul", revenue: 41280 }
];

export const demoLevelDistribution = [
  { level: "Primaire", count: 62 },
  { level: "Collège", count: 51 },
  { level: "3ème Éco.", count: 18 },
  { level: "Bac Éco.", count: 21 },
  { level: "3ème Info.", count: 14 },
  { level: "Bureautique", count: 18 }
];

export const demoPricingPlans = [
  { formula: "PAR_SEANCE", label: "Par séance", price: 35 },
  { formula: "HEBDOMADAIRE", label: "Hebdomadaire", price: 130 },
  { formula: "MENSUEL", label: "Mensuel", price: 320 },
  { formula: "TRIMESTRIEL", label: "Trimestriel", price: 900 },
  { formula: "COMPLET", label: "Année complète", price: 2900 }
];
