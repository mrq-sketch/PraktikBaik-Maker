import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppShell } from './components/AppShell';
import { DashboardView } from './components/DashboardView';
import { DiscoverView } from './components/DiscoverView';
import { DocumentView } from './components/DocumentView';
import { EvidenceView } from './components/EvidenceView';
import { HelpModal } from './components/HelpModal';
import { OnboardingFlow } from './components/OnboardingFlow';
import { PortfolioView } from './components/PortfolioView';
import { ProfileModal } from './components/ProfileModal';
import { ReflectView } from './components/ReflectView';
import { ShareView } from './components/ShareView';
import { EmptyStateCard, ToastContainer, type ToastItem } from './components/ui';
import { createDefaultSettings, generateId } from './services/defaults';
import { sanitizeFilename, triggerBlobDownload } from './services/exportService';
import { calculateProjectProgress } from './services/progressService';
import { getRoleConfig } from './services/roleConfig';
import { storageService } from './services/storageService';
import type {
  AppSettings,
  DocumentationContentMap,
  DocumentationSectionKey,
  DocumentationSectionRecord,
  EducationalLevel,
  EvidenceCategory,
  EvidenceFileRecord,
  HasilDampakContent,
  NavSection,
  PracticeProject,
  ProgressSummary,
  ProsesPelaksanaanContent,
  ReflectionRecord,
  RelatedComponent,
  SaveState,
  TeacherProfile,
  UserRole,
} from './types/praktika';
import { Compass } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<TeacherProfile | undefined>(undefined);
  const [projects, setProjects] = useState<PracticeProject[]>([]);
  const [settings, setSettings] = useState<AppSettings>(createDefaultSettings());
  const [activeNav, setActiveNav] = useState<NavSection>('dashboard');
  const [docInitialTab, setDocInitialTab] = useState<DocumentationSectionKey>('latarBelakang');

  // Active project sub-records
  const [sections, setSections] = useState<DocumentationSectionRecord[]>([]);
  const [evidence, setEvidence] = useState<EvidenceFileRecord[]>([]);
  const [reflection, setReflection] = useState<ReflectionRecord | undefined>(undefined);
  const [totalEvidenceBytes, setTotalEvidenceBytes] = useState(0);
  const [progressByProjectId, setProgressByProjectId] = useState<Record<string, ProgressSummary>>(
    {}
  );

  // UI & Status states
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [helpOpen, setHelpOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const projectSaveTimerRef = useRef<number | null>(null);
  const sectionSaveTimersRef = useRef<Record<string, number>>({});
  const reflectionSaveTimerRef = useRef<number | null>(null);

  const notify = useCallback(
    (type: ToastItem['type'], message: string) => {
      const id = generateId();
      setToasts((prev) => [...prev, { id, type, message }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    },
    []
  );

  const activeProject = useMemo(() => {
    if (projects.length === 0) return undefined;
    return (
      projects.find((p) => p.id === settings.activeProjectId) ||
      projects.find((p) => p.status !== 'archived') ||
      projects[0]
    );
  }, [projects, settings.activeProjectId]);

  const refreshAllProgress = useCallback(async (projList: PracticeProject[]) => {
    const map: Record<string, ProgressSummary> = {};
    for (const p of projList) {
      const data = await storageService.getProjectData(p.id);
      map[p.id] = calculateProjectProgress(p, data.sections, data.evidence, data.reflection);
    }
    setProgressByProjectId(map);
    const totalBytes = await storageService.getTotalEvidenceSize();
    setTotalEvidenceBytes(totalBytes);
  }, []);

  const loadActiveProjectData = useCallback(async (projectId?: string) => {
    if (!projectId) {
      setSections([]);
      setEvidence([]);
      setReflection(undefined);
      return;
    }
    const data = await storageService.getProjectData(projectId);
    setSections(data.sections);
    setEvidence(data.evidence);
    setReflection(data.reflection);
  }, []);

  const bootstrap = useCallback(async () => {
    setLoading(true);
    try {
      const [loadedProfile, loadedProjects, loadedSettings] = await Promise.all([
        storageService.getTeacherProfile(),
        storageService.listProjects(),
        storageService.getSettings(),
      ]);
      setProfile(loadedProfile);
      setProjects(loadedProjects);
      setSettings(loadedSettings);

      const targetId =
        loadedProjects.find((p) => p.id === loadedSettings.activeProjectId)?.id ||
        loadedProjects[0]?.id;

      await loadActiveProjectData(targetId);
      await refreshAllProgress(loadedProjects);
    } catch {
      notify('error', 'Gagal memuat data lokal dari peramban.');
    } finally {
      setLoading(false);
    }
  }, [loadActiveProjectData, notify, refreshAllProgress]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const activeProgress = useMemo(
    () => calculateProjectProgress(activeProject, sections, evidence, reflection),
    [activeProject, sections, evidence, reflection]
  );

  useEffect(() => {
    if (activeProject) {
      setProgressByProjectId((prev) => ({
        ...prev,
        [activeProject.id]: activeProgress,
      }));
    }
  }, [activeProject, activeProgress]);

  // Onboarding completion
  const handleOnboardingComplete = async (
    profInput: Omit<TeacherProfile, 'id' | 'createdAt' | 'updatedAt'>,
    initialProject?: { title: string; subject: string; educationalLevel: EducationalLevel }
  ) => {
    const savedProfile = await storageService.saveTeacherProfile(profInput);
    setProfile(savedProfile);

    const roleMeta = getRoleConfig(profInput.role);
    const projectToCreate = initialProject ?? {
      title: `${roleMeta.profileLabels.defaultProjectTitlePrefix} ${profInput.subject}`,
      subject: profInput.subject,
      educationalLevel: profInput.educationalLevel,
    };
    const created = await storageService.createProject({
      ...projectToCreate,
      role: profInput.role ?? 'guru',
      isPrimary: true,
    });
    const nextSettings = await storageService.saveSettings({ activeProjectId: created.id });
    setSettings(nextSettings);
    const list = await storageService.listProjects();
    setProjects(list);
    await loadActiveProjectData(created.id);
    await refreshAllProgress(list);
    notify('success', 'Profil berhasil disimpan secara lokal. Selamat berkarya!');
  };

  // Debounced autosave handlers
  const handleUpdateProject = (updated: PracticeProject) => {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    setSaveState('saving');
    if (projectSaveTimerRef.current) window.clearTimeout(projectSaveTimerRef.current);
    projectSaveTimerRef.current = window.setTimeout(async () => {
      try {
        const saved = await storageService.updateProject(updated);
        setProjects((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
        setSaveState('saved');
      } catch {
        setSaveState('error');
        notify('error', 'Gagal menyimpan perubahan proyek secara lokal.');
      }
    }, 350);
  };

  const handleSaveSection = <K extends DocumentationSectionKey>(
    key: K,
    content: DocumentationContentMap[K]
  ) => {
    if (!activeProject) return;
    const projectId = activeProject.id;
    const now = new Date().toISOString();

    setSections((prev) =>
      prev.map((s) =>
        s.sectionKey === key ? { ...s, content, updatedAt: now } : s
      )
    );
    setSaveState('saving');

    if (sectionSaveTimersRef.current[key]) {
      window.clearTimeout(sectionSaveTimersRef.current[key]);
    }
    sectionSaveTimersRef.current[key] = window.setTimeout(async () => {
      try {
        await storageService.saveDocumentationSection(projectId, key, content);
        setSaveState('saved');
      } catch {
        setSaveState('error');
        notify('error', 'Gagal menyimpan komponen dokumentasi.');
      }
    }, 350);
  };

  const handleSaveReflection = (updated: ReflectionRecord) => {
    setReflection(updated);
    setSaveState('saving');
    if (reflectionSaveTimerRef.current) window.clearTimeout(reflectionSaveTimerRef.current);
    reflectionSaveTimerRef.current = window.setTimeout(async () => {
      try {
        await storageService.saveReflection(updated);
        setSaveState('saved');
      } catch {
        setSaveState('error');
        notify('error', 'Gagal menyimpan catatan refleksi.');
      }
    }, 350);
  };

  const handleInsertReflectionToDoc = async (selected: {
    insertHasil?: string;
    insertEvaluasi?: string;
  }) => {
    if (!activeProject || !reflection) return;
    setSaveState('saving');
    try {
      if (selected.insertHasil) {
        const hdRec = sections.find((s) => s.sectionKey === 'hasilDampak');
        const hd = (hdRec?.content as HasilDampakContent) || {
          hasilLangsung: '',
          perubahanPartisipasi: '',
          perubahanPemahaman: '',
          karyaAtauCapaianSiswa: '',
          observasiGuru: '',
          dampakTakTerduga: '',
        };
        const mergedObservasi = hd.observasiGuru.trim()
          ? `${hd.observasiGuru.trim()}\n\n[Dari Refleksi]\n${selected.insertHasil}`
          : selected.insertHasil;
        const nextHd: HasilDampakContent = { ...hd, observasiGuru: mergedObservasi };
        await storageService.saveDocumentationSection(activeProject.id, 'hasilDampak', nextHd);
      }

      if (selected.insertEvaluasi) {
        const ppRec = sections.find((s) => s.sectionKey === 'prosesPelaksanaan');
        const pp = (ppRec?.content as ProsesPelaksanaanContent) || {
          persiapanPerencanaan: '',
          persiapanSumberBelajar: '',
          persiapanMateri: '',
          persiapanPengelompokan: '',
          pelaksanaanAwal: '',
          pelaksanaanInti: '',
          peranGuruDanSiswa: '',
          evaluasiTerjadi: '',
          penyesuaianDilakukan: '',
        };
        const mergedEval = pp.evaluasiTerjadi.trim()
          ? `${pp.evaluasiTerjadi.trim()}\n\n[Dari Refleksi]\n${selected.insertEvaluasi}`
          : selected.insertEvaluasi;
        const nextPp: ProsesPelaksanaanContent = { ...pp, evaluasiTerjadi: mergedEval };
        await storageService.saveDocumentationSection(activeProject.id, 'prosesPelaksanaan', nextPp);
      }

      const updatedRef = await storageService.saveReflection({
        ...reflection,
        insertedToDocAt: new Date().toISOString(),
      });
      setReflection(updatedRef);
      await loadActiveProjectData(activeProject.id);
      setSaveState('saved');
      notify('success', 'Catatan refleksi terpilih berhasil disisipkan ke Dokumentasi.');
    } catch {
      setSaveState('error');
      notify('error', 'Gagal menyisipkan refleksi ke dokumentasi.');
    }
  };

  // Evidence handlers
  const handleUploadEvidence = async (
    files: File[],
    meta: {
      category: EvidenceCategory;
      relatedComponent: RelatedComponent;
      description: string;
      consentConfirmed: boolean;
      privacyChecked: boolean;
    }
  ) => {
    if (!activeProject) return;
    setSaveState('saving');
    try {
      for (const file of files) {
        await storageService.addEvidenceFile({
          projectId: activeProject.id,
          fileName: file.name,
          mimeType: file.type || 'application/octet-stream',
          fileSize: file.size,
          blob: file,
          category: meta.category,
          description: meta.description,
          relatedComponent: meta.relatedComponent,
          consentConfirmed: meta.consentConfirmed,
          privacyChecked: meta.privacyChecked,
        });
      }
      await loadActiveProjectData(activeProject.id);
      setTotalEvidenceBytes(await storageService.getTotalEvidenceSize());
      setSaveState('saved');
      notify('success', `${files.length} berkas bukti berhasil disimpan secara lokal.`);
    } catch {
      setSaveState('error');
      notify('error', 'Gagal mengunggah berkas ke penyimpanan lokal.');
    }
  };

  const handleUpdateEvidence = async (
    id: string,
    updates: Partial<
      Pick<EvidenceFileRecord, 'category' | 'description' | 'relatedComponent'>
    >
  ) => {
    setEvidence((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
    setSaveState('saving');
    try {
      await storageService.updateEvidenceMetadata(id, updates);
      setSaveState('saved');
    } catch {
      setSaveState('error');
      notify('error', 'Gagal memperbarui keterangan bukti.');
    }
  };

  const handleDeleteEvidence = async (id: string) => {
    await storageService.deleteEvidenceFile(id);
    if (activeProject) {
      await loadActiveProjectData(activeProject.id);
    }
    setTotalEvidenceBytes(await storageService.getTotalEvidenceSize());
    notify('info', 'Berkas bukti telah dihapus dari perangkat.');
  };

  // Portfolio & Backup handlers
  const handleSelectProject = async (projectId: string) => {
    const nextSettings = await storageService.saveSettings({ activeProjectId: projectId });
    setSettings(nextSettings);
    await loadActiveProjectData(projectId);
    setActiveNav('dashboard');
  };

  const handleCreateProject = async (params?: {
    title: string;
    subject: string;
    educationalLevel: EducationalLevel;
    role?: UserRole;
  }) => {
    const effectiveRole = params?.role ?? profile?.role ?? 'guru';
    const roleMeta = getRoleConfig(effectiveRole);
    const proj = await storageService.createProject(
      params
        ? { ...params, role: effectiveRole }
        : {
            title: `${roleMeta.profileLabels.defaultProjectTitlePrefix} (${projects.length + 1})`,
            subject: profile?.subject || 'Umum',
            educationalLevel: profile?.educationalLevel || 'SD / MI',
            role: effectiveRole,
          }
    );
    const nextSettings = await storageService.saveSettings({ activeProjectId: proj.id });
    setSettings(nextSettings);
    const list = await storageService.listProjects();
    setProjects(list);
    await loadActiveProjectData(proj.id);
    await refreshAllProgress(list);
    setActiveNav('discover');
    notify('success', 'Proyek baru dibuat. Mulai identifikasi pengalaman Anda pada tahap Identifikasi.');
  };

  const handleRenameProject = async (projectId: string, newTitle: string) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;
    await storageService.updateProject({ ...target, title: newTitle });
    setProjects(await storageService.listProjects());
    notify('success', 'Judul proyek berhasil diperbarui.');
  };

  const handleDuplicateProject = async (projectId: string) => {
    const cloned = await storageService.duplicateProject(projectId);
    if (cloned) {
      const list = await storageService.listProjects();
      setProjects(list);
      await refreshAllProgress(list);
      notify('success', `Salinan proyek "${cloned.title}" berhasil dibuat.`);
    }
  };

  const handleToggleArchiveProject = async (projectId: string, archive: boolean) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;
    await storageService.updateProject({
      ...target,
      status: archive ? 'archived' : 'in_progress',
    });
    const list = await storageService.listProjects();
    setProjects(list);
    notify('info', archive ? 'Proyek dipindahkan ke arsip.' : 'Proyek diaktifkan kembali.');
  };

  const handleDeleteProject = async (projectId: string) => {
    await storageService.deleteProject(projectId);
    const [list, nextSettings] = await Promise.all([
      storageService.listProjects(),
      storageService.getSettings(),
    ]);
    setProjects(list);
    setSettings(nextSettings);
    await loadActiveProjectData(nextSettings.activeProjectId || list[0]?.id);
    await refreshAllProgress(list);
    notify('info', 'Proyek berhasil dihapus.');
  };

  const handleExportProjectJson = async (projectId: string) => {
    const bundle = await storageService.exportBundle([projectId]);
    const proj = projects.find((p) => p.id === projectId);
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    triggerBlobDownload(
      blob,
      `praktika_proyek_${sanitizeFilename(proj?.title || 'cadangan')}.json`
    );
    setSettings(await storageService.getSettings());
    notify('success', 'Berkas cadangan JSON proyek berhasil diunduh.');
  };

  const handleExportAllJson = async () => {
    const bundle = await storageService.exportBundle();
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const dateStamp = new Date().toISOString().slice(0, 10);
    triggerBlobDownload(blob, `praktika_cadangan_lengkap_${dateStamp}.json`);
    setSettings(await storageService.getSettings());
    notify('success', 'Seluruh data proyek berhasil diekspor ke JSON.');
  };

  const handleImportBackupFile = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const check = storageService.validateBundle(parsed);
      if (!check.valid || !check.bundle) {
        notify('error', check.error || 'Berkas cadangan tidak valid.');
        return;
      }
      const res = await storageService.importBundle(check.bundle, {
        replaceProfileIfEmpty: true,
        overwriteDuplicates: false,
      });
      await bootstrap();
      notify('success', `${res.importedCount} proyek berhasil dipulihkan dari cadangan JSON.`);
    } catch {
      notify('error', 'Gagal membaca berkas JSON. Pastikan format berkas benar.');
    }
  };

  const handleClearAllData = async () => {
    await storageService.clearAllData();
    setProfile(undefined);
    setProjects([]);
    setSections([]);
    setEvidence([]);
    setReflection(undefined);
    setSettings(createDefaultSettings());
    setActiveNav('dashboard');
    notify('info', 'Seluruh data lokal telah dihapus.');
  };

  const handleUpdateSettings = async (partial: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
    const saved = await storageService.saveSettings(partial);
    setSettings(saved);
  };

  const handleNavigate = (section: NavSection, docTab?: DocumentationSectionKey) => {
    if (docTab) setDocInitialTab(docTab);
    setActiveNav(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#76ABAE] p-6">
        <div className="rounded-xl border border-[#E4EAF1] bg-white px-8 py-6 text-center space-y-2 shadow-sm">
          <p className="font-display text-lg font-bold text-[#163A5F]">PRAKTIKA</p>
          <p className="text-sm text-[#718096]">Memuat ruang kerja lokal Anda...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <>
        <OnboardingFlow
          onComplete={handleOnboardingComplete}
          onRestoreBackup={handleImportBackupFile}
        />
        <ToastContainer
          toasts={toasts}
          onDismiss={(id) => setToasts((p) => p.filter((t) => t.id !== id))}
        />
      </>
    );
  }

  const renderMissingProjectState = () => (
    <EmptyStateCard
      icon={<Compass className="h-7 w-7" />}
      title="Belum Ada Proyek Aktif"
      description="Buat proyek praktik baik pertama Anda atau pulihkan proyek dari portofolio untuk mulai menulis."
      actionLabel="Buat Proyek Praktik Baik"
      onAction={() => handleCreateProject()}
    />
  );

  return (
    <>
      <AppShell
        activeNav={activeNav}
        onNavigate={(sec) => handleNavigate(sec)}
        profile={profile}
        activeProject={activeProject}
        saveState={saveState}
        lastBackupAt={settings.lastBackupAt}
        onQuickBackup={handleExportAllJson}
        onOpenHelp={() => setHelpOpen(true)}
        onEditProfile={() => setProfileModalOpen(true)}
      >
        {activeNav === 'dashboard' && (
          <DashboardView
            profile={profile}
            activeProject={activeProject}
            progress={activeProgress}
            lastBackupAt={settings.lastBackupAt}
            onNavigate={handleNavigate}
            onCreateNewProject={() => handleCreateProject()}
            onQuickBackup={handleExportAllJson}
          />
        )}

        {activeNav === 'discover' &&
          (activeProject ? (
            <DiscoverView
              project={activeProject}
              onUpdateProject={handleUpdateProject}
              onProceedToDocument={() => handleNavigate('document', 'latarBelakang')}
            />
          ) : (
            renderMissingProjectState()
          ))}

        {activeNav === 'document' &&
          (activeProject ? (
            <DocumentView
              key={`${activeProject.id}_${docInitialTab}`}
              profile={profile}
              project={activeProject}
              sections={sections}
              evidence={evidence}
              reflection={reflection}
              progress={activeProgress}
              initialTab={docInitialTab}
              onSaveSection={handleSaveSection}
              onNavigateEvidence={() => handleNavigate('evidence')}
              onNavigateReflect={() => handleNavigate('reflect')}
            />
          ) : (
            renderMissingProjectState()
          ))}

        {activeNav === 'evidence' &&
          (activeProject ? (
            <EvidenceView
              projectId={activeProject.id}
              role={activeProject.role ?? profile.role}
              evidence={evidence}
              totalStorageBytes={totalEvidenceBytes}
              onUploadEvidence={handleUploadEvidence}
              onUpdateEvidence={handleUpdateEvidence}
              onDeleteEvidence={handleDeleteEvidence}
            />
          ) : (
            renderMissingProjectState()
          ))}

        {activeNav === 'reflect' &&
          (activeProject && reflection ? (
            <ReflectView
              reflection={reflection}
              role={activeProject.role ?? profile.role}
              onSaveReflection={handleSaveReflection}
              onInsertToDocumentation={handleInsertReflectionToDoc}
              onProceedToShare={() => handleNavigate('share')}
            />
          ) : (
            renderMissingProjectState()
          ))}

        {activeNav === 'share' &&
          (activeProject ? (
            <ShareView
              profile={profile}
              project={activeProject}
              sections={sections}
              evidence={evidence}
              reflection={reflection}
              progress={activeProgress}
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              onExportProjectJson={handleExportProjectJson}
              onNotify={notify}
            />
          ) : (
            renderMissingProjectState()
          ))}

        {activeNav === 'portfolio' && (
          <PortfolioView
            profile={profile}
            projects={projects}
            activeProjectId={activeProject?.id}
            progressByProjectId={progressByProjectId}
            totalEvidenceBytes={totalEvidenceBytes}
            lastBackupAt={settings.lastBackupAt}
            onSelectProject={handleSelectProject}
            onCreateProject={handleCreateProject}
            onRenameProject={handleRenameProject}
            onDuplicateProject={handleDuplicateProject}
            onToggleArchiveProject={handleToggleArchiveProject}
            onDeleteProject={handleDeleteProject}
            onExportProjectJson={handleExportProjectJson}
            onExportAllJson={handleExportAllJson}
            onImportBackupFile={handleImportBackupFile}
            onClearAllData={handleClearAllData}
            onEditProfile={() => setProfileModalOpen(true)}
          />
        )}
      </AppShell>

      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
      <ProfileModal
        open={profileModalOpen}
        profile={profile}
        onClose={() => setProfileModalOpen(false)}
        onSave={async (updates) => {
          const saved = await storageService.saveTeacherProfile(updates);
          setProfile(saved);
          if (activeProject && updates.role && activeProject.role !== updates.role) {
            const updatedProj = await storageService.updateProject({
              ...activeProject,
              role: updates.role,
            });
            setProjects((prev) =>
              prev.map((p) => (p.id === updatedProj.id ? updatedProj : p))
            );
          }
          notify('success', 'Profil berhasil diperbarui.');
        }}
      />
      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((p) => p.filter((t) => t.id !== id))}
      />
    </>
  );
}
