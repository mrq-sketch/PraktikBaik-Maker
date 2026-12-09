import { db } from '../db/praktikaDb';
import type {
  AppSettings,
  DocumentationSectionKey,
  DocumentationSectionRecord,
  EvidenceFileRecord,
  PracticeProject,
  ProjectBundle,
  ReflectionRecord,
  TeacherProfile,
  UserRole,
} from '../types/praktika';
import {
  createDefaultSections,
  createDefaultSettings,
  createEmptyReflection,
  createProjectRecord,
  generateId,
} from './defaults';

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Gagal membaca data berkas lokal.'));
    reader.readAsDataURL(blob);
  });
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType || 'application/octet-stream' });
}

export const storageService = {
  async getTeacherProfile(): Promise<TeacherProfile | undefined> {
    return db.teacherProfile.get('primary');
  },

  async saveTeacherProfile(
    profileInput: Omit<TeacherProfile, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<TeacherProfile> {
    const existing = await db.teacherProfile.get('primary');
    const now = new Date().toISOString();
    const record: TeacherProfile = {
      id: 'primary',
      ...profileInput,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    await db.teacherProfile.put(record);
    return record;
  },

  async getSettings(): Promise<AppSettings> {
    const existing = await db.appSettings.get('settings');
    if (existing) return existing;
    const defaults = createDefaultSettings();
    await db.appSettings.put(defaults);
    return defaults;
  },

  async saveSettings(partial: Partial<AppSettings>): Promise<AppSettings> {
    const current = await this.getSettings();
    const updated: AppSettings = { ...current, ...partial, id: 'settings' };
    await db.appSettings.put(updated);
    return updated;
  },

  async listProjects(): Promise<PracticeProject[]> {
    const all = await db.projects.toArray();
    return all.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  },

  async createProject(params: {
    role?: UserRole;
    title: string;
    subject: string;
    educationalLevel: PracticeProject['educationalLevel'];
    isPrimary?: boolean;
  }): Promise<PracticeProject> {
    const project = createProjectRecord(params);
    const sections = createDefaultSections(project.id);
    const reflection = createEmptyReflection(project.id);

    await db.transaction(
      'rw',
      db.projects,
      db.documentationSections,
      db.reflections,
      db.appSettings,
      async () => {
        if (project.isPrimary) {
          const all = await db.projects.toArray();
          for (const p of all) {
            if (p.isPrimary) {
              await db.projects.update(p.id, { isPrimary: false });
            }
          }
        }
        await db.projects.add(project);
        await db.documentationSections.bulkAdd(sections);
        await db.reflections.add(reflection);
        const settings = (await db.appSettings.get('settings')) ?? createDefaultSettings();
        await db.appSettings.put({ ...settings, activeProjectId: project.id });
      }
    );

    return project;
  },

  async updateProject(project: PracticeProject): Promise<PracticeProject> {
    const updated: PracticeProject = {
      ...project,
      updatedAt: new Date().toISOString(),
    };
    await db.projects.put(updated);
    return updated;
  },

  async duplicateProject(sourceProjectId: string): Promise<PracticeProject | null> {
    const source = await db.projects.get(sourceProjectId);
    if (!source) return null;

    const now = new Date().toISOString();
    const newId = generateId();
    const clonedProject: PracticeProject = {
      ...source,
      id: newId,
      title: `${source.title} (Salinan)`,
      isPrimary: false,
      status: 'in_progress',
      createdAt: now,
      updatedAt: now,
    };

    const sourceSections = await db.documentationSections
      .where('projectId')
      .equals(sourceProjectId)
      .toArray();
    const clonedSections: DocumentationSectionRecord[] = sourceSections.map((s) => ({
      ...s,
      id: `${newId}_${s.sectionKey}`,
      projectId: newId,
      updatedAt: now,
    }));

    const sourceReflection = await db.reflections.get(sourceProjectId);
    const clonedReflection: ReflectionRecord = sourceReflection
      ? { ...sourceReflection, id: newId, projectId: newId, updatedAt: now }
      : createEmptyReflection(newId);

    const sourceEvidence = await db.evidenceFiles
      .where('projectId')
      .equals(sourceProjectId)
      .toArray();
    const clonedEvidence: EvidenceFileRecord[] = sourceEvidence.map((ev) => ({
      ...ev,
      id: generateId(),
      projectId: newId,
      uploadedAt: now,
    }));

    await db.transaction(
      'rw',
      db.projects,
      db.documentationSections,
      db.reflections,
      db.evidenceFiles,
      async () => {
        await db.projects.add(clonedProject);
        if (clonedSections.length > 0) {
          await db.documentationSections.bulkAdd(clonedSections);
        }
        await db.reflections.add(clonedReflection);
        if (clonedEvidence.length > 0) {
          await db.evidenceFiles.bulkAdd(clonedEvidence);
        }
      }
    );

    return clonedProject;
  },

  async deleteProject(projectId: string): Promise<void> {
    await db.transaction(
      'rw',
      db.projects,
      db.documentationSections,
      db.evidenceFiles,
      db.reflections,
      db.appSettings,
      async () => {
        await db.projects.delete(projectId);
        await db.documentationSections.where('projectId').equals(projectId).delete();
        await db.evidenceFiles.where('projectId').equals(projectId).delete();
        await db.reflections.delete(projectId);
        const settings = await db.appSettings.get('settings');
        if (settings?.activeProjectId === projectId) {
          const remaining = await db.projects.toArray();
          await db.appSettings.put({
            ...settings,
            activeProjectId: remaining[0]?.id,
          });
        }
      }
    );
  },

  async getProjectData(projectId: string): Promise<{
    sections: DocumentationSectionRecord[];
    evidence: EvidenceFileRecord[];
    reflection: ReflectionRecord;
  }> {
    let sections = await db.documentationSections
      .where('projectId')
      .equals(projectId)
      .toArray();

    if (sections.length < 5) {
      const defaults = createDefaultSections(projectId);
      const existingKeys = new Set(sections.map((s) => s.sectionKey));
      const missing = defaults.filter((d) => !existingKeys.has(d.sectionKey));
      if (missing.length > 0) {
        await db.documentationSections.bulkPut(missing);
        sections = [...sections, ...missing];
      }
    }

    const evidence = await db.evidenceFiles
      .where('projectId')
      .equals(projectId)
      .toArray();
    evidence.sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));

    let reflection = await db.reflections.get(projectId);
    if (!reflection) {
      reflection = createEmptyReflection(projectId);
      await db.reflections.put(reflection);
    }

    return { sections, evidence, reflection };
  },

  async saveDocumentationSection(
    projectId: string,
    sectionKey: DocumentationSectionKey,
    content: DocumentationSectionRecord['content']
  ): Promise<DocumentationSectionRecord> {
    const now = new Date().toISOString();
    const record: DocumentationSectionRecord = {
      id: `${projectId}_${sectionKey}`,
      projectId,
      sectionKey,
      content,
      updatedAt: now,
    };
    await db.transaction('rw', db.documentationSections, db.projects, async () => {
      await db.documentationSections.put(record);
      const proj = await db.projects.get(projectId);
      if (proj) {
        await db.projects.update(projectId, {
          updatedAt: now,
          status: proj.status === 'draft' ? 'in_progress' : proj.status,
        });
      }
    });
    return record;
  },

  async saveReflection(reflection: ReflectionRecord): Promise<ReflectionRecord> {
    const now = new Date().toISOString();
    const updated: ReflectionRecord = { ...reflection, updatedAt: now };
    await db.transaction('rw', db.reflections, db.projects, async () => {
      await db.reflections.put(updated);
      await db.projects.update(reflection.projectId, { updatedAt: now });
    });
    return updated;
  },

  async addEvidenceFile(record: Omit<EvidenceFileRecord, 'id' | 'uploadedAt'>): Promise<EvidenceFileRecord> {
    const now = new Date().toISOString();
    const fullRecord: EvidenceFileRecord = {
      ...record,
      id: generateId(),
      uploadedAt: now,
    };
    await db.transaction('rw', db.evidenceFiles, db.projects, async () => {
      await db.evidenceFiles.add(fullRecord);
      await db.projects.update(record.projectId, { updatedAt: now });
    });
    return fullRecord;
  },

  async updateEvidenceMetadata(
    id: string,
    updates: Partial<
      Pick<
        EvidenceFileRecord,
        'category' | 'description' | 'relatedComponent' | 'consentConfirmed' | 'privacyChecked'
      >
    >
  ): Promise<void> {
    await db.evidenceFiles.update(id, updates);
  },

  async deleteEvidenceFile(id: string): Promise<void> {
    await db.evidenceFiles.delete(id);
  },

  async getTotalEvidenceSize(): Promise<number> {
    const files = await db.evidenceFiles.toArray();
    return files.reduce((acc, f) => acc + (f.fileSize || f.blob?.size || 0), 0);
  },

  async exportBundle(projectIds?: string[]): Promise<ProjectBundle> {
    const profile = await this.getTeacherProfile();
    const settings = await this.getSettings();
    let projects = await this.listProjects();
    if (projectIds && projectIds.length > 0) {
      const idSet = new Set(projectIds);
      projects = projects.filter((p) => idSet.has(p.id));
    }

    const packedProjects: ProjectBundle['projects'] = [];
    for (const project of projects) {
      const { sections, evidence, reflection } = await this.getProjectData(project.id);
      const serializedEvidence = await Promise.all(
        evidence.map(async (ev) => ({
          id: ev.id,
          projectId: ev.projectId,
          fileName: ev.fileName,
          mimeType: ev.mimeType,
          fileSize: ev.fileSize,
          base64Data: await blobToBase64(ev.blob),
          category: ev.category,
          description: ev.description,
          relatedComponent: ev.relatedComponent,
          consentConfirmed: ev.consentConfirmed,
          privacyChecked: ev.privacyChecked,
          uploadedAt: ev.uploadedAt,
        }))
      );
      packedProjects.push({
        project,
        sections,
        reflection,
        evidence: serializedEvidence,
      });
    }

    const now = new Date().toISOString();
    await this.saveSettings({ lastBackupAt: now });

    return {
      schemaVersion: 1,
      exportedAt: now,
      appName: 'PRAKTIKA V1',
      teacherProfile: profile,
      projects: packedProjects,
      settings: {
        facilitatorName: settings.facilitatorName,
        facilitatorEmail: settings.facilitatorEmail,
        facilitatorWhatsapp: settings.facilitatorWhatsapp,
        submissionInstructions: settings.submissionInstructions,
      },
    };
  },

  validateBundle(raw: unknown): { valid: boolean; error?: string; bundle?: ProjectBundle } {
    if (!raw || typeof raw !== 'object') {
      return { valid: false, error: 'Format berkas JSON tidak valid.' };
    }
    const obj = raw as Record<string, unknown>;
    if (obj.appName !== 'PRAKTIKA V1' || obj.schemaVersion !== 1) {
      return {
        valid: false,
        error: 'Berkas ini bukan cadangan PRAKTIKA V1 yang dikenali.',
      };
    }
    if (!Array.isArray(obj.projects)) {
      return { valid: false, error: 'Struktur proyek pada berkas cadangan tidak ditemukan.' };
    }
    for (const item of obj.projects) {
      if (!item || typeof item !== 'object' || !(item as { project?: unknown }).project) {
        return { valid: false, error: 'Salah satu data proyek pada berkas rusak atau tidak lengkap.' };
      }
      const p = (item as { project: Record<string, unknown> }).project;
      if (typeof p.id !== 'string' || typeof p.title !== 'string') {
        return { valid: false, error: 'Identitas proyek dalam berkas cadangan tidak valid.' };
      }
    }
    return { valid: true, bundle: raw as ProjectBundle };
  },

  async importBundle(
    bundle: ProjectBundle,
    options: { replaceProfileIfEmpty?: boolean; overwriteDuplicates?: boolean } = {}
  ): Promise<{ importedCount: number; firstImportedId?: string }> {
    const existingProjects = await db.projects.toArray();
    const existingIds = new Set(existingProjects.map((p) => p.id));

    let importedCount = 0;
    let firstImportedId: string | undefined;

    await db.transaction(
      'rw',
      [
        db.teacherProfile,
        db.projects,
        db.documentationSections,
        db.reflections,
        db.evidenceFiles,
        db.appSettings,
      ],
      async () => {
        if (bundle.teacherProfile && options.replaceProfileIfEmpty) {
          const currentProfile = await db.teacherProfile.get('primary');
          if (!currentProfile) {
            await db.teacherProfile.put({ ...bundle.teacherProfile, id: 'primary' });
          }
        }

        for (const entry of bundle.projects) {
          const sourceId = entry.project.id;
          const collision = existingIds.has(sourceId);
          const targetId = collision && !options.overwriteDuplicates ? generateId() : sourceId;
          const titleSuffix =
            collision && !options.overwriteDuplicates ? ' (Hasil Pulihkan)' : '';

          const projectToSave: PracticeProject = {
            ...entry.project,
            id: targetId,
            title: `${entry.project.title}${titleSuffix}`,
            isPrimary: false,
            updatedAt: new Date().toISOString(),
          };
          await db.projects.put(projectToSave);

          if (!firstImportedId) firstImportedId = targetId;
          importedCount++;

          const sectionsToSave: DocumentationSectionRecord[] = (
            entry.sections && entry.sections.length > 0
              ? entry.sections
              : createDefaultSections(targetId)
          ).map((s) => ({
            ...s,
            id: `${targetId}_${s.sectionKey}`,
            projectId: targetId,
          }));
          await db.documentationSections.bulkPut(sectionsToSave);

          const reflectionToSave: ReflectionRecord = entry.reflection
            ? { ...entry.reflection, id: targetId, projectId: targetId }
            : createEmptyReflection(targetId);
          await db.reflections.put(reflectionToSave);

          if (Array.isArray(entry.evidence)) {
            const evRecords: EvidenceFileRecord[] = entry.evidence.map((ev) => ({
              id: collision && !options.overwriteDuplicates ? generateId() : ev.id,
              projectId: targetId,
              fileName: ev.fileName,
              mimeType: ev.mimeType,
              fileSize: ev.fileSize,
              blob: base64ToBlob(ev.base64Data, ev.mimeType),
              category: ev.category,
              description: ev.description,
              relatedComponent: ev.relatedComponent,
              consentConfirmed: Boolean(ev.consentConfirmed),
              privacyChecked: Boolean(ev.privacyChecked),
              uploadedAt: ev.uploadedAt,
            }));
            if (evRecords.length > 0) {
              await db.evidenceFiles.bulkPut(evRecords);
            }
          }
        }

        if (bundle.settings) {
          const currentSettings =
            (await db.appSettings.get('settings')) ?? createDefaultSettings();
          await db.appSettings.put({
            ...currentSettings,
            facilitatorName:
              currentSettings.facilitatorName || bundle.settings.facilitatorName || '',
            facilitatorEmail:
              currentSettings.facilitatorEmail || bundle.settings.facilitatorEmail || '',
            facilitatorWhatsapp:
              currentSettings.facilitatorWhatsapp || bundle.settings.facilitatorWhatsapp || '',
            submissionInstructions:
              currentSettings.submissionInstructions ||
              bundle.settings.submissionInstructions ||
              '',
            activeProjectId: firstImportedId || currentSettings.activeProjectId,
          });
        } else if (firstImportedId) {
          const currentSettings =
            (await db.appSettings.get('settings')) ?? createDefaultSettings();
          await db.appSettings.put({
            ...currentSettings,
            activeProjectId: firstImportedId,
          });
        }
      }
    );

    return { importedCount, firstImportedId };
  },

  async clearAllData(): Promise<void> {
    await db.transaction(
      'rw',
      [
        db.teacherProfile,
        db.projects,
        db.documentationSections,
        db.evidenceFiles,
        db.reflections,
        db.appSettings,
      ],
      async () => {
        await db.teacherProfile.clear();
        await db.projects.clear();
        await db.documentationSections.clear();
        await db.evidenceFiles.clear();
        await db.reflections.clear();
        await db.appSettings.clear();
      }
    );
  },
};
