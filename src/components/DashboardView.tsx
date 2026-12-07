import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Compass,
  Download,
  FileText,
  FolderPlus,
  Image as ImageIcon,
  Lightbulb,
  MessageSquareQuote,
  Share2,
} from 'lucide-react';
import {
  DOCUMENTATION_SECTION_META,
  HELPFUL_TIPS,
} from '../services/defaults';
import { formatDateTimeID } from '../services/progressService';
import type {
  DocumentationSectionKey,
  NavSection,
  PracticeProject,
  ProgressSummary,
  TeacherProfile,
} from '../types/praktika';
import { EmptyStateCard, ProgressBar } from './ui';

interface DashboardViewProps {
  profile: TeacherProfile;
  activeProject?: PracticeProject;
  progress: ProgressSummary;
  lastBackupAt?: string;
  onNavigate: (section: NavSection, docTab?: DocumentationSectionKey) => void;
  onCreateNewProject: () => void;
  onQuickBackup: () => void;
}

const STATUS_LABELS: Record<PracticeProject['status'], string> = {
  draft: 'Draf Awal',
  in_progress: 'Sedang Disusun',
  completed: 'Siap Dibagikan',
  archived: 'Diarsipkan',
};

export function DashboardView({
  profile,
  activeProject,
  progress,
  lastBackupAt,
  onNavigate,
  onCreateNewProject,
  onQuickBackup,
}: DashboardViewProps) {
  const [tipIndex, setTipIndex] = useState(0);

  const stages = [
    {
      num: '01',
      name: 'Identifikasi',
      day: 'Hari 1 · Temukan Praktik',
      percent: progress.discoverPercent,
      nav: 'discover' as NavSection,
      icon: Compass,
    },
    {
      num: '02',
      name: 'Dokumentasi',
      day: 'Hari 2 · Penyusunan',
      percent: progress.documentPercent,
      nav: 'document' as NavSection,
      icon: FileText,
    },
    {
      num: '03',
      name: 'Refleksi',
      day: 'Hari 3 · Tinjau Dampak',
      percent: progress.reflectPercent,
      nav: 'reflect' as NavSection,
      icon: MessageSquareQuote,
    },
    {
      num: '04',
      name: 'Berbagi',
      day: 'Diseminasi',
      percent: progress.sharePercent,
      nav: 'share' as NavSection,
      icon: Share2,
    },
  ];

  const docKeys: DocumentationSectionKey[] = [
    'latarBelakang',
    'tujuan',
    'prosesPelaksanaan',
    'hasilDampak',
    'buktiPendukung',
  ];

  return (
    <div className="space-y-6">
      {!activeProject ? (
        <div className="space-y-5">
          <section className="rounded-xl border border-[#E4EAF1] bg-white p-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#163A5F] text-balance">
              Selamat beraktivitas, {profile.fullName}!
            </h2>
            <p className="mt-1 text-sm text-[#718096]">
              Mari ubah pengalaman mengajar di kelas menjadi praktik baik yang bermakna dan dapat dibagikan.
            </p>
          </section>

          <EmptyStateCard
            icon={<Compass className="h-7 w-7" />}
            title="Belum Ada Proyek Praktik Baik"
            description="Mulailah dengan mencatat satu pengalaman mengajar yang paling berkesan di kelas Anda. Anda dapat melengkapinya bertahap."
            actionLabel="Mulai Proyek Pertama"
            onAction={onCreateNewProject}
          />
        </div>
      ) : (
        <>
          {/* 1. Hero Workspace Card: Greeting + Active Project + Primary Actions */}
          <section className="rounded-xl border border-[#8BB8DC] bg-[#A9CEEA] p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold tracking-tight text-[#163A5F] sm:text-2xl text-balance">
                  Selamat beraktivitas, {profile.fullName}!
                </h2>
                <p className="mt-0.5 text-sm text-[#1E3A54]">
                  Lanjutkan dokumentasi praktik baik Anda secara bertahap dan reflektif.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onCreateNewProject}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#8BB8DC] bg-white px-3.5 py-2 text-xs font-medium text-[#163A5F] hover:bg-[#F5F8FC] whitespace-nowrap"
                >
                  <FolderPlus className="h-4 w-4 text-[#2878B5]" />
                  <span>Proyek Baru</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('document')}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#163A5F] px-4 py-2 text-xs font-medium text-white hover:bg-[#1e4d7d] whitespace-nowrap"
                >
                  <span>Lanjutkan Proyek</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="border-t border-[#163A5F]/15 pt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-1.5">
                <p className="text-xs text-[#1E3A54] tabular-nums">
                  Proyek Aktif · Diperbarui {formatDateTimeID(activeProject.updatedAt)}
                </p>
                <h3 className="font-display text-lg font-bold text-[#163A5F] text-balance">
                  {activeProject.title}
                </h3>
                <p className="text-xs text-[#1E3A54]">
                  {activeProject.subject} · {activeProject.educationalLevel} ·{' '}
                  <span className="font-semibold text-[#163A5F]">
                    {STATUS_LABELS[activeProject.status]}
                  </span>
                </p>
                {activeProject.discoverData.focusStatement && (
                  <p className="pt-1 text-sm leading-relaxed text-[#163A5F]">
                    &ldquo;{activeProject.discoverData.focusStatement}&rdquo;
                  </p>
                )}
              </div>

              <div className="lg:col-span-5 rounded-lg bg-white/80 p-4 space-y-3 border border-white">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="text-[#1E3A54] font-medium">Kemajuan Proyek</span>
                    <span className="font-mono font-semibold text-[#163A5F] tabular-nums">
                      {progress.overallPercent}% selesai
                    </span>
                  </div>
                  <ProgressBar value={progress.overallPercent} tone="navy" />
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs">
                  <button
                    type="button"
                    onClick={() => onNavigate('evidence')}
                    className="inline-flex items-center gap-1.5 font-medium text-[#163A5F] hover:text-[#2878B5] hover:underline whitespace-nowrap"
                  >
                    <ImageIcon className="h-3.5 w-3.5 text-[#2878B5]" />
                    <span>Kelola Bukti ({progress.evidenceCount})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('share')}
                    className="inline-flex items-center gap-1.5 font-medium text-[#163A5F] hover:text-[#2878B5] hover:underline whitespace-nowrap"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#2878B5]" />
                    <span>Pratinjau Laporan</span>
                  </button>
                  {!lastBackupAt && (
                    <button
                      type="button"
                      onClick={onQuickBackup}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#8A4F09] hover:underline whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Cadangkan JSON</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 2. Single-Card 4-Stage Progress Strip (No Nested Boxes) */}
          <section className="rounded-xl border border-[#E4EAF1] bg-white overflow-hidden">
            <div className="grid grid-cols-1 divide-y divide-[#E4EAF1] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {stages.map((stage) => {
                const Icon = stage.icon;
                const isDone = stage.percent >= 80;
                return (
                  <button
                    key={stage.num}
                    type="button"
                    onClick={() => onNavigate(stage.nav)}
                    className="group flex flex-col justify-between p-5 text-left transition-colors hover:bg-[#F5F8FC] focus-visible:outline-2 focus-visible:outline-[#2878B5]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#2878B5] tabular-nums">
                          {stage.num}. {stage.name}
                        </span>
                        <p className="mt-0.5 text-xs text-[#718096]">{stage.day}</p>
                      </div>
                      <Icon className="h-4 w-4 text-[#718096] group-hover:text-[#163A5F]" />
                    </div>

                    <div className="mt-4">
                      <ProgressBar
                        value={stage.percent}
                        tone={isDone ? 'teal' : 'blue'}
                        showLabel
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Five Documentation Components + Subtle Inline Tip */}
          <section className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-[#163A5F]">
                  Lima Komponen Dokumentasi
                </h3>
                <p className="text-xs text-[#718096]">
                  Klik salah satu komponen untuk langsung menyuntingnya.
                </p>
              </div>
              <span className="font-mono text-xs font-medium text-[#2878B5] tabular-nums">
                {progress.documentPercent}% rata-rata
              </span>
            </div>

            <div className="divide-y divide-[#E4EAF1]">
              {docKeys.map((key) => {
                const meta = DOCUMENTATION_SECTION_META[key];
                const pct = progress.sectionCompletion[key];
                const isComplete = pct >= 80;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onNavigate('document', key)}
                    className="flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:bg-[#F5F8FC]/80 px-2 -mx-2 rounded-lg"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      {isComplete ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#258B70]" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#718096]/50" />
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#243447]">
                          {meta.number}. {meta.title}
                        </p>
                        <p className="truncate text-xs text-[#718096]">{meta.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs font-medium text-[#243447] tabular-nums">
                        {pct}%
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#718096]" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quiet inline tip footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4EAF1] pt-4 text-xs text-[#718096]">
              <div className="flex items-start gap-2 max-w-3xl">
                <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E8A23A]" />
                <p className="leading-relaxed text-[#243447]">
                  <span className="font-medium text-[#163A5F]">Tips:</span> {HELPFUL_TIPS[tipIndex]}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label="Tips sebelumnya"
                  onClick={() =>
                    setTipIndex((i) => (i - 1 + HELPFUL_TIPS.length) % HELPFUL_TIPS.length)
                  }
                  className="rounded-md border border-[#E4EAF1] p-1 text-[#718096] hover:bg-[#F5F8FC] hover:text-[#163A5F]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Tips berikutnya"
                  onClick={() => setTipIndex((i) => (i + 1) % HELPFUL_TIPS.length)}
                  className="rounded-md border border-[#E4EAF1] p-1 text-[#718096] hover:bg-[#F5F8FC] hover:text-[#163A5F]"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
