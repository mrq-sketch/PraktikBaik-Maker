import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Circle,
  Download,
  FileDown,
  FileText,
  Printer,
  Send,
  ShieldAlert,
} from 'lucide-react';
import {
  type ShareFormat,
  compileShareBlocks,
  exportPracticeDocx,
  exportPracticePdf,
} from '../services/exportService';
import { getRoleConfig } from '../services/roleConfig';
import type {
  AppSettings,
  DocumentationSectionRecord,
  EvidenceFileRecord,
  PracticeProject,
  ProgressSummary,
  ReflectionRecord,
  TeacherProfile,
} from '../types/praktika';
import { FieldLabel, TextArea, TextInput } from './ui';

interface ShareViewProps {
  profile: TeacherProfile;
  project: PracticeProject;
  sections: DocumentationSectionRecord[];
  evidence: EvidenceFileRecord[];
  reflection?: ReflectionRecord;
  progress: ProgressSummary;
  settings: AppSettings;
  onUpdateSettings: (partial: Partial<AppSettings>) => void;
  onExportProjectJson: (projectId: string) => Promise<void>;
  onNotify: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
}

const FORMAT_OPTIONS: Array<{
  id: ShareFormat;
  title: string;
  desc: string;
}> = [
  {
    id: 'full',
    title: 'A. Laporan Praktik Baik Lengkap',
    desc: 'Memuat identitas penyusun, lima komponen dokumentasi, daftar bukti, serta refleksi lengkap.',
  },
  {
    id: 'onepage',
    title: 'B. Ringkasan Satu Halaman',
    desc: 'Ringkasan padat berisi tantangan/masalah utama, strategi, hasil, refleksi, dan sorotan bukti.',
  },
  {
    id: 'outline',
    title: 'C. Kerangka Paparan Berbagi',
    desc: 'Susunan 5 salindia presentasi untuk sesi berbagi dengan rekan sejawat, forum profesi, atau pembimbing.',
  },
];

export function ShareView({
  profile,
  project,
  sections,
  evidence,
  reflection,
  progress,
  settings,
  onUpdateSettings,
  onExportProjectJson,
  onNotify,
}: ShareViewProps) {
  const [subTab, setSubTab] = useState<'studio' | 'facilitator'>('studio');
  const [format, setFormat] = useState<ShareFormat>('full');
  const [exporting, setExporting] = useState<'pdf' | 'docx' | null>(null);

  const compiled = useMemo(
    () =>
      compileShareBlocks({
        format,
        profile,
        project,
        sections,
        evidence,
        reflection,
      }),
    [format, profile, project, sections, evidence, reflection]
  );

  const handleExportPdf = (targetFormat: ShareFormat = format) => {
    setExporting('pdf');
    try {
      exportPracticePdf({
        format: targetFormat,
        profile,
        project,
        sections,
        evidence,
        reflection,
      });
      onNotify('success', 'Laporan PDF berhasil dibuat dan diunduh.');
    } catch {
      onNotify('error', 'Terjadi kendala saat membuat berkas PDF.');
    } finally {
      setExporting(null);
    }
  };

  const handleExportDocx = async (targetFormat: ShareFormat = format) => {
    setExporting('docx');
    try {
      await exportPracticeDocx({
        format: targetFormat,
        profile,
        project,
        sections,
        evidence,
        reflection,
      });
      onNotify('success', 'Dokumen DOCX berhasil dibuat dan diunduh.');
    } catch {
      onNotify('error', 'Terjadi kendala saat membuat berkas DOCX.');
    } finally {
      setExporting(null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const roleMeta = getRoleConfig(project.role ?? profile.role);
  const theme = roleMeta.theme;

  const completenessChecklist = [
    { label: `Profil ${roleMeta.label} Lengkap`, done: Boolean(profile.fullName && profile.school) },
    { label: 'Judul & Fokus Proyek (Identifikasi)', done: progress.discoverPercent >= 50 },
    {
      label: `Komponen 1: ${roleMeta.sectionMeta.latarBelakang.title}`,
      done: progress.sectionCompletion.latarBelakang >= 50,
    },
    {
      label: `Komponen 2: ${roleMeta.sectionMeta.tujuan.title}`,
      done: progress.sectionCompletion.tujuan >= 50,
    },
    {
      label: `Komponen 3: ${roleMeta.sectionMeta.prosesPelaksanaan.title}`,
      done: progress.sectionCompletion.prosesPelaksanaan >= 50,
    },
    {
      label: `Komponen 4: ${roleMeta.sectionMeta.hasilDampak.title}`,
      done: progress.sectionCompletion.hasilDampak >= 50,
    },
    { label: 'Bukti Pendukung Terunggah', done: evidence.length > 0 },
    { label: 'Refleksi Praktik Baik', done: progress.reflectPercent >= 50 },
  ];

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-1 rounded-xl border border-[#E4EAF1] bg-white p-1.5">
          <button
            type="button"
            onClick={() => setSubTab('studio')}
            className={`min-h-9 rounded-lg px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              subTab === 'studio'
                ? theme.tabActive
                : 'text-[#243447] hover:bg-[#F5F8FC]'
            }`}
          >
            Studio Berbagi &amp; Pratinjau
          </button>
          <button
            type="button"
            onClick={() => setSubTab('facilitator')}
            className={`min-h-9 rounded-lg px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              subTab === 'facilitator'
                ? theme.tabActive
                : 'text-[#243447] hover:bg-[#F5F8FC]'
            }`}
          >
            Persiapan Kirim ke Fasilitator
          </button>
        </div>

        <span className={`rounded-lg bg-white/90 px-3 py-1.5 text-xs font-medium ${theme.headingText}`}>
          Dokumen disusun langsung dari data yang Anda tulis tanpa fabrikasi.
        </span>
      </div>

      {subTab === 'studio' ? (
        <div className="space-y-6">
          {/* Format Selector + Export Bar */}
          <div className="rounded-xl border border-[#E4EAF1] bg-white p-5 space-y-4 no-print">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {FORMAT_OPTIONS.map((opt) => {
                const active = format === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFormat(opt.id)}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      active
                        ? theme.heroBox
                        : 'border-[#E4EAF1] bg-white hover:bg-[#F5F8FC]'
                    }`}
                  >
                    <p className={`text-sm font-semibold ${active ? theme.heroTitle : theme.headingText}`}>
                      {opt.title}
                    </p>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        active ? theme.heroBody : 'text-[#718096]'
                      }`}
                    >
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4EAF1] pt-4">
              <div className="text-xs text-[#718096]">
                {compiled.missingWarnings.length > 0 ? (
                  <span className="inline-flex items-center gap-1.5 text-[#B4690E]">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      {compiled.missingWarnings.length} bagian belum lengkap (ditampilkan sebagai
                      catatan pada dokumen).
                    </span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[#258B70]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>Seluruh komponen utama telah terisi.</span>
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleExportPdf()}
                  disabled={exporting !== null}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium disabled:opacity-60 whitespace-nowrap ${theme.primaryBtn}`}
                >
                  <FileDown className="h-4 w-4" />
                  <span>{exporting === 'pdf' ? 'Membuat PDF...' : 'Ekspor PDF'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExportDocx()}
                  disabled={exporting !== null}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium disabled:opacity-60 whitespace-nowrap ${theme.accentOutlineBtn}`}
                >
                  <FileText className="h-4 w-4" />
                  <span>{exporting === 'docx' ? 'Membuat DOCX...' : 'Ekspor DOCX'}</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#E4EAF1] bg-white px-4 py-2 text-xs font-medium text-[#243447] hover:bg-[#F5F8FC] whitespace-nowrap"
                >
                  <Printer className="h-4 w-4" />
                  <span>Tampilan Cetak</span>
                </button>
              </div>
            </div>
          </div>

          {/* Live Document Preview Paper */}
          <article className="print-container mx-auto max-w-4xl rounded-xl border border-[#E4EAF1] bg-white p-8 sm:p-10 shadow-xs space-y-6">
            <header className="border-b border-[#E4EAF1] pb-6 space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#2878B5]">
                PRAKTIKA · {compiled.subtitle}
              </p>
              <h2 className="font-display text-2xl font-bold text-[#163A5F] text-balance">
                {compiled.title}
              </h2>
              <div className="rounded-lg bg-[#F5F8FC] p-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs text-[#243447]">
                {compiled.metadataLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              {compiled.missingWarnings.length > 0 && (
                <div className="rounded-lg border border-[#E8A23A]/40 bg-[#E8A23A]/10 px-4 py-3 text-xs text-[#243447]">
                  <strong>Catatan Kelengkapan:</strong> {compiled.missingWarnings.join(' ')}
                </div>
              )}
            </header>

            <div className="space-y-6">
              {compiled.blocks.map((block) => (
                <section key={block.heading} className="space-y-3">
                  <h3 className="border-b border-[#E4EAF1] pb-1.5 font-display text-base font-bold text-[#163A5F]">
                    {block.heading}
                  </h3>
                  <div className="space-y-3">
                    {block.paragraphs.map((para, idx) => (
                      <div key={idx} className="space-y-1">
                        {para.label && (
                          <p className="text-xs font-semibold text-[#243447]">{para.label}</p>
                        )}
                        <p
                          className={`whitespace-pre-line text-sm leading-relaxed ${
                            para.isMissing ? 'italic text-[#718096]' : 'text-[#243447]'
                          }`}
                        >
                          {para.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </article>
        </div>
      ) : (
        /* FACILITATOR SUBMISSION PREPARATION */
        <div className="space-y-6">
          {/* Honest Manual Submission Notice */}
          <div className="rounded-xl border border-[#E8A23A]/50 bg-[#FFF9EE] p-5 flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B4690E]" />
            <div className="space-y-1 text-xs leading-relaxed text-[#243447] sm:text-sm">
              <p className="font-semibold text-[#163A5F]">
                Penting: Mengunduh Dokumen Belum Berarti Mengirim ke Fasilitator
              </p>
              <p>
                PRAKTIKA V1 tidak memiliki server pengumpulan terpusat. Setelah mengunduh Laporan
                PDF, DOCX, dan Cadangan JSON di halaman ini, Anda perlu mengirimkan berkas tersebut
                secara manual kepada fasilitator melalui kanal komunikasi yang telah disepakati.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            {/* Left: Profile, Project & Completeness Check */}
            <div className="lg:col-span-7 space-y-6">
              <section className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-4">
                <h3 className={`text-base font-semibold ${theme.headingText}`}>
                  1. Ringkasan Peserta &amp; Proyek
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                  <div className={`rounded-lg border p-3 ${theme.softBox}`}>
                    <p className={theme.heroBody}>Nama Penyusun ({roleMeta.label})</p>
                    <p className={`mt-0.5 font-semibold ${theme.heroTitle}`}>{profile.fullName}</p>
                  </div>
                  <div className={`rounded-lg border p-3 ${theme.softBox}`}>
                    <p className={theme.heroBody}>{roleMeta.profileLabels.schoolLabel}</p>
                    <p className={`mt-0.5 font-semibold ${theme.heroTitle}`}>
                      {profile.school} ({profile.educationalLevel})
                    </p>
                  </div>
                  <div className={`rounded-lg border p-3 sm:col-span-2 ${theme.softBox}`}>
                    <p className={theme.heroBody}>Judul Praktik Baik</p>
                    <p className={`mt-0.5 font-semibold ${theme.heroTitle}`}>{project.title}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <p className="mb-2.5 text-sm font-semibold text-[#163A5F]">
                    Daftar Periksa Kelengkapan Dokumentasi
                  </p>
                  <ul className="divide-y divide-[#E4EAF1] rounded-xl border border-[#E4EAF1]">
                    {completenessChecklist.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-center justify-between px-4 py-2.5 text-xs"
                      >
                        <span className="text-[#243447]">{item.label}</span>
                        {item.done ? (
                          <span className="inline-flex items-center gap-1 font-medium text-[#258B70]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Siap</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[#718096]">
                            <Circle className="h-3.5 w-3.5" />
                            <span>Belum lengkap</span>
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Download Package */}
              <section className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-4">
                <h3 className="text-base font-semibold text-[#163A5F]">
                  2. Unduh Paket Berkas Pengiriman
                </h3>
                <p className="text-xs leading-relaxed text-[#718096]">
                  Unduh berkas berikut ke folder komputer atau ponsel Anda sebelum mengirimkannya ke
                  fasilitator.
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => handleExportPdf('full')}
                    className="flex flex-col items-start gap-2 rounded-xl border border-[#E4EAF1] bg-[#F5F8FC] p-4 text-left hover:border-[#163A5F]"
                  >
                    <FileDown className="h-5 w-5 text-[#163A5F]" />
                    <div>
                      <p className="text-xs font-semibold text-[#163A5F]">Laporan Akhir PDF</p>
                      <p className="mt-0.5 text-[11px] text-[#718096]">Siap baca &amp; kirim</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleExportDocx('full')}
                    className="flex flex-col items-start gap-2 rounded-xl border border-[#E4EAF1] bg-[#F5F8FC] p-4 text-left hover:border-[#2878B5]"
                  >
                    <FileText className="h-5 w-5 text-[#2878B5]" />
                    <div>
                      <p className="text-xs font-semibold text-[#163A5F]">Dokumen DOCX</p>
                      <p className="mt-0.5 text-[11px] text-[#718096]">Dapat disunting di Word</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onExportProjectJson(project.id)}
                    className="flex flex-col items-start gap-2 rounded-xl border border-[#E4EAF1] bg-[#F5F8FC] p-4 text-left hover:border-[#258B70]"
                  >
                    <Download className="h-5 w-5 text-[#258B70]" />
                    <div>
                      <p className="text-xs font-semibold text-[#163A5F]">Cadangan JSON</p>
                      <p className="mt-0.5 text-[11px] text-[#718096]">Arsip utuh + bukti</p>
                    </div>
                  </button>
                </div>
              </section>
            </div>

            {/* Right: Local Facilitator Configuration */}
            <aside className="lg:col-span-5 rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-4">
              <div>
                <h3 className="text-base font-semibold text-[#163A5F]">
                  3. Informasi Fasilitator (Disimpan Lokal)
                </h3>
                <p className="mt-0.5 text-xs text-[#718096]">
                  Catat kontak fasilitator kelas pelatihan Anda agar mudah dihubungi saat mengirim
                  berkas.
                </p>
              </div>

              <div>
                <FieldLabel htmlFor="fac-name" label="Nama Fasilitator" />
                <TextInput
                  id="fac-name"
                  value={settings.facilitatorName}
                  onChange={(e) => onUpdateSettings({ facilitatorName: e.target.value })}
                  placeholder="Contoh: Ibu Dewi Lestari, M.Pd."
                />
              </div>

              <div>
                <FieldLabel htmlFor="fac-email" label="Email Fasilitator" />
                <TextInput
                  id="fac-email"
                  type="email"
                  value={settings.facilitatorEmail}
                  onChange={(e) => onUpdateSettings({ facilitatorEmail: e.target.value })}
                  placeholder="fasilitator@pelatihan.id"
                />
              </div>

              <div>
                <FieldLabel htmlFor="fac-wa" label="Kontak WhatsApp Fasilitator" />
                <TextInput
                  id="fac-wa"
                  value={settings.facilitatorWhatsapp}
                  onChange={(e) => onUpdateSettings({ facilitatorWhatsapp: e.target.value })}
                  placeholder="Contoh: 0812-3456-7890"
                />
              </div>

              <div>
                <FieldLabel htmlFor="fac-inst" label="Instruksi Pengiriman" />
                <TextArea
                  id="fac-inst"
                  rows={3}
                  value={settings.submissionInstructions}
                  onChange={(e) => onUpdateSettings({ submissionInstructions: e.target.value })}
                />
              </div>

              <div className="border-t border-[#E4EAF1] pt-4 space-y-2">
                {settings.facilitatorEmail ? (
                  <a
                    href={`mailto:${encodeURIComponent(
                      settings.facilitatorEmail
                    )}?subject=${encodeURIComponent(
                      `Praktik Baik PRAKTIKA - ${project.title} (${profile.fullName})`
                    )}&body=${encodeURIComponent(
                      `Yth. ${settings.facilitatorName || 'Fasilitator'},\n\nBerikut saya lampirkan dokumentasi praktik baik pembelajaran berjudul "${project.title}" dari ${profile.fullName} (${profile.school}).\n\nCatatan: Mohon pastikan berkas PDF/DOCX telah dilampirkan sebelum mengirim email ini.`
                    )}`}
                    className={`flex w-full min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-medium ${theme.primaryBtn}`}
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Buka Aplikasi Email untuk Mengirim</span>
                  </a>
                ) : (
                  <p className="text-xs text-[#718096]">
                    Isi alamat email fasilitator di atas untuk memunculkan pintasan pembuka email.
                  </p>
                )}
              </div>
            </aside>
          </div>
        </div>
      )}
    </div>
  );
}
