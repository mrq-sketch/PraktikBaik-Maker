import Dexie, { type Table } from 'dexie';
import type {
  AppSettings,
  DocumentationSectionRecord,
  EvidenceFileRecord,
  PracticeProject,
  ReflectionRecord,
  TeacherProfile,
} from '../types/praktika';

export class PraktikaDatabase extends Dexie {
  teacherProfile!: Table<TeacherProfile, string>;
  projects!: Table<PracticeProject, string>;
  documentationSections!: Table<DocumentationSectionRecord, string>;
  evidenceFiles!: Table<EvidenceFileRecord, string>;
  reflections!: Table<ReflectionRecord, string>;
  appSettings!: Table<AppSettings, string>;

  constructor() {
    super('PraktikaV1DB');

    this.version(1).stores({
      teacherProfile: 'id',
      projects: 'id, status, isPrimary, updatedAt',
      documentationSections: 'id, projectId, sectionKey, [projectId+sectionKey]',
      evidenceFiles: 'id, projectId, category, relatedComponent, uploadedAt',
      reflections: 'id, projectId, updatedAt',
      appSettings: 'id',
    });
  }
}

export const db = new PraktikaDatabase();
