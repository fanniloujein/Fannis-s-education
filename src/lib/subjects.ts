// ============================================================================
// Règles métier : niveau scolaire -> matières proposées
// Reprend exactement la logique définie dans le cahier des charges.
// ============================================================================

export type EducationLevel =
  | "PRIMAIRE"
  | "COLLEGE"
  | "TROISIEME_ECONOMIE"
  | "BAC_ECONOMIE"
  | "TROISIEME_INFORMATIQUE"
  | "FORMATION_BUREAUTIQUE";

export const LEVEL_LABELS: Record<EducationLevel, string> = {
  PRIMAIRE: "Primaire",
  COLLEGE: "Collège",
  TROISIEME_ECONOMIE: "3ème Économie",
  BAC_ECONOMIE: "Bac Économie",
  TROISIEME_INFORMATIQUE: "3ème Informatique",
  FORMATION_BUREAUTIQUE: "Formation bureautique"
};

export interface SubjectOption {
  id: string;
  name: string;
}

export interface LevelRule {
  level: EducationLevel;
  subjects: SubjectOption[];
  // "all" : toutes les matières cochées par défaut, décochables librement
  // "multi" : le parent choisit librement 1..n matières, rien coché par défaut
  // "fixed" : une seule matière, incluse automatiquement avec tous ses modules
  selectionMode: "all" | "multi" | "fixed";
}

export const LEVEL_RULES: Record<EducationLevel, LevelRule> = {
  PRIMAIRE: {
    level: "PRIMAIRE",
    selectionMode: "all",
    subjects: [
      { id: "francais", name: "Français" },
      { id: "arabe", name: "Arabe" },
      { id: "mathematiques", name: "Mathématiques" },
      { id: "sciences", name: "Sciences" }
    ]
  },
  COLLEGE: {
    level: "COLLEGE",
    selectionMode: "multi",
    subjects: [
      { id: "mathematiques", name: "Mathématiques" },
      { id: "physique", name: "Physique" },
      { id: "svt", name: "SVT" }
    ]
  },
  TROISIEME_ECONOMIE: {
    level: "TROISIEME_ECONOMIE",
    selectionMode: "multi",
    subjects: [
      { id: "economie", name: "Économie" },
      { id: "informatique", name: "Informatique" }
    ]
  },
  BAC_ECONOMIE: {
    level: "BAC_ECONOMIE",
    selectionMode: "multi",
    subjects: [
      { id: "economie", name: "Économie" },
      { id: "informatique", name: "Informatique" }
    ]
  },
  TROISIEME_INFORMATIQUE: {
    level: "TROISIEME_INFORMATIQUE",
    selectionMode: "fixed",
    subjects: [{ id: "informatique-tous-modules", name: "Informatique (tous modules inclus)" }]
  },
  FORMATION_BUREAUTIQUE: {
    level: "FORMATION_BUREAUTIQUE",
    selectionMode: "multi",
    subjects: [
      { id: "word", name: "Word" },
      { id: "excel", name: "Excel" },
      { id: "powerpoint", name: "PowerPoint" }
    ]
  }
};

export function getSubjectsForLevel(level: EducationLevel): LevelRule {
  return LEVEL_RULES[level];
}
