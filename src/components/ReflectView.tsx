import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, FilePlus2 } from 'lucide-react';
import type { ReflectionRecord } from '../types/praktika';
import { FieldLabel, TextArea } from './ui';

interface ReflectViewProps {
  reflection: ReflectionRecord;
  onSaveReflection: (updated: ReflectionRecord) => void;
  onInsertToDocumentation: (selected: {
    insertHasil?: string;
    insertEvaluasi?: string;
  }) => Promise<void>;
  onProceedToShare: () => void;
}

export function ReflectView({
  reflection,
  onSaveReflection,
  onInsertToDocumentation,
  onProceedToShare,
}: ReflectViewProps) {
  const [includeSuccess, setIncludeSuccess] = useState(true);
  const [includeChallenge, setIncludeChallenge] = useState(true);
  const [includeImpact, setIncludeImpact] = useState(true);
  const [inserting, setInserting] = useState(false);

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
        hasilParts.push(`Dampak bagi peserta didik: ${reflection.studentImpact.trim()}`);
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
      <div className="rounded-xl border border-[#8BB8DC] bg-[#A9CEEA] p-6">
        <p className="text-xs font-semibold text-[#163A5F]">
          Modul 04 · Hari 3 Pelatihan · Kerangka APA? — LALU APA? — SELANJUTNYA?
        </p>
        <h2 className="mt-1 font-display text-xl font-bold text-[#163A5F]">
          Studio Refleksi Pembelajaran
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#1E3A54]">
          Refleksi yang jujur tidak hanya menampilkan hal yang berhasil, tetapi juga menelaah
          kendala dan pelajaran yang muncul agar praktik baik terus berkembang.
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
              <FieldLabel htmlFor="ref-a1" label="Apa yang berjalan dengan baik?" />
              <TextArea
                id="ref-a1"
                rows={2}
                value={reflection.whatWorkedWell}
                onChange={(e) => update({ whatWorkedWell: e.target.value })}
                placeholder="Ceritakan momen atau tahapan yang berjalan efektif di kelas..."
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-a2" label="Aktivitas mana yang paling efektif bagi siswa?" />
              <TextArea
                id="ref-a2"
                rows={2}
                value={reflection.effectiveActivities}
                onChange={(e) => update({ effectiveActivities: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-a3" label="Perubahan positif apa yang Anda amati?" />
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
              <FieldLabel htmlFor="ref-b1" label="Kendala apa yang Anda hadapi saat pelaksanaan?" />
              <TextArea
                id="ref-b1"
                rows={2}
                value={reflection.challengesEncountered}
                onChange={(e) => update({ challengesEncountered: e.target.value })}
                placeholder="Misalnya keterbatasan waktu, perbedaan kesiapan siswa, atau manajemen kelompok..."
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-b2" label="Bagian mana yang tidak berjalan sesuai rencana?" />
              <TextArea
                id="ref-b2"
                rows={2}
                value={reflection.partsNotAsExpected}
                onChange={(e) => update({ partsNotAsExpected: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-b3" label="Faktor apa saja yang memengaruhi munculnya kendala tersebut?" />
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
              <FieldLabel htmlFor="ref-c1" label="Apa yang berubah bagi peserta didik?" />
              <TextArea
                id="ref-c1"
                rows={2}
                value={reflection.studentImpact}
                onChange={(e) => update({ studentImpact: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-c2" label="Bukti apa yang mendukung pengamatan ini?" />
              <TextArea
                id="ref-c2"
                rows={2}
                value={reflection.supportingEvidenceNote}
                onChange={(e) => update({ supportingEvidenceNote: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-c3" label="Apakah ada hasil atau respons yang tidak terduga?" />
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
              <h3 className="text-base font-semibold text-[#163A5F]">Pembelajaran Guru</h3>
            </div>
            <div>
              <FieldLabel htmlFor="ref-d1" label="Pelajaran terpenting apa yang Anda peroleh?" />
              <TextArea
                id="ref-d1"
                rows={2}
                value={reflection.keyLessons}
                onChange={(e) => update({ keyLessons: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel
                htmlFor="ref-d2"
                label="Jika mengulang praktik ini lagi, apa yang akan Anda lakukan secara berbeda?"
              />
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
              <FieldLabel htmlFor="ref-e1" label="Apa yang akan Anda perbaiki?" />
              <TextArea
                id="ref-e1"
                rows={2}
                value={reflection.willImprove}
                onChange={(e) => update({ willImprove: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-e2" label="Apa yang akan tetap Anda pertahankan?" />
              <TextArea
                id="ref-e2"
                rows={2}
                value={reflection.willMaintain}
                onChange={(e) => update({ willMaintain: e.target.value })}
              />
            </div>
            <div>
              <FieldLabel htmlFor="ref-e3" label="Bagaimana Anda akan mengembangkan praktik ini lebih lanjut?" />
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
            <h3 className="text-base font-semibold text-[#163A5F]">
              Ringkasan Refleksi Terintegrasi
            </h3>
            <div className="space-y-3 text-xs leading-relaxed text-[#163A5F]">
              <div className="rounded-lg bg-[#A9CEEA]/55 border border-[#8BB8DC]/60 p-3.5">
                <p className="font-semibold text-[#163A5F]">APA? (Apa yang Terjadi)</p>
                <p className="mt-1">
                  {reflection.whatWorkedWell ||
                    reflection.challengesEncountered || (
                      <span className="italic text-[#1E3A54]">
                        Isi Bagian A &amp; B untuk melihat ringkasan keberhasilan dan kendala.
                      </span>
                    )}
                </p>
              </div>
              <div className="rounded-lg bg-[#A9CEEA]/55 border border-[#8BB8DC]/60 p-3.5">
                <p className="font-semibold text-[#163A5F]">LALU APA? (Makna &amp; Dampak)</p>
                <p className="mt-1">
                  {reflection.keyLessons ||
                    reflection.studentImpact || (
                      <span className="italic text-[#1E3A54]">
                        Isi Bagian C &amp; D untuk merangkum dampak dan pembelajaran utama.
                      </span>
                    )}
                </p>
              </div>
              <div className="rounded-lg bg-[#A9CEEA]/55 border border-[#8BB8DC]/60 p-3.5">
                <p className="font-semibold text-[#163A5F]">SELANJUTNYA? (Tindak Lanjut)</p>
                <p className="mt-1">
                  {reflection.willImprove ||
                    reflection.willMaintain || (
                      <span className="italic text-[#1E3A54]">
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
                className="flex w-full min-h-10 items-center justify-center gap-2 rounded-lg border border-[#2878B5] bg-white px-4 py-2 text-xs font-semibold text-[#2878B5] transition-colors hover:bg-[#2878B5]/5 disabled:opacity-50"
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
                className="flex w-full min-h-10 items-center justify-center gap-2 rounded-lg bg-[#163A5F] px-4 py-2 text-sm font-medium text-white hover:bg-[#1e4d7d]"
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
