import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  EDUCATIONAL_LEVELS,
  ILLUSTRATION_EXAMPLES,
  generateId,
} from '../services/defaults';
import type {
  DiscoverData,
  EducationalLevel,
  PracticeCandidate,
  PracticeProject,
} from '../types/praktika';
import { FieldLabel, TextArea, TextInput } from './ui';

interface DiscoverViewProps {
  project: PracticeProject;
  onUpdateProject: (updated: PracticeProject) => void;
  onProceedToDocument: () => void;
}

type DiscoverStepId = 'A' | 'B' | 'C' | 'D' | 'E';

const STEPS: Array<{ id: DiscoverStepId; label: string; shortTitle: string }> = [
  { id: 'A', label: 'Bagian A', shortTitle: 'Pengalaman Mengajar' },
  { id: 'B', label: 'Bagian B', shortTitle: 'Identifikasi Masalah' },
  { id: 'C', label: 'Bagian C', shortTitle: 'Strategi Pembelajaran' },
  { id: 'D', label: 'Bagian D', shortTitle: 'Dampak Awal' },
  { id: 'E', label: 'Bagian E', shortTitle: 'Pilih Fokus & Judul' },
];

export function DiscoverView({
  project,
  onUpdateProject,
  onProceedToDocument,
}: DiscoverViewProps) {
  const [activeStep, setActiveStep] = useState<DiscoverStepId>('A');
  const [showExamples, setShowExamples] = useState(false);

  const d = project.discoverData;

  const updateDiscover = (patch: Partial<DiscoverData>) => {
    onUpdateProject({
      ...project,
      discoverData: {
        ...project.discoverData,
        ...patch,
      },
    });
  };

  const generateFocusStatement = () => {
    const strategy =
      d.strategyAction.trim() ||
      d.implementedStrategy.trim() ||
      '[strategi pembelajaran yang Anda terapkan]';
    const problem =
      d.specificProblem.trim() ||
      d.triggerSituation.trim() ||
      '[masalah pembelajaran yang dihadapi]';
    const target =
      d.targetStudents.trim() ||
      d.benefitedStudents.trim() ||
      `peserta didik ${project.subject} (${project.educationalLevel})`;

    const statement = `Saya menerapkan ${strategy} untuk mengatasi ${problem} pada ${target}.`;
    updateDiscover({ focusStatement: statement });
  };

  const handleAddCandidate = () => {
    const candidate: PracticeCandidate = {
      id: generateId(),
      title: project.title.trim() || 'Kandidat Praktik Baik',
      problemSummary: d.specificProblem.trim() || d.triggerSituation.trim(),
      strategySummary: d.strategyAction.trim() || d.implementedStrategy.trim(),
      targetStudents: d.targetStudents.trim() || d.benefitedStudents.trim(),
      initialImpact: d.whatChanged.trim() || d.observedStudentChanges.trim(),
      focusStatement:
        d.focusStatement.trim() ||
        `Saya menerapkan ${d.strategyAction.trim() || '...'} untuk mengatasi ${
          d.specificProblem.trim() || '...'
        } pada ${d.targetStudents.trim() || 'peserta didik'}.`,
      createdAt: new Date().toISOString(),
    };
    updateDiscover({
      candidates: [candidate, ...d.candidates],
      selectedCandidateId: candidate.id,
    });
  };

  const handleSelectCandidate = (c: PracticeCandidate) => {
    onUpdateProject({
      ...project,
      title: c.title,
      discoverData: {
        ...project.discoverData,
        selectedCandidateId: c.id,
        specificProblem: c.problemSummary || project.discoverData.specificProblem,
        strategyAction: c.strategySummary || project.discoverData.strategyAction,
        targetStudents: c.targetStudents || project.discoverData.targetStudents,
        whatChanged: c.initialImpact || project.discoverData.whatChanged,
        focusStatement: c.focusStatement,
      },
    });
  };

  const handleRemoveCandidate = (id: string) => {
    updateDiscover({
      candidates: d.candidates.filter((c) => c.id !== id),
      selectedCandidateId: d.selectedCandidateId === id ? undefined : d.selectedCandidateId,
    });
  };

  return (
    <div className="space-y-6">
      {/* Intro & Examples toggle */}
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-[#8BB8DC] bg-[#A9CEEA] p-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#163A5F]">
            Modul 01 · Hari 1 Pelatihan · Identifikasi Praktik Baik
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-[#163A5F]">
            Temukan Pengalaman Mengajar yang Bermakna
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#1E3A54]">
            Praktik baik tidak harus berupa terobosan besar atau teknologi canggih. Mulai dari situasi
            nyata di kelas yang membuat Anda mencoba cara baru agar siswa belajar lebih baik.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowExamples((v) => !v)}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#8BB8DC] bg-white px-4 py-2 text-xs font-medium text-[#163A5F] hover:bg-[#F5F8FC] whitespace-nowrap shrink-0"
        >
          <BookOpen className="h-4 w-4 text-[#2878B5]" />
          <span>{showExamples ? 'Tutup Contoh Ilustrasi' : 'Lihat Contoh Lintas Jenjang'}</span>
          {showExamples ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      {showExamples && (
        <div className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4EAF1] pb-3">
            <h3 className="text-sm font-semibold text-[#163A5F]">
              Ilustrasi Contoh Lintas Jenjang &amp; Mata Pelajaran
            </h3>
            <span className="text-xs text-[#718096]">
              Catatan: Seluruh contoh berikut bersifat ilustrasi, bukan hasil penelitian nyata.
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {ILLUSTRATION_EXAMPLES.map((ex) => (
              <div key={ex.title} className="rounded-lg border border-[#E4EAF1] bg-[#F5F8FC]/60 p-4 space-y-2">
                <p className="text-xs font-medium text-[#2878B5]">
                  {ex.level} · {ex.subject}
                </p>
                <p className="text-sm font-semibold text-[#163A5F]">{ex.title}</p>
                <p className="text-xs leading-relaxed text-[#243447]">{ex.latarBelakang}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stepper tabs */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#E4EAF1] bg-white p-2">
        {STEPS.map((st) => {
          const active = activeStep === st.id;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setActiveStep(st.id)}
              className={`flex-1 min-w-[140px] rounded-lg px-3.5 py-2.5 text-left transition-colors ${
                active
                  ? 'bg-[#163A5F] text-white'
                  : 'text-[#243447] hover:bg-[#F5F8FC]'
              }`}
            >
              <span
                className={`block text-[11px] font-medium ${
                  active ? 'text-white/80' : 'text-[#2878B5]'
                }`}
              >
                {st.label}
              </span>
              <span className="block truncate text-xs font-semibold">{st.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Wizard Content */}
      <div className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-6">
        {activeStep === 'A' && (
          <div className="space-y-5">
            <div>
              <h3 className="text-base font-semibold text-[#163A5F]">
                Bagian A — Pengalaman Mengajar di Kelas
              </h3>
              <p className="mt-1 text-xs text-[#718096]">
                Tuliskan dengan bahasa sehari-hari pengalaman nyata yang paling Anda ingat.
              </p>
            </div>

            <div>
              <FieldLabel
                htmlFor="disc-a1"
                label="1. Pengalaman mengajar apa yang paling membuat Anda bangga atau berkesan?"
              />
              <TextArea
                id="disc-a1"
                rows={3}
                placeholder="Ceritakan momen pembelajaran tertentu yang menurut Anda berjalan sangat bermakna..."
                value={d.proudExperience}
                onChange={(e) => updateDiscover({ proudExperience: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel
                htmlFor="disc-a2"
                label="2. Situasi kelas seperti apa yang membuat Anda memutuskan mencoba cara yang berbeda?"
              />
              <TextArea
                id="disc-a2"
                rows={3}
                placeholder="Misalnya: siswa tampak pasif saat diskusi, kesulitan memahami konsep tertentu, atau kurang fokus..."
                value={d.triggerSituation}
                onChange={(e) => updateDiscover({ triggerSituation: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel
                htmlFor="disc-a3"
                label="3. Strategi atau perubahan cara mengajar apa yang Anda terapkan?"
              />
              <TextArea
                id="disc-a3"
                rows={3}
                placeholder="Jelaskan pendekatan, media, atau langkah sederhana yang Anda ubah di kelas..."
                value={d.implementedStrategy}
                onChange={(e) => updateDiscover({ implementedStrategy: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel
                htmlFor="disc-a4"
                label="4. Perubahan apa yang Anda amati pada peserta didik?"
              />
              <TextArea
                id="disc-a4"
                rows={3}
                placeholder="Apa yang mulai dilakukan atau ditunjukkan oleh siswa setelah perubahan tersebut?"
                value={d.observedStudentChanges}
                onChange={(e) => updateDiscover({ observedStudentChanges: e.target.value })}
              />
            </div>
          </div>
        )}

        {activeStep === 'B' && (
          <div className="space-y-5">
            <div>
              <h3 className="text-base font-semibold text-[#163A5F]">
                Bagian B — Identifikasi Masalah Pembelajaran
              </h3>
              <p className="mt-1 text-xs text-[#718096]">
                Perjelas akar persoalan yang dialami peserta didik sebelum Anda melakukan perubahan.
              </p>
            </div>

            <div>
              <FieldLabel htmlFor="disc-b1" label="Kondisi awal kelas" />
              <TextArea
                id="disc-b1"
                rows={3}
                placeholder="Gambarkan suasana belajar, kebiasaan siswa, atau cara pembelajaran sebelumnya..."
                value={d.initialCondition}
                onChange={(e) => updateDiscover({ initialCondition: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-b2" label="Masalah belajar yang spesifik" />
              <TextArea
                id="disc-b2"
                rows={3}
                placeholder="Masalah konkret apa yang paling menghambat proses atau pemahaman siswa?"
                value={d.specificProblem}
                onChange={(e) => updateDiscover({ specificProblem: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-b3" label="Kebutuhan peserta didik" />
              <TextArea
                id="disc-b3"
                rows={3}
                placeholder="Bantuan, media, atau ruang belajar seperti apa yang sebenarnya dibutuhkan siswa?"
                value={d.studentNeeds}
                onChange={(e) => updateDiscover({ studentNeeds: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-b4" label="Mengapa masalah ini penting untuk segera ditangani?" />
              <TextArea
                id="disc-b4"
                rows={3}
                placeholder="Apa dampaknya jika masalah ini dibiarkan berlarut-larut?"
                value={d.problemSignificance}
                onChange={(e) => updateDiscover({ problemSignificance: e.target.value })}
              />
            </div>
          </div>
        )}

        {activeStep === 'C' && (
          <div className="space-y-5">
            <div>
              <h3 className="text-base font-semibold text-[#163A5F]">
                Bagian C — Strategi Pembelajaran yang Dilakukan
              </h3>
              <p className="mt-1 text-xs text-[#718096]">
                Jelaskan pilihan tindakan Anda dan alasan pedagogis di baliknya.
              </p>
            </div>

            <div>
              <FieldLabel htmlFor="disc-c1" label="Apa yang Anda lakukan?" />
              <TextArea
                id="disc-c1"
                rows={3}
                placeholder="Tuliskan inti strategi atau metode yang Anda terapkan..."
                value={d.strategyAction}
                onChange={(e) => updateDiscover({ strategyAction: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-c2" label="Mengapa Anda memilih strategi ini?" />
              <TextArea
                id="disc-c2"
                rows={3}
                placeholder="Mengapa strategi ini cocok dengan karakter siswa dan kondisi sekolah Anda?"
                value={d.strategyRationale}
                onChange={(e) => updateDiscover({ strategyRationale: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-c3" label="Bagaimana Anda menerapkannya secara garis besar?" />
              <TextArea
                id="disc-c3"
                rows={3}
                placeholder="Tuliskan ringkasan langkah dari awal hingga akhir..."
                value={d.strategySteps}
                onChange={(e) => updateDiscover({ strategySteps: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-c4" label="Apa yang membuat pengalaman ini bermakna?" />
              <TextArea
                id="disc-c4"
                rows={3}
                placeholder="Pelajaran berharga apa yang muncul bagi Anda maupun siswa?"
                value={d.experienceMeaning}
                onChange={(e) => updateDiscover({ experienceMeaning: e.target.value })}
              />
            </div>
          </div>
        )}

        {activeStep === 'D' && (
          <div className="space-y-5">
            <div>
              <h3 className="text-base font-semibold text-[#163A5F]">
                Bagian D — Dampak Awal yang Teramati
              </h3>
              <p className="mt-1 text-xs text-[#718096]">
                Catat perubahan nyata berdasarkan pengamatan dan bukti yang sudah Anda miliki saat ini.
              </p>
            </div>

            <div>
              <FieldLabel htmlFor="disc-d1" label="Apa yang berubah setelah strategi diterapkan?" />
              <TextArea
                id="disc-d1"
                rows={3}
                placeholder="Perubahan perilaku belajar, keterlibatan, atau pemahaman apa yang terlihat?"
                value={d.whatChanged}
                onChange={(e) => updateDiscover({ whatChanged: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-d2" label="Kelompok siswa mana yang paling merasakan manfaatnya?" />
              <TextArea
                id="disc-d2"
                rows={3}
                placeholder="Contoh: siswa yang sebelumnya pasif, kelas VIII-B, siswa dengan kesulitan membaca teks soal..."
                value={d.benefitedStudents}
                onChange={(e) => updateDiscover({ benefitedStudents: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel
                htmlFor="disc-d3"
                label="Bukti awal apa yang sudah Anda miliki?"
                hint="Misalnya foto kegiatan, lembar kerja siswa, catatan observasi, atau daftar nilai."
              />
              <TextArea
                id="disc-d3"
                rows={3}
                placeholder="Sebutkan bukti nyata yang sudah tersedia atau masih perlu Anda kumpulkan..."
                value={d.existingEvidence}
                onChange={(e) => updateDiscover({ existingEvidence: e.target.value })}
              />
            </div>
          </div>
        )}

        {activeStep === 'E' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-semibold text-[#163A5F]">
                Bagian E — Pilih Fokus &amp; Rumuskan Judul Proyek
              </h3>
              <p className="mt-1 text-xs text-[#718096]">
                Satukan temuan refleksi Anda menjadi satu pernyataan fokus yang jelas. Anda juga dapat
                menyimpan beberapa kandidat topik lalu memilih satu fokus utama.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <FieldLabel htmlFor="disc-title" label="Judul Praktik Baik" required />
                <TextInput
                  id="disc-title"
                  value={project.title}
                  onChange={(e) => onUpdateProject({ ...project, title: e.target.value })}
                  placeholder="Contoh: Kartu Tanya Terbuka untuk Mengaktifkan Diskusi Praktikum IPA"
                />
              </div>

              <div>
                <FieldLabel htmlFor="disc-subject" label="Mata Pelajaran / Bidang" />
                <TextInput
                  id="disc-subject"
                  value={project.subject}
                  onChange={(e) => onUpdateProject({ ...project, subject: e.target.value })}
                />
              </div>

              <div>
                <FieldLabel htmlFor="disc-level" label="Jenjang Pendidikan" />
                <select
                  id="disc-level"
                  value={project.educationalLevel}
                  onChange={(e) =>
                    onUpdateProject({
                      ...project,
                      educationalLevel: e.target.value as EducationalLevel,
                    })
                  }
                  className="w-full min-h-10 rounded-lg border border-[#B4C1CD] bg-[#CFD8E0] px-3.5 py-2 text-sm text-[#163A5F] focus:border-[#163A5F] focus:bg-[#DCE4EB] focus:outline-none"
                >
                  {EDUCATIONAL_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <FieldLabel
                  htmlFor="disc-target"
                  label="Peserta Didik Sasaran"
                  hint="Contoh: siswa kelas IV-A, siswa SMK kelas X Teknik Pemesinan"
                />
                <TextInput
                  id="disc-target"
                  value={d.targetStudents}
                  onChange={(e) => updateDiscover({ targetStudents: e.target.value })}
                  placeholder="Sebutkan kelas atau kelompok siswa sasaran..."
                />
              </div>
            </div>

            <div className="rounded-xl border border-[#8BB8DC] bg-[#A9CEEA] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#163A5F]">Pernyataan Fokus Praktik Baik</p>
                  <p className="text-xs text-[#1E3A54]">
                    Pola: &ldquo;Saya menerapkan [strategi] untuk mengatasi [masalah] pada [peserta didik sasaran].&rdquo;
                  </p>
                </div>
                <button
                  type="button"
                  onClick={generateFocusStatement}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#163A5F] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#1e4d7d] whitespace-nowrap shrink-0"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Susun Kalimat Fokus Saya</span>
                </button>
              </div>

              <TextArea
                rows={3}
                value={d.focusStatement}
                onChange={(e) => updateDiscover({ focusStatement: e.target.value })}
                placeholder="Klik 'Susun Kalimat Fokus Saya' untuk menggabungkan catatan Anda atau ketik langsung di sini..."
              />

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleAddCandidate}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#8BB8DC] bg-white px-3.5 py-1.5 text-xs font-medium text-[#163A5F] hover:bg-[#F5F8FC]"
                >
                  <Plus className="h-3.5 w-3.5 text-[#2878B5]" />
                  <span>Simpan sebagai Kandidat Topik</span>
                </button>
                <span className="text-xs text-[#1E3A54]">
                  Disusun dari isian Anda sendiri tanpa menambah data fiktif.
                </span>
              </div>
            </div>

            {/* Candidates List */}
            {d.candidates.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-[#163A5F]">
                  Daftar Kandidat Praktik Baik ({d.candidates.length})
                </h4>
                <div className="space-y-2.5">
                  {d.candidates.map((cand) => {
                    const isSelected = d.selectedCandidateId === cand.id;
                    return (
                      <div
                        key={cand.id}
                        className={`flex flex-wrap items-start justify-between gap-3 rounded-xl border p-4 ${
                          isSelected
                            ? 'border-[#258B70] bg-[#258B70]/5'
                            : 'border-[#E4EAF1] bg-white'
                        }`}
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <p className="text-sm font-semibold text-[#163A5F]">{cand.title}</p>
                          <p className="text-xs leading-relaxed text-[#243447]">
                            {cand.focusStatement}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleSelectCandidate(cand)}
                            className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                              isSelected
                                ? 'bg-[#258B70] text-white'
                                : 'border border-[#E4EAF1] bg-white text-[#163A5F] hover:bg-[#F5F8FC]'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>{isSelected ? 'Fokus Utama' : 'Jadikan Fokus Utama'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveCandidate(cand.id)}
                            aria-label="Hapus kandidat"
                            className="rounded-lg border border-[#E4EAF1] p-2 text-[#718096] hover:bg-[#D9534F]/10 hover:text-[#D9534F]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step Footer Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4EAF1] pt-5">
          <button
            type="button"
            disabled={activeStep === 'A'}
            onClick={() => {
              const idx = STEPS.findIndex((s) => s.id === activeStep);
              if (idx > 0) setActiveStep(STEPS[idx - 1].id);
            }}
            className="min-h-10 rounded-lg border border-[#E4EAF1] bg-white px-4 py-2 text-sm font-medium text-[#243447] hover:bg-[#F5F8FC] disabled:opacity-40"
          >
            Bagian Sebelumnya
          </button>

          {activeStep !== 'E' ? (
            <button
              type="button"
              onClick={() => {
                const idx = STEPS.findIndex((s) => s.id === activeStep);
                if (idx < STEPS.length - 1) setActiveStep(STEPS[idx + 1].id);
              }}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#163A5F] px-5 py-2 text-sm font-medium text-white hover:bg-[#1e4d7d]"
            >
              <span>Lanjut ke Bagian Berikutnya</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onProceedToDocument}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#258B70] px-5 py-2 text-sm font-medium text-white hover:bg-[#1f765f]"
            >
              <span>Lanjut ke Penyusunan Dokumentasi</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
