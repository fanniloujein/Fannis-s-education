import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { getSubjectsForLevel, EducationLevel } from "@/lib/subjects";

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  parentFirstName: z.string().min(1),
  parentLastName: z.string().min(1),
  phone: z.string().min(6),
  address: z.string().min(3),
  childFirstName: z.string().min(1),
  childLastName: z.string().min(1),
  birthDate: z.string().min(1),
  gender: z.enum(["M", "F"]),
  school: z.string().optional(),
  grade: z.string().optional(),
  level: z.string().min(1),
  bureauticParticipant: z.enum(["ENFANT", "ADULTE"]).optional(),
  selectedSubjectNames: z.array(z.string()).min(1),
  // Accès personnel optionnel pour l'élève
  wantsStudentAccount: z.boolean().optional(),
  studentEmail: z.string().email().optional().or(z.literal(""))
});

export async function POST(req: Request) {
  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Requête invalide : JSON illisible." }, { status: 400 });
    }

    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue ? `Champ invalide : ${firstIssue.path.join(".")} — ${firstIssue.message}` : "Données invalides.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Le niveau doit correspondre à une valeur connue (protège contre une valeur
    // corrompue côté client avant de toucher à la base ou au cast Prisma).
    const rule = getSubjectsForLevel(data.level as EducationLevel);
    if (!rule) {
      return NextResponse.json({ error: "Niveau scolaire invalide." }, { status: 400 });
    }

    const validNames = new Set(rule.subjects.map((s) => s.name));
    const invalid = data.selectedSubjectNames.filter((n) => !validNames.has(n));
    if (invalid.length > 0) {
      return NextResponse.json({ error: `Matières invalides pour ce niveau : ${invalid.join(", ")}` }, { status: 400 });
    }

    if (data.level === "FORMATION_BUREAUTIQUE" && !data.bureauticParticipant) {
      return NextResponse.json({ error: "Merci de préciser si le participant est un enfant ou un adulte." }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email: data.email } });
    if (existing) {
      return NextResponse.json({ error: "Un compte existe déjà avec cet email." }, { status: 409 });
    }

    const wantsStudentAccount = !!data.wantsStudentAccount && !!data.studentEmail;

    if (wantsStudentAccount) {
      if (data.studentEmail === data.email) {
        return NextResponse.json({ error: "L'email de l'élève doit être différent de celui du parent." }, { status: 400 });
      }
      const existingStudent = await prisma.user.findUnique({ where: { email: data.studentEmail! } });
      if (existingStudent) {
        return NextResponse.json({ error: "Un compte existe déjà avec l'email indiqué pour l'élève." }, { status: 409 });
      }
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const studentTempPassword = wantsStudentAccount ? crypto.randomBytes(6).toString("hex") : null;
    const hashedStudentPassword = studentTempPassword ? await bcrypt.hash(studentTempPassword, 10) : null;

    const result = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email: data.email,
          password: hashedPassword,
          role: "PARENT",
          // NOTE: en production, ne pas vérifier automatiquement l'email ici.
          // Générer un token, l'envoyer via Resend (voir README section 4) et ne
          // définir emailVerified qu'une fois le lien cliqué. Auto-vérifié ici
          // pour que le parcours inscription -> connexion fonctionne sans
          // service d'email connecté.
          emailVerified: new Date()
        }
      });

      const parent = await tx.parent.create({
        data: {
          userId: user.id,
          firstName: data.parentFirstName,
          lastName: data.parentLastName,
          phone: data.phone,
          address: data.address
        }
      });

      let studentUserId: string | undefined;
      if (wantsStudentAccount && hashedStudentPassword) {
        const studentUser = await tx.user.create({
          data: {
            email: data.studentEmail!,
            password: hashedStudentPassword,
            role: "STUDENT",
            emailVerified: new Date()
          }
        });
        studentUserId = studentUser.id;
      }

      const student = await tx.student.create({
        data: {
          parentId: parent.id,
          userId: studentUserId,
          firstName: data.childFirstName,
          lastName: data.childLastName,
          birthDate: new Date(data.birthDate),
          gender: data.gender,
          school: data.school,
          grade: data.grade,
          level: data.level as any,
          bureauticParticipant: data.bureauticParticipant
        }
      });

      // Crée/relie les matières puis les inscriptions (Enrollment)
      for (const name of data.selectedSubjectNames) {
        const subject = await tx.subject.upsert({
          where: { name },
          update: {},
          create: { name, level: [data.level as any] }
        });
        await tx.enrollment.create({ data: { studentId: student.id, subjectId: subject.id } });
      }

      return { user, parent, student };
    });

    // TODO production : envoyer l'email de vérification via Resend
    // TODO production : déclencher le service de génération automatique de l'emploi du temps

    return NextResponse.json(
      {
        success: true,
        userId: result.user.id,
        studentId: result.student.id,
        studentAccount: wantsStudentAccount ? { email: data.studentEmail, temporaryPassword: studentTempPassword } : null
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Erreur /api/register :", err);
    const message = err instanceof Error ? err.message : "Erreur serveur inconnue.";
    return NextResponse.json({ error: `Une erreur est survenue côté serveur : ${message}` }, { status: 500 });
  }
}
