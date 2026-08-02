import { config } from "dotenv";
config();

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Nettoyage de la base...");
  await prisma.$transaction([
    prisma.document.deleteMany(),
    prisma.invoice.deleteMany(),
    prisma.payment.deleteMany(),
    prisma.notification.deleteMany(),
    prisma.comment.deleteMany(),
    prisma.message.deleteMany(),
    prisma.report.deleteMany(),
    prisma.attendance.deleteMany(),
    prisma.schedule.deleteMany(),
    prisma.enrollment.deleteMany(),
    prisma.course.deleteMany(),
    prisma.subject.deleteMany(),
    prisma.student.deleteMany(),
    prisma.parent.deleteMany(),
    prisma.teacher.deleteMany(),
    prisma.admin.deleteMany(),
    prisma.pricingPlan.deleteMany(),
    prisma.user.deleteMany()
  ]);

  const password = await bcrypt.hash("password123", 10);

  console.log("Création des tarifs...");
  await prisma.pricingPlan.createMany({
    data: [
      { formula: "PAR_SEANCE", label: "Par séance", price: 35 },
      { formula: "HEBDOMADAIRE", label: "Hebdomadaire", price: 130 },
      { formula: "MENSUEL", label: "Mensuel", price: 320 },
      { formula: "TRIMESTRIEL", label: "Trimestriel", price: 900 },
      { formula: "COMPLET", label: "Année complète", price: 2900 }
    ]
  });

  console.log("Création des matières...");
  const subjectNames = [
    "Français", "Arabe", "Mathématiques", "Sciences", "Physique", "SVT",
    "Économie", "Informatique", "Word", "Excel", "PowerPoint"
  ];
  const subjects = await Promise.all(
    subjectNames.map((name) => prisma.subject.create({ data: { name, level: [] } }))
  );
  const subjectByName = Object.fromEntries(subjects.map((s) => [s.name, s]));

  console.log("Création de l'administrateur...");
  const adminUser = await prisma.user.create({
    data: {
      email: "admin@fannis-education.com",
      password,
      role: "ADMIN",
      emailVerified: new Date(),
      admin: { create: { firstName: "Fanni", lastName: "Admin" } }
    }
  });

  console.log("Création des professeurs...");
  const teacherSeed = [
    { firstName: "Amira", lastName: "Trabelsi", email: "amira.trabelsi@fannis-education.com", subjects: ["Mathématiques"] },
    { firstName: "Karim", lastName: "Cherif", email: "karim.cherif@fannis-education.com", subjects: ["Physique"] },
    { firstName: "Sonia", lastName: "Gharbi", email: "sonia.gharbi@fannis-education.com", subjects: ["Français"] }
  ];
  const teachers = [];
  for (const t of teacherSeed) {
    const user = await prisma.user.create({
      data: {
        email: t.email,
        password,
        role: "TEACHER",
        emailVerified: new Date(),
        teacher: {
          create: { firstName: t.firstName, lastName: t.lastName, subjectsTaught: t.subjects }
        }
      },
      include: { teacher: true }
    });
    teachers.push(user.teacher!);
  }

  console.log("Création du parent de démonstration...");
  const parentUser = await prisma.user.create({
    data: {
      email: "sami.benyoussef@example.com",
      password,
      role: "PARENT",
      emailVerified: new Date(),
      parent: {
        create: {
          firstName: "Sami",
          lastName: "Ben Youssef",
          phone: "+216 22 345 678",
          address: "Rue de Carthage, La Marsa, Tunis"
        }
      }
    },
    include: { parent: true }
  });
  const parent = parentUser.parent!;

  console.log("Création des élèves et inscriptions...");
  const yasmineUser = await prisma.user.create({
    data: {
      email: "yasmine.benyoussef@example.com",
      password,
      role: "STUDENT",
      emailVerified: new Date()
    }
  });
  const yasmine = await prisma.student.create({
    data: {
      parentId: parent.id,
      userId: yasmineUser.id,
      firstName: "Yasmine",
      lastName: "Ben Youssef",
      birthDate: new Date("2015-03-12"),
      gender: "F",
      school: "École Ibn Khaldoun",
      grade: "CM1",
      level: "PRIMAIRE"
    }
  });
  await prisma.enrollment.createMany({
    data: ["Français", "Mathématiques", "Sciences"].map((n) => ({ studentId: yasmine.id, subjectId: subjectByName[n].id }))
  });

  const rayan = await prisma.student.create({
    data: {
      parentId: parent.id,
      firstName: "Rayan",
      lastName: "Ben Youssef",
      birthDate: new Date("2011-09-04"),
      gender: "M",
      school: "Collège Pilote de Tunis",
      grade: "8ème",
      level: "COLLEGE"
    }
  });
  await prisma.enrollment.createMany({
    data: ["Mathématiques", "Physique"].map((n) => ({ studentId: rayan.id, subjectId: subjectByName[n].id }))
  });

  console.log("Création de l'emploi du temps...");
  const schedule1 = await prisma.schedule.create({
    data: {
      studentId: yasmine.id,
      teacherId: teachers[0].id,
      startsAt: new Date("2026-08-03T17:00:00"),
      endsAt: new Date("2026-08-03T18:00:00"),
      location: "À domicile",
      status: "PLANIFIEE"
    }
  });
  const schedule2 = await prisma.schedule.create({
    data: {
      studentId: rayan.id,
      teacherId: teachers[1].id,
      startsAt: new Date("2026-08-04T18:30:00"),
      endsAt: new Date("2026-08-04T19:30:00"),
      location: "En ligne",
      status: "PLANIFIEE"
    }
  });

  console.log("Création d'un rapport quotidien...");
  await prisma.report.create({
    data: {
      scheduleId: schedule1.id,
      studentId: yasmine.id,
      teacherId: teachers[0].id,
      date: new Date("2026-07-28"),
      chapterCovered: "Fractions simples",
      behavior: "Excellent",
      participation: "Très active",
      exercisesDone: "8/8 exercices réalisés",
      strengths: "Bonne compréhension des notions de base",
      weaknesses: "Quelques hésitations sur les fractions équivalentes",
      homework: "Exercices 12 à 15 page 34",
      comment: "Séance très positive, Yasmine progresse rapidement."
    }
  });

  console.log("Création d'un paiement...");
  await prisma.payment.create({
    data: {
      parentId: parent.id,
      formula: "MENSUEL",
      amount: 320,
      status: "EN_ATTENTE",
      dueDate: new Date("2026-08-01")
    }
  });

  console.log("Seed terminé ✅");
  console.log("Comptes de démonstration (mot de passe : password123) :");
  console.log("  Admin   -> admin@fannis-education.com");
  console.log("  Prof    -> amira.trabelsi@fannis-education.com");
  console.log("  Parent  -> sami.benyoussef@example.com");
  console.log("  Élève   -> yasmine.benyoussef@example.com");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
