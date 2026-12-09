export type NavSection =
  | 'dashboard'
  | 'discover'
  | 'document'
  | 'evidence'
  | 'reflect'
  | 'share'
  | 'portfolio';

export type EducationalLevel =
  | 'PAUD / TK'
  | 'SD / MI'
  | 'SMP / MTs'
  | 'SMA / MA'
  | 'SMK / MAK'
  | 'SLB'
  | 'Lainnya';

export type UserRole = 'guru' | 'kepala_sekolah' | 'mahasiswa';

export type ProjectStatus = 'draft' | 'in_progress' | 'completed' | 'archived';

export type SaveState = 'idle' | 'saving' | 'saved' | 'error';

export type DocumentationSectionKey =
  | 'latarBelakang'
  | 'tujuan'
  | 'prosesPelaksanaan'
  | 'hasilDampak'
  | 'buktiPendukung';

export type EvidenceCategory =
  | 'initial_conditions'
  | 'implementation'
  | 'student_work'
  | 'learning_outcomes'
  | 'reflection';

export type RelatedComponent =
  | 'latarBelakang'
  | 'tujuan'
  | 'prosesPelaksanaan'
  | 'hasilDampak'
  | 'umum';

export interface TeacherProfile {
  id: 'primary';
  role?: UserRole;
  fullName: string;
  school: string;
  educationalLevel: EducationalLevel;
  subject: string;
  city: string;
  province: string;
  email?: string;
  cohort?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PracticeCandidate {
  id: string;
  title: string;
  problemSummary: string;
  strategySummary: string;
  targetStudents: string;
  initialImpact: string;
  focusStatement: string;
  createdAt: string;
}

export interface DiscoverData {
  // Section A — Pengalaman Mengajar
  proudExperience: string;
  triggerSituation: string;
  implementedStrategy: string;
  observedStudentChanges: string;
  // Section B — Identifikasi Masalah
  initialCondition: string;
  specificProblem: string;
  studentNeeds: string;
  problemSignificance: string;
  // Section C — Strategi Pembelajaran
  strategyAction: string;
  strategyRationale: string;
  strategySteps: string;
  experienceMeaning: string;
  // Section D — Dampak Awal
  whatChanged: string;
  benefitedStudents: string;
  existingEvidence: string;
  // Section E — Pilih Fokus
  targetStudents: string;
  focusStatement: string;
  candidates: PracticeCandidate[];
  selectedCandidateId?: string;
}

export interface PracticeProject {
  id: string;
  role?: UserRole;
  title: string;
  subject: string;
  educationalLevel: EducationalLevel;
  status: ProjectStatus;
  isPrimary: boolean;
  discoverData: DiscoverData;
  createdAt: string;
  updatedAt: string;
}

export interface LatarBelakangContent {
  situasiAwal: string;
  masalahSiswa: string;
  alasanPerubahan: string;
  buktiMasalah: string;
  narasiUtuh: string;
}

export interface TujuanContent {
  tujuanUtama: string;
  perilakuAtauHasil: string;
  indikatorKetercapaian: string;
  narasiUtuh: string;
}

export interface ProsesPelaksanaanContent {
  persiapanPerencanaan: string;
  persiapanSumberBelajar: string;
  persiapanMateri: string;
  persiapanPengelompokan: string;
  pelaksanaanAwal: string;
  pelaksanaanInti: string;
  peranGuruDanSiswa: string;
  evaluasiTerjadi: string;
  penyesuaianDilakukan: string;
}

export interface HasilDampakContent {
  hasilLangsung: string;
  perubahanPartisipasi: string;
  perubahanPemahaman: string;
  karyaAtauCapaianSiswa: string;
  observasiGuru: string;
  dampakTakTerduga: string;
}

export interface BuktiPendukungContent {
  ringkasanKeterkaitan: string;
  catatanPrivasiSiswa: string;
  evidenceLinks: Record<string, string[]>; // sectionKey -> evidenceIds[]
}

export type DocumentationContentMap = {
  latarBelakang: LatarBelakangContent;
  tujuan: TujuanContent;
  prosesPelaksanaan: ProsesPelaksanaanContent;
  hasilDampak: HasilDampakContent;
  buktiPendukung: BuktiPendukungContent;
};

export interface DocumentationSectionRecord<
  K extends DocumentationSectionKey = DocumentationSectionKey,
> {
  id: string; // `${projectId}_${sectionKey}`
  projectId: string;
  sectionKey: K;
  content: DocumentationContentMap[K];
  updatedAt: string;
}

export interface EvidenceFileRecord {
  id: string;
  projectId: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  blob: Blob;
  category: EvidenceCategory;
  description: string;
  relatedComponent: RelatedComponent;
  consentConfirmed: boolean;
  privacyChecked: boolean;
  uploadedAt: string;
}

export interface ReflectionRecord {
  id: string; // same as projectId
  projectId: string;
  // Section A — Keberhasilan (What worked)
  whatWorkedWell: string;
  effectiveActivities: string;
  positiveChanges: string;
  // Section B — Kendala (Challenges)
  challengesEncountered: string;
  partsNotAsExpected: string;
  contributingFactors: string;
  // Section C — Dampak (So What?)
  studentImpact: string;
  supportingEvidenceNote: string;
  unexpectedOutcomes: string;
  // Section D — Pembelajaran (So What?)
  keyLessons: string;
  wouldDoDifferently: string;
  // Section E — Rencana Perbaikan (Now What?)
  willImprove: string;
  willMaintain: string;
  willDevelopFurther: string;
  insertedToDocAt?: string;
  updatedAt: string;
}

export interface AppSettings {
  id: 'settings';
  activeProjectId?: string;
  facilitatorName: string;
  facilitatorEmail: string;
  facilitatorWhatsapp: string;
  submissionInstructions: string;
  lastBackupAt?: string;
}

export interface ProjectBundle {
  schemaVersion: 1;
  exportedAt: string;
  appName: 'PRAKTIKA V1';
  teacherProfile?: TeacherProfile;
  projects: Array<{
    project: PracticeProject;
    sections: DocumentationSectionRecord[];
    reflection?: ReflectionRecord;
    evidence: Array<{
      id: string;
      projectId: string;
      fileName: string;
      mimeType: string;
      fileSize: number;
      base64Data: string;
      category: EvidenceCategory;
      description: string;
      relatedComponent: RelatedComponent;
      consentConfirmed: boolean;
      privacyChecked: boolean;
      uploadedAt: string;
    }>;
  }>;
  settings?: Partial<AppSettings>;
}

export interface ProgressSummary {
  discoverPercent: number;
  documentPercent: number;
  reflectPercent: number;
  sharePercent: number;
  overallPercent: number;
  sectionCompletion: Record<DocumentationSectionKey, number>;
  evidenceCount: number;
}
