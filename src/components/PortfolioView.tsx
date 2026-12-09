import React, { useEffect, useMemo, useState } from 'react';
import {
  Archive,
  ArchiveRestore,
  Check,
  Copy,
  Download,
  FolderOpen,
  FolderPlus,
  HardDrive,
  Pencil,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { EDUCATIONAL_LEVELS } from '../services/defaults';
import {
  formatBytes,
  formatDateTimeID,
  getLocalStorageStats,
} from '../services/progressService';
import { USER_ROLES, getRoleConfig } from '../services/roleConfig';
import type {
  EducationalLevel,
  PracticeProject,
  ProgressSummary,
  TeacherProfile,
  UserRole,
} from '../types/praktika';
import {
  ConfirmDialog,
  EmptyStateCard,
  FieldLabel,
  ProgressBar,
  TextInput,
} from './ui';

interface PortfolioViewProps {
  profile: TeacherProfile;
  projects: PracticeProject[];
  activeProjectId?: string;
  progressByProjectId: Record<string, ProgressSummary>;
  totalEvidenceBytes: number;
  lastBackupAt?: string;
  onSelectProject: (projectId: string) => void;
  onCreateProject: (params: {
    title: string;
    subject: string;
    educationalLevel: EducationalLevel;
    role?: UserRole;
  }) => Promise<void>;
  onRenameProject: (projectId: string, newTitle: string) => Promise<void>;
  onDuplicateProject: (projectId: string) => Promise<void>;
  onToggleArchiveProject: (projectId: string, archive: boolean) => Promise<void>;
  onDeleteProject: (projectId: string) => Promise<void>;
  onExportProjectJson: (projectId: string) => Promise<void>;
  onExportAllJson: () => Promise<void>;
  onImportBackupFile: (file: File) => Promise<void>;
  onClearAllData: () => Promise<void>;
  onEditProfile: () => void;
}

export function PortfolioView({
  profile,
  projects,
  activeProjectId,
  progressByProjectId,
  totalEvidenceBytes,
  lastBackupAt,
  onSelectProject,
  onCreateProject,
  onRenameProject,
  onDuplicateProject,
  onToggleArchiveProject,
  onDeleteProject,
  onExportProjectJson,
  onExportAllJson,
  onImportBackupFile,
  onClearAllData,
  onEditProfile,
}: PortfolioViewProps) {
  const [filter, setFilter] = useState<'active' | 'archived' | 'all'>('active');
  const [search, setSearch] = useState('');
  const [showNewForm, setShowNewForm] = useState(false);
  const [newRole, setNewRole] = useState<UserRole>(profile.role || 'guru');
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState(profile.subject);
  const [newLevel, setNewLevel] = useState<EducationalLevel>(profile.educationalLevel);

  const newRoleMeta = getRoleConfig(newRole);
  const profileRoleMeta = getRoleConfig(profile.role);
  const activeProj = projects.find((p) => p.id === activeProjectId);
  const activeTheme = getRoleConfig(activeProj?.role ?? profile.role).theme;

  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<PracticeProject | null>(null);
  const [confirmClearStep, setConfirmClearStep] = useState<0 | 1 | 2>(0);

  const [storageInfo, setStorageInfo] = useState<{
    evidenceBytes: number;
    quotaBytes?: number;
    usageBytes?: number;
  }>({ evidenceBytes: totalEvidenceBytes });

  useEffect(() => {
    getLocalStorageStats(totalEvidenceBytes).then(setStorageInfo);
  }, [totalEvidenceBytes, projects.length]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (filter === 'active' && p.status === 'archived') return false;
      if (filter === 'archived' && p.status !== 'archived') return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.subject.toLowerCase().includes(q) ||
          p.educationalLevel.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [projects, filter, search]);

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    await onCreateProject({
      title: newTitle.trim(),
      subject: newSubject.trim() || profile.subject,
      educationalLevel: newLevel,
      role: newRole,
    });
    setNewTitle('');
    setShowNewForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border p-6 transition-colors ${activeTheme.heroBox}`}>
        <div>
          <h2 className={`font-display text-xl font-bold ${activeTheme.heroTitle}`}>
            Portofolio Praktik Baik Saya
          </h2>
          <p className={`mt-0.5 text-sm ${activeTheme.heroBody}`}>
            Kelola beberapa proyek dokumentasi, arsipkan proyek lama, dan cadangkan data lokal Anda.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowNewForm((v) => !v)}
          className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 ${activeTheme.primaryBtn}`}
        >
          <FolderPlus className="h-4 w-4" />
          <span>Buat Proyek Baru</span>
        </button>
      </div>

      {/* Create New Project Drawer Card */}
      {showNewForm && (
        <form
          onSubmit={handleCreateSubmit}
          className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-4"
        >
          <h3 className={`text-base font-semibold ${activeTheme.headingText}`}>Tambah Proyek Praktik Baik Baru</h3>
          <div>
            <FieldLabel htmlFor="new-proj-role" label="Peran / Struktur Praktik Baik" />
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {USER_ROLES.map((r) => {
                const active = newRole === r.id;
                const rTheme = getRoleConfig(r.id).theme;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setNewRole(r.id)}
                    className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                      active
                        ? `${rTheme.heroBox} ${rTheme.heroTitle}`
                        : 'border-[#E4EAF1] bg-[#F5F8FC] text-[#243447] hover:bg-[#E8F2FA]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className={`h-2 w-2 rounded-full ${rTheme.roleDot}`} />
                      <p className="font-semibold">{r.label}</p>
                    </div>
                    <p className="mt-0.5 text-[11px] opacity-80">{r.badgeDesc}</p>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-3">
              <FieldLabel htmlFor="new-proj-title" label="Judul Proyek" required />
              <TextInput
                id="new-proj-title"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder={newRoleMeta.profileLabels.firstTitlePlaceholder}
              />
            </div>
            <div className="sm:col-span-2">
              <FieldLabel
                htmlFor="new-proj-subj"
                label={newRoleMeta.profileLabels.subjectLabel}
              />
              <TextInput
                id="new-proj-subj"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                placeholder={newRoleMeta.profileLabels.subjectPlaceholder}
              />
            </div>
            <div>
              <FieldLabel htmlFor="new-proj-lvl" label="Jenjang" />
              <select
                id="new-proj-lvl"
                value={newLevel}
                onChange={(e) => setNewLevel(e.target.value as EducationalLevel)}
                className="w-full min-h-10 rounded-lg border border-[#B4C1CD] bg-[#CFD8E0] px-3 py-2 text-sm text-[#163A5F] focus:border-[#163A5F] focus:bg-[#DCE4EB] focus:outline-none"
              >
                {EDUCATIONAL_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="min-h-10 rounded-lg border border-[#E4EAF1] bg-white px-4 py-2 text-sm font-medium text-[#243447]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="min-h-10 rounded-lg bg-[#258B70] px-5 py-2 text-sm font-medium text-white hover:bg-[#1e745d]"
            >
              Simpan &amp; Buka Proyek
            </button>
          </div>
        </form>
      )}

      {/* Search & Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-lg border border-[#E4EAF1] bg-white p-1">
          {(
            [
              { id: 'active', label: 'Aktif' },
              { id: 'archived', label: 'Diarsipkan' },
              { id: 'all', label: 'Semua' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-8 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                filter === tab.id ? activeTheme.tabActive : 'text-[#718096] hover:text-[#243447]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718096]" />
          <TextInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul atau mata pelajaran..."
            className="pl-9"
          />
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <EmptyStateCard
          icon={<FolderOpen className="h-7 w-7" />}
          title="Tidak Ada Proyek yang Cocok"
          description="Buat proyek baru untuk mendokumentasikan pengalaman mengajar lainnya atau ubah kata kunci pencarian Anda."
          actionLabel="Buat Proyek Baru"
          onAction={() => setShowNewForm(true)}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredProjects.map((proj) => {
            const isCurrent = proj.id === activeProjectId;
            const prog = progressByProjectId[proj.id];
            const pct = prog?.overallPercent ?? 0;
            const projRoleMeta = getRoleConfig(proj.role ?? profile.role);
            const projTheme = projRoleMeta.theme;

            return (
              <div
                key={proj.id}
                className={`rounded-xl border bg-white p-5 flex flex-col justify-between space-y-4 ${
                  isCurrent ? projTheme.activeCardBorder : 'border-[#E4EAF1]'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2 text-xs text-[#718096]">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold ${projTheme.badgePill}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${projTheme.roleDot}`} />
                        {projRoleMeta.label}
                      </span>
                      <span>
                        {proj.subject} · {proj.educationalLevel}
                        {isCurrent && (
                          <span className="font-semibold text-[#258B70]"> · Sedang Dibuka</span>
                        )}
                      </span>
                    </div>
                    <span className="tabular-nums shrink-0">
                      {formatDateTimeID(proj.updatedAt)}
                    </span>
                  </div>

                  {renamingId === proj.id ? (
                    <div className="flex items-center gap-2">
                      <TextInput
                        value={renameValue}
                        onChange={(e) => setRenameValue(e.target.value)}
                        className="text-sm"
                      />
                      <button
                        type="button"
                        onClick={async () => {
                          if (renameValue.trim()) {
                            await onRenameProject(proj.id, renameValue.trim());
                          }
                          setRenamingId(null);
                        }}
                        className="min-h-10 rounded-lg bg-[#258B70] px-3 text-xs font-medium text-white"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <h3 className={`font-display text-base font-bold ${projTheme.headingText}`}>
                      {proj.title}
                    </h3>
                  )}

                  <div className="pt-1">
                    <div className="flex items-center justify-between text-xs text-[#718096] mb-1">
                      <span>Kemajuan · {prog?.evidenceCount ?? 0} bukti</span>
                      <span className="font-mono tabular-nums">{pct}%</span>
                    </div>
                    <ProgressBar value={pct} tone={pct >= 80 ? 'teal' : projTheme.progressTone} />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4EAF1] pt-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(proj.id)}
                    className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium ${
                      isCurrent
                        ? 'bg-[#258B70] text-white'
                        : projTheme.primaryBtn
                    }`}
                  >
                    {isCurrent ? 'Lanjutkan Proyek' : 'Buka Proyek'}
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      title="Ubah Judul"
                      aria-label="Ubah judul proyek"
                      onClick={() => {
                        setRenamingId(proj.id);
                        setRenameValue(proj.title);
                      }}
                      className="rounded-lg p-2 text-[#718096] hover:bg-[#F5F8FC] hover:text-[#163A5F]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Duplikat Proyek"
                      aria-label="Duplikat proyek"
                      onClick={() => onDuplicateProject(proj.id)}
                      className="rounded-lg p-2 text-[#718096] hover:bg-[#F5F8FC] hover:text-[#163A5F]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      title={proj.status === 'archived' ? 'Aktifkan Kembali' : 'Arsipkan'}
                      aria-label={
                        proj.status === 'archived' ? 'Aktifkan kembali proyek' : 'Arsipkan proyek'
                      }
                      onClick={() =>
                        onToggleArchiveProject(proj.id, proj.status !== 'archived')
                      }
                      className="rounded-lg p-2 text-[#718096] hover:bg-[#F5F8FC] hover:text-[#163A5F]"
                    >
                      {proj.status === 'archived' ? (
                        <ArchiveRestore className="h-3.5 w-3.5" />
                      ) : (
                        <Archive className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      title="Ekspor JSON Proyek"
                      aria-label="Ekspor JSON proyek"
                      onClick={() => onExportProjectJson(proj.id)}
                      className="rounded-lg p-2 text-[#718096] hover:bg-[#F5F8FC] hover:text-[#2878B5]"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Hapus Proyek"
                      aria-label="Hapus proyek"
                      onClick={() => setDeleteTarget(proj)}
                      className="rounded-lg p-2 text-[#718096] hover:bg-[#D9534F]/10 hover:text-[#D9534F]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Local Data Management & Backup Center */}
      <section className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4EAF1] pb-4">
          <div className="flex items-start gap-3">
            <HardDrive className="mt-0.5 h-5 w-5 text-[#2878B5]" />
            <div>
              <h3 className="text-base font-semibold text-[#163A5F]">
                Manajemen Data Lokal &amp; Cadangan
              </h3>
              <p className="mt-0.5 text-xs text-[#718096]">
                Data terikat pada profil peramban perangkat ini. Membersihkan data peramban dapat
                menghapus proyek jika belum dicadangkan ke JSON.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onEditProfile}
            className="min-h-9 rounded-lg border border-[#E4EAF1] bg-white px-3.5 py-1.5 text-xs font-medium text-[#163A5F] hover:bg-[#F5F8FC]"
          >
            Ubah Profil ({profileRoleMeta.label})
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-xs">
          <div className={`rounded-lg border p-4 ${activeTheme.softBox}`}>
            <p className={activeTheme.heroBody}>Jumlah Proyek</p>
            <p className={`mt-1 font-mono text-lg font-semibold tabular-nums ${activeTheme.heroTitle}`}>
              {projects.length}
            </p>
          </div>
          <div className={`rounded-lg border p-4 ${activeTheme.softBox}`}>
            <p className={activeTheme.heroBody}>Ukuran Berkas Bukti Lokal</p>
            <p className={`mt-1 font-mono text-lg font-semibold tabular-nums ${activeTheme.heroTitle}`}>
              {formatBytes(storageInfo.evidenceBytes)}
            </p>
          </div>
          <div className={`rounded-lg border p-4 ${activeTheme.softBox}`}>
            <p className={activeTheme.heroBody}>Cadangan Terakhir</p>
            <p className={`mt-1 text-sm font-semibold tabular-nums ${activeTheme.heroTitle}`}>
              {lastBackupAt ? formatDateTimeID(lastBackupAt) : 'Belum pernah'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onExportAllJson}
              className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium ${activeTheme.accentBtn}`}
            >
              <Download className="h-4 w-4" />
              <span>Ekspor Semua Data (JSON)</span>
            </button>

            <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#E4EAF1] bg-white px-4 py-2 text-xs font-medium text-[#163A5F] hover:bg-[#F5F8FC]">
              <Upload className="h-4 w-4 text-[#258B70]" />
              <span>Pulihkan dari Cadangan JSON</span>
              <input
                type="file"
                accept=".json,application/json"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) await onImportBackupFile(file);
                  e.target.value = '';
                }}
                className="hidden"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={() => setConfirmClearStep(1)}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#D9534F]/40 bg-white px-4 py-2 text-xs font-medium text-[#D9534F] hover:bg-[#D9534F]/10"
          >
            <Trash2 className="h-4 w-4" />
            <span>Hapus Seluruh Data Lokal</span>
          </button>
        </div>
      </section>

      {/* Delete Project Confirmation */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Proyek Praktik Baik?"
        description={`Proyek "${deleteTarget?.title || ''}" beserta seluruh catatan dokumentasi, refleksi, dan bukti di dalamnya akan dihapus permanen dari perangkat ini.`}
        confirmLabel="Ya, Hapus Proyek"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={async () => {
          if (deleteTarget) await onDeleteProject(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />

      {/* Double Confirmation for Clear All Data */}
      <ConfirmDialog
        open={confirmClearStep === 1}
        title="Hapus Seluruh Data Lokal PRAKTIKA?"
        description="Tindakan ini akan menghapus profil guru, semua proyek, dokumentasi, refleksi, dan seluruh berkas bukti dari peramban ini. Pastikan Anda sudah membuat cadangan JSON terlebih dahulu."
        confirmLabel="Lanjutkan Konfirmasi"
        destructive
        onCancel={() => setConfirmClearStep(0)}
        onConfirm={() => setConfirmClearStep(2)}
      />

      <ConfirmDialog
        open={confirmClearStep === 2}
        title="Konfirmasi Terakhir: Reset Total"
        description="Apakah Anda benar-benar yakin ingin menghapus semua data lokal dan kembali ke layar awal?"
        confirmLabel="Ya, Hapus Semua Data"
        destructive
        onCancel={() => setConfirmClearStep(0)}
        onConfirm={async () => {
          setConfirmClearStep(0);
          await onClearAllData();
        }}
      />
    </div>
  );
}
