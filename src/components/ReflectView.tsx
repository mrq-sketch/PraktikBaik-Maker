import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, FilePlus2 } from 'lucide-react';
import { getRoleConfig } from '../services/roleConfig';
import type { ReflectionRecord, UserRole } from '../types/praktika';
import { FieldLabel, TextArea } from './ui';

interface ReflectViewProps {
  role?: UserRole;
  reflection: ReflectionRecord;
  onSaveReflection: (updated: ReflectionRecord) => void;
  onInsertToDocumentation: (selected: {
    insertHasil?: string;
    insertEvaluasi?: string;
  }) => Promise<void>;
  onProceedToShare: () => void;
}

export function ReflectView({
  role,
  reflection,
  onSaveReflection,
  onInsertToDocumentation,
  onProceedToShare,
}: ReflectViewProps) {
  const [includeSuccess, setIncludeSuccess] = useState(true);
  const [includeChallenge, setIncludeChallenge] = useState(true);
  const [includeImpact, setIncludeImpact] = useState(true);
  const [inserting, setInserting] = useState(false);

  const roleMeta = getRoleConfig(role);
  const refCopy = roleMeta.reflection;
  const theme = roleMeta.theme;

  const update = (patch: Partial<ReflectionRecord>) => {
    onSaveReflection({ ...reflection, ...patch });
  };

  const handleInsert = async () => {
    setInserting(true);
    try {
      const hasilParts: string[] = [];
      if (includeSuccess && reflection.positiveChanges.trim()) {
        hasilParts.push(`Perubahan positif yang teramati: ${reflection.positiveChanges.trim()}`);
      }
      if (includeImpact && reflection.studentImpact.trim()) {
        hasilParts.push(`Dampak utama yang teramati: ${reflection.studentImpact.trim()}`);
      }
      if (includeImpact && reflection.unexpectedOutcomes.trim()) {
        hasilParts.push(`Temuan tak terduga: ${reflection.unexpectedOutcomes.trim()}`);
      }

      const evalParts: string[] = [];
      if (includeChallenge && reflection.challengesEncountered.trim()) {
        evalParts.push(`Kendala di lapangan: ${reflection.challengesEncountered.trim()}`);
      }
      if (includeChallenge && reflection.wouldDoDifferently.trim()) {
        evalParts.push(`Pembelajaran / perbaikan: ${reflection.wouldDoDifferently.trim()}`);
      }

      await onInsertToDocumentation({
        insertHasil: hasilParts.join('\n\n') || undefined,
        insertEvaluasi: evalParts.join('\n\n') || undefined,
      });
    } finally {
      setInserting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className={`rounded-xl border p-6 transition-colors ${theme.heroBox}`}>
        <p className={`text-xs font-semibold ${theme.heroKicker}`}>
          Modul 04 · Kerangka APA? — LALU APA? — SELANJUTNYA? ({roleMeta.label})
        </p>
        <h2 className={`mt-1 font-display text-xl font-bold ${theme.heroTitle}`}>
          Studio Refleksi Praktik Baik
        </h2>
        <p className={`mt-1.5 max-w-3xl text-sm leading-relaxed ${theme.heroBody}`}>
          {refCopy.introDesc}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left: 5 Structured Sections */}
        <div className="lg:col-span-7 space-y-5">
          {/* Section A */}
          <section className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-4">
            <div className="border-b border-[#E4EAF1] pb-3">
              <p className="text-xs font-medium text-[#2878B5]">APA? · Bagian A</p>
              <h3 className="text-base font-semibold text-[#163A5F]">Keberhasilan</h3>
            </div>
            <div>
              <FieldLabel htmlFor="ref-a1" label={refCopy.a1} />
              <TextArea
                id="ref-a1"
                rows={2}
                value={reflection.whatWorkedWell}
                onChange={(e) => update({ whatWorkedWell: e.target.value })}
                placeholder={refCopy.a1Ph}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-a2" label={refCopy.a2} />
              <TextArea
                id="ref-a2"
                rows={2}
                value={reflection.effectiveActivities}
                onChange={(e) => update({ effectiveActivities: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-a3" label={refCopy.a3} />
              <TextArea
                id="ref-a3"
                rows={2}
                value={reflection.positiveChanges}
                onChange={(e) => update({ positiveChanges: e.target.value })}
              />
            </div>
          </section>

          {/* Section B */}
          <section className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-4">
            <div className="border-b border-[#E4EAF1] pb-3">
              <p className="text-xs font-medium text-[#2878B5]">APA? · Bagian B</p>
              <h3 className="text-base font-semibold text-[#163A5F]">Kendala &amp; Tantangan</h3>
            </div>
            <div>
              <FieldLabel htmlFor="ref-b1" label={refCopy.b1} />
              <TextArea
                id="ref-b1"
                rows={2}
                value={reflection.challengesEncountered}
                onChange={(e) => update({ challengesEncountered: e.target.value })}
                placeholder={refCopy.b1Ph}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-b2" label={refCopy.b2} />
              <TextArea
                id="ref-b2"
                rows={2}
                value={reflection.partsNotAsExpected}
                onChange={(e) => update({ partsNotAsExpected: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-b3" label={refCopy.b3} />
              <TextArea
                id="ref-b3"
                rows={2}
                value={reflection.contributingFactors}
                onChange={(e) => update({ contributingFactors: e.target.value })}
              />
            </div>
          </section>

          {/* Section C */}
          <section className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-4">
            <div className="border-b border-[#E4EAF1] pb-3">
              <p className="text-xs font-medium text-[#258B70]">LALU APA? · Bagian C</p>
              <h3 className="text-base font-semibold text-[#163A5F]">Dampak</h3>
            </div>
            <div>
              <FieldLabel htmlFor="ref-c1" label={refCopy.c1} />
              <TextArea
                id="ref-c1"
                rows={2}
                value={reflection.studentImpact}
                onChange={(e) => update({ studentImpact: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-c2" label={refCopy.c2} />
              <TextArea
                id="ref-c2"
                rows={2}
                value={reflection.supportingEvidenceNote}
                onChange={(e) => update({ supportingEvidenceNote: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-c3" label={refCopy.c3} />
              <TextArea
                id="ref-c3"
                rows={2}
                value={reflection.unexpectedOutcomes}
                onChange={(e) => update({ unexpectedOutcomes: e.target.value })}
              />
            </div>
          </section>

          {/* Section D */}
          <section className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-4">
            <div className="border-b border-[#E4EAF1] pb-3">
              <p className="text-xs font-medium text-[#258B70]">LALU APA? · Bagian D</p>
              <h3 className="text-base font-semibold text-[#163A5F]">
                Pembelajaran {roleMeta.label}
              </h3>
            </div>
            <div>
              <FieldLabel htmlFor="ref-d1" label={refCopy.d1} />
              <TextArea
                id="ref-d1"
                rows={2}
                value={reflection.keyLessons}
                onChange={(e) => update({ keyLessons: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-d2" label={refCopy.d2} />
              <TextArea
                id="ref-d2"
                rows={2}
                value={reflection.wouldDoDifferently}
                onChange={(e) => update({ wouldDoDifferently: e.target.value })}
              />
            </div>
          </section>

          {/* Section E */}
          <section className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-4">
            <div className="border-b border-[#E4EAF1] pb-3">
              <p className="text-xs font-medium text-[#163A5F]">SELANJUTNYA? · Bagian E</p>
              <h3 className="text-base font-semibold text-[#163A5F]">Rencana Perbaikan</h3>
            </div>
            <div>
              <FieldLabel htmlFor="ref-e1" label={refCopy.e1} />
              <TextArea
                id="ref-e1"
                rows={2}
                value={reflection.willImprove}
                onChange={(e) => update({ willImprove: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-e2" label={refCopy.e2} />
              <TextArea
                id="ref-e2"
                rows={2}
                value={reflection.willMaintain}
                onChange={(e) => update({ willMaintain: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-e3" label={refCopy.e3} />
              <TextArea
                id="ref-e3"
                rows={2}
                value={reflection.willDevelopFurther}
                onChange={(e) => update({ willDevelopFurther: e.target.value })}
              />
            </div>
          </section>
        </div>

        {/* Right: Integrated Reflection Summary & Insert to Document */}
        <aside className="lg:col-span-5 space-y-5 lg:sticky lg:top-20">
          <div className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-4">
            <h3 className={`text-base font-semibold ${theme.headingText}`}>
              Ringkasan Refleksi Terintegrasi
            </h3>
            <div className={`space-y-3 text-xs leading-relaxed ${theme.heroTitle}`}>
              <div className={`rounded-lg border p-3.5 ${theme.softBox}`}>
                <p className={`font-semibold ${theme.heroTitle}`}>APA? (Apa yang Terjadi)</p>
                <p className="mt-1">
                  {reflection.whatWorkedWell ||
                    reflection.challengesEncountered || (
                      <span className={`italic ${theme.heroBody}`}>
                        Isi Bagian A &amp; B untuk melihat ringkasan keberhasilan dan kendala.
                      </span>
                    )}
                </p>
              </div>
              <div className={`rounded-lg border p-3.5 ${theme.softBox}`}>
                <p className={`font-semibold ${theme.heroTitle}`}>LALU APA? (Makna &amp; Dampak)</p>
                <p className="mt-1">
                  {reflection.keyLessons ||
                    reflection.studentImpact || (
                      <span className={`italic ${theme.heroBody}`}>
                        Isi Bagian C &amp; D untuk merangkum dampak dan pembelajaran utama.
                      </span>
                    )}
                </p>
              </div>
              <div className={`rounded-lg border p-3.5 ${theme.softBox}`}>
                <p className={`font-semibold ${theme.heroTitle}`}>SELANJUTNYA? (Tindak Lanjut)</p>
                <p className="mt-1">
                  {reflection.willImprove ||
                    reflection.willMaintain || (
                      <span className={`italic ${theme.heroBody}`}>
                        Isi Bagian E untuk menetapkan rencana perbaikan ke depan.
                      </span>
                    )}
                </p>
              </div>
            </div>

            <div className="border-t border-[#E4EAF1] pt-4 space-y-3">
              <p className="text-xs font-semibold text-[#163A5F]">
                Sisipkan Catatan Refleksi ke Dokumen
              </p>
              <div className="space-y-1.5 text-xs text-[#243447]">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSuccess}
                    onChange={(e) => setIncludeSuccess(e.target.checked)}
                    className="h-4 w-4 rounded"
                  />
                  <span>Perubahan positif &rarr; Hasil dan Dampak</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeImpact}
                    onChange={(e) => setIncludeImpact(e.target.checked)}
                    className="h-4 w-4 rounded"
                  />
                  <span>Dampak siswa &amp; temuan tak terduga &rarr; Hasil dan Dampak</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeChallenge}
                    onChange={(e) => setIncludeChallenge(e.target.checked)}
                    className="h-4 w-4 rounded"
                  />
                  <span>Kendala &amp; pembelajaran perbaikan &rarr; Evaluasi Pelaksanaan</span>
                </label>
              </div>

              <button
                type="button"
                disabled={inserting}
                onClick={handleInsert}
                className={`flex w-full min-h-10 items-center justify-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors disabled:opacity-50 ${theme.accentOutlineBtn}`}
              >
                <FilePlus2 className="h-4 w-4" />
                <span>{inserting ? 'Menyisipkan...' : 'Sisipkan Refleksi Terpilih ke Dokumen'}</span>
              </button>

              {reflection.insertedToDocAt && (
                <p className="flex items-center gap-1.5 text-xs text-[#258B70]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Terakhir disisipkan ke dokumentasi.</span>
                </p>
              )}
            </div>

            <div className="border-t border-[#E4EAF1] pt-4">
              <button
                type="button"
                onClick={onProceedToShare}
                className={`flex w-full min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium ${theme.primaryBtn}`}
              >
                <span>Lanjut ke Studio Berbagi</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
