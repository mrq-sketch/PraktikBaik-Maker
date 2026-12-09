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
import { getRoleConfig } from '../services/roleConfig';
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

const STEP_IDS: DiscoverStepId[] = ['A', 'B', 'C', 'D', 'E'];

export function DiscoverView({
  project,
  onUpdateProject,
  onProceedToDocument,
}: DiscoverViewProps) {
  const [activeStep, setActiveStep] = useState<DiscoverStepId>('A');
  const [showExamples, setShowExamples] = useState(false);

  const d = project.discoverData;
  const roleMeta = getRoleConfig(project.role);
  const disc = roleMeta.discover;
  const theme = roleMeta.theme;

  const steps = STEP_IDS.map((id) => ({
    id,
    label: `Bagian ${id}`,
    shortTitle: disc.stepShortTitles[id],
  }));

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
      '[strategi yang Anda terapkan]';
    const problem =
      d.specificProblem.trim() ||
      d.triggerSituation.trim() ||
      '[tantangan atau masalah yang dihadapi]';
    const target =
      d.targetStudents.trim() ||
      d.benefitedStudents.trim() ||
      `sasaran ${project.subject} (${project.educationalLevel})`;

    const statement = disc.buildFocusStatement(strategy, problem, target);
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
        disc.buildFocusStatement(
          d.strategyAction.trim() || '...',
          d.specificProblem.trim() || '...',
          d.targetStudents.trim() || 'sasaran praktik'
        ),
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

  const exampleList = [
    roleMeta.example,
    ...ILLUSTRATION_EXAMPLES.filter((ex) => ex.title !== roleMeta.example.title),
  ];

  return (
    <div className="space-y-6">
      {/* Intro & Examples toggle */}
      <div className={`flex flex-wrap items-start justify-between gap-4 rounded-xl border p-6 transition-colors ${theme.heroBox}`}>
        <div className="max-w-2xl">
          <p className={`text-xs font-semibold ${theme.heroKicker}`}>
            Modul 01 · Identifikasi Praktik Baik ({roleMeta.label})
          </p>
          <h2 className={`mt-1 font-display text-xl font-bold ${theme.heroTitle}`}>
            {disc.introTitle}
          </h2>
          <p className={`mt-1.5 text-sm leading-relaxed ${theme.heroBody}`}>
            {disc.introDesc}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowExamples((v) => !v)}
          className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 ${theme.heroButtonSecondary}`}
        >
          <BookOpen className={`h-4 w-4 ${theme.heroButtonSecondaryIcon}`} />
          <span>{showExamples ? 'Tutup Contoh Ilustrasi' : 'Lihat Contoh Ilustrasi'}</span>
          {showExamples ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      {showExamples && (
        <div className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4EAF1] pb-3">
            <h3 className={`text-sm font-semibold ${theme.headingText}`}>
              Ilustrasi Contoh ({roleMeta.label} &amp; Lintas Jenjang)
            </h3>
            <span className="text-xs text-[#718096]">
              Catatan: Seluruh contoh berikut bersifat ilustrasi, bukan hasil penelitian nyata.
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {exampleList.map((ex, idx) => (
              <div
                key={ex.title}
                className={`rounded-lg border p-4 space-y-2 ${
                  idx === 0
                    ? theme.exampleHighlight
                    : 'border-[#E4EAF1] bg-[#F5F8FC]/60'
                }`}
              >
                <p className={`text-xs font-medium ${theme.accentText}`}>
                  {idx === 0 ? `Rekomendasi Peran ${roleMeta.label} · ` : ''}
                  {ex.level} · {ex.subject}
                </p>
                <p className={`text-sm font-semibold ${theme.headingText}`}>{ex.title}</p>
                <p className="text-xs leading-relaxed text-[#243447]">{ex.latarBelakang}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stepper tabs */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#E4EAF1] bg-white p-2">
        {steps.map((st) => {
          const active = activeStep === st.id;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setActiveStep(st.id)}
              className={`flex-1 min-w-[140px] rounded-lg px-3.5 py-2.5 text-left transition-colors ${
                active
                  ? theme.tabActive
                  : 'text-[#243447] hover:bg-[#F5F8FC]'
              }`}
            >
              <span
                className={`block text-[11px] font-medium ${
                  active ? 'text-white/80' : theme.accentText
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
                {disc.stepAHeading}
              </h3>
              <p className="mt-1 text-xs text-[#718096]">
                {disc.stepAHint}
              </p>
            </div>

            <div>
              <FieldLabel htmlFor="disc-a1" label={disc.qA1} />
              <TextArea
                id="disc-a1"
                rows={3}
                placeholder={disc.qA1Placeholder}
                value={d.proudExperience}
                onChange={(e) => updateDiscover({ proudExperience: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-a2" label={disc.qA2} />
              <TextArea
                id="disc-a2"
                rows={3}
                placeholder={disc.qA2Placeholder}
                value={d.triggerSituation}
                onChange={(e) => updateDiscover({ triggerSituation: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-a3" label={disc.qA3} />
              <TextArea
                id="disc-a3"
                rows={3}
                placeholder={disc.qA3Placeholder}
                value={d.implementedStrategy}
                onChange={(e) => updateDiscover({ implementedStrategy: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-a4" label={disc.qA4} />
              <TextArea
                id="disc-a4"
                rows={3}
                placeholder={disc.qA4Placeholder}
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
                {disc.stepBHeading}
              </h3>
              <p className="mt-1 text-xs text-[#718096]">
                {disc.stepBHint}
              </p>
            </div>

            <div>
              <FieldLabel htmlFor="disc-b1" label={disc.qB1} />
              <TextArea
                id="disc-b1"
                rows={3}
                placeholder={disc.qB1Placeholder}
                value={d.initialCondition}
                onChange={(e) => updateDiscover({ initialCondition: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-b2" label={disc.qB2} />
              <TextArea
                id="disc-b2"
                rows={3}
                placeholder={disc.qB2Placeholder}
                value={d.specificProblem}
                onChange={(e) => updateDiscover({ specificProblem: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-b3" label={disc.qB3} />
              <TextArea
                id="disc-b3"
                rows={3}
                placeholder={disc.qB3Placeholder}
                value={d.studentNeeds}
                onChange={(e) => updateDiscover({ studentNeeds: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-b4" label={disc.qB4} />
              <TextArea
                id="disc-b4"
                rows={3}
                placeholder={disc.qB4Placeholder}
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
                {disc.stepCHeading}
              </h3>
              <p className="mt-1 text-xs text-[#718096]">
                {disc.stepCHint}
              </p>
            </div>

            <div>
              <FieldLabel htmlFor="disc-c1" label={disc.qC1} />
              <TextArea
                id="disc-c1"
                rows={3}
                placeholder={disc.qC1Placeholder}
                value={d.strategyAction}
                onChange={(e) => updateDiscover({ strategyAction: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-c2" label={disc.qC2} />
              <TextArea
                id="disc-c2"
                rows={3}
                placeholder={disc.qC2Placeholder}
                value={d.strategyRationale}
                onChange={(e) => updateDiscover({ strategyRationale: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-c3" label={disc.qC3} />
              <TextArea
                id="disc-c3"
                rows={3}
                placeholder={disc.qC3Placeholder}
                value={d.strategySteps}
                onChange={(e) => updateDiscover({ strategySteps: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-c4" label={disc.qC4} />
              <TextArea
                id="disc-c4"
                rows={3}
                placeholder={disc.qC4Placeholder}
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
                {disc.stepDHeading}
              </h3>
              <p className="mt-1 text-xs text-[#718096]">
                {disc.stepDHint}
              </p>
            </div>

            <div>
              <FieldLabel htmlFor="disc-d1" label={disc.qD1} />
              <TextArea
                id="disc-d1"
                rows={3}
                placeholder={disc.qD1Placeholder}
                value={d.whatChanged}
                onChange={(e) => updateDiscover({ whatChanged: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel htmlFor="disc-d2" label={disc.qD2} />
              <TextArea
                id="disc-d2"
                rows={3}
                placeholder={disc.qD2Placeholder}
                value={d.benefitedStudents}
                onChange={(e) => updateDiscover({ benefitedStudents: e.target.value })}
              />
            </div>

            <div>
              <FieldLabel
                htmlFor="disc-d3"
                label={disc.qD3}
                hint={disc.qD3Hint}
              />
              <TextArea
                id="disc-d3"
                rows={3}
                placeholder={disc.qD3Placeholder}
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
                  placeholder={disc.titlePlaceholder}
                />
              </div>

              <div>
                <FieldLabel htmlFor="disc-subject" label={roleMeta.profileLabels.subjectLabel} />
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
                  label={disc.targetLabel}
                  hint={disc.targetHint}
                />
                <TextInput
                  id="disc-target"
                  value={d.targetStudents}
                  onChange={(e) => updateDiscover({ targetStudents: e.target.value })}
                  placeholder={disc.targetPlaceholder}
                />
              </div>
            </div>

            <div className={`rounded-xl border p-5 space-y-3 transition-colors ${theme.heroBox}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className={`text-sm font-semibold ${theme.heroTitle}`}>Pernyataan Fokus Praktik Baik</p>
                  <p className={`text-xs ${theme.heroBody}`}>
                    {disc.focusPattern}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={generateFocusStatement}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${theme.primaryBtn}`}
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
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium ${theme.heroButtonSecondary}`}
                >
                  <Plus className={`h-3.5 w-3.5 ${theme.heroButtonSecondaryIcon}`} />
                  <span>Simpan sebagai Kandidat Topik</span>
                </button>
                <span className={`text-xs ${theme.heroBody}`}>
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
              const idx = steps.findIndex((s) => s.id === activeStep);
              if (idx > 0) setActiveStep(steps[idx - 1].id);
            }}
            className="min-h-10 rounded-lg border border-[#E4EAF1] bg-white px-4 py-2 text-sm font-medium text-[#243447] hover:bg-[#F5F8FC] disabled:opacity-40"
          >
            Bagian Sebelumnya
          </button>

          {activeStep !== 'E' ? (
            <button
              type="button"
              onClick={() => {
                const idx = steps.findIndex((s) => s.id === activeStep);
                if (idx < steps.length - 1) setActiveStep(steps[idx + 1].id);
              }}
              className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-5 py-2 text-sm font-medium ${theme.primaryBtn}`}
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
