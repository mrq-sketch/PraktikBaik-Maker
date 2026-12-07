import React, { useState } from 'react';
import { BookOpen, HardDrive, ShieldCheck } from 'lucide-react';
import { EDUCATIONAL_LEVELS } from '../services/defaults';
import type { EducationalLevel, TeacherProfile } from '../types/praktika';
import { FieldLabel, TextInput } from './ui';

interface OnboardingFlowProps {
  onComplete: (
    profile: Omit<TeacherProfile, 'id' | 'createdAt' | 'updatedAt'>,
    initialProject?: { title: string; subject: string; educationalLevel: EducationalLevel }
  ) => Promise<void>;
  onRestoreBackup: (file: File) => Promise<void>;
}

export function OnboardingFlow({ onComplete, onRestoreBackup }: OnboardingFlowProps) {
  const [fullName, setFullName] = useState('');
  const [school, setSchool] = useState('');
  const [educationalLevel, setEducationalLevel] = useState<EducationalLevel>('SD / MI');
  const [subject, setSubject] = useState('');
  const [city, setCity] = useState('');
  const [province, setProvince] = useState('');
  const [email, setEmail] = useState('');
  const [cohort, setCohort] = useState('');
  const [firstTitle, setFirstTitle] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !school.trim() || !subject.trim() || !city.trim() || !province.trim()) {
      setError('Mohon lengkapi nama lengkap, sekolah, mata pelajaran, kota/kabupaten, dan provinsi.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await onComplete(
        {
          fullName: fullName.trim(),
          school: school.trim(),
          educationalLevel,
          subject: subject.trim(),
          city: city.trim(),
          province: province.trim(),
          email: email.trim() || undefined,
          cohort: cohort.trim() || undefined,
        },
        firstTitle.trim()
          ? {
              title: firstTitle.trim(),
              subject: subject.trim(),
              educationalLevel,
            }
          : undefined
      );
    } catch {
      setError(
        'Gagal menyimpan data ke penyimpanan peramban. Pastikan mode penjelajahan privat tidak memblokir penyimpanan lokal (IndexedDB).'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await onRestoreBackup(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen bg-[#76ABAE] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E4EAF1] bg-white px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#163A5F] text-white">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-xl font-bold tracking-tight text-[#163A5F]">
                PRAKTIKA
              </span>
              <p className="text-xs text-[#718096]">
                Pendamping Praktik Baik Guru · Temukan. Dokumentasikan. Refleksikan. Bagikan.
              </p>
            </div>
          </div>

          <label className="cursor-pointer rounded-lg border border-[#E4EAF1] bg-[#F5F8FC] px-4 py-2 text-sm font-medium text-[#163A5F] transition-colors hover:bg-[#E4EAF1]/70 whitespace-nowrap shrink-0">
            Pulihkan dari Cadangan JSON
            <input type="file" accept=".json,application/json" onChange={handleFileChange} className="hidden" />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#E4EAF1] bg-white p-6">
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#163A5F] text-balance">
                Selamat Datang di PRAKTIKA!
              </h1>
              <p className="mt-2 text-lg font-medium text-[#2878B5]">
                Pengalaman mengajar Anda di kelas layak untuk didokumentasikan.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#243447]">
                Platform pendamping digital bagi guru untuk mengidentifikasi, mendokumentasikan,
                merefleksikan, dan membagikan praktik baik pembelajaran secara sistematis dan reflektif.
              </p>
            </div>

            <div className="rounded-xl border border-[#E4EAF1] bg-white p-5 space-y-4">
              <h2 className="text-sm font-semibold text-[#163A5F]">Empat Langkah Perjalanan</h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-medium text-[#2878B5] tabular-nums">01</span>
                  <div>
                    <span className="font-medium text-[#243447]">Identifikasi</span>
                    <span className="text-[#718096]"> — Mengenali pengalaman kelas yang bermakna.</span>
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-medium text-[#2878B5] tabular-nums">02</span>
                  <div>
                    <span className="font-medium text-[#243447]">Dokumentasi</span>
                    <span className="text-[#718096]"> — Menyusun alur praktik baik dengan bukti nyata.</span>
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-medium text-[#258B70] tabular-nums">03</span>
                  <div>
                    <span className="font-medium text-[#243447]">Refleksi</span>
                    <span className="text-[#718096]"> — Mengulas keberhasilan, kendala, dan perbaikan.</span>
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-medium text-[#258B70] tabular-nums">04</span>
                  <div>
                    <span className="font-medium text-[#243447]">Berbagi</span>
                    <span className="text-[#718096]"> — Menyiapkan laporan PDF/DOCX untuk dibagikan.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#E4EAF1] bg-white p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#163A5F]">
                <ShieldCheck className="h-4 w-4 text-[#258B70]" />
                <span>Privasi &amp; Penyimpanan Lokal</span>
              </div>
              <p className="text-xs leading-relaxed text-[#718096]">
                Informasi dan proyek Anda disimpan secara lokal di perangkat ini. PRAKTIKA tidak
                mengunggah data Anda secara otomatis ke server pusat.
              </p>
              <div className="flex items-start gap-2 pt-1 text-xs leading-relaxed text-[#718096]">
                <HardDrive className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2878B5]" />
                <span>
                  Seluruh profil, dokumentasi, dan berkas bukti tersimpan di peramban perangkat ini.
                  Anda dapat membuat cadangan JSON kapan saja.
                </span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-xl border border-[#E4EAF1] bg-white p-6 sm:p-8 shadow-xs space-y-5"
          >
            <div>
              <h2 className="text-lg font-semibold text-[#163A5F]">Lengkapi Profil Pendidik</h2>
              <p className="mt-1 text-sm text-[#718096]">
                Informasi ini digunakan untuk mempersonalisasi ruang kerja dan kop dokumen laporan Anda.
                Dapat diubah kapan saja nanti.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-[#D9534F]/30 bg-[#D9534F]/10 px-4 py-3 text-sm text-[#D9534F]"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <FieldLabel htmlFor="onb-name" label="Nama Lengkap (beserta gelar jika perlu)" required />
                <TextInput
                  id="onb-name"
                  placeholder="Contoh: Siti Rahmawati, S.Pd."
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="sm:col-span-2">
                <FieldLabel htmlFor="onb-school" label="Sekolah / Satuan Pendidikan" required />
                <TextInput
                  id="onb-school"
                  placeholder="Contoh: SDN 04 Menteng / SMKN 2 Bandung"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                />
              </div>

              <div>
                <FieldLabel htmlFor="onb-level" label="Jenjang Pendidikan" required />
                <select
                  id="onb-level"
                  value={educationalLevel}
                  onChange={(e) => setEducationalLevel(e.target.value as EducationalLevel)}
                  className="w-full min-h-10 rounded-lg border border-[#B4C1CD] bg-[#CFD8E0] px-3.5 py-2 text-sm text-[#163A5F] focus:border-[#163A5F] focus:bg-[#DCE4EB] focus:outline-none focus:ring-2 focus:ring-[#163A5F]/15"
                >
                  {EDUCATIONAL_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <FieldLabel htmlFor="onb-subject" label="Mata Pelajaran / Bidang Ajar" required />
                <TextInput
                  id="onb-subject"
                  placeholder="Contoh: Guru Kelas IV / IPA / Bahasa Indonesia"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div>
                <FieldLabel htmlFor="onb-city" label="Kota / Kabupaten" required />
                <TextInput
                  id="onb-city"
                  placeholder="Contoh: Kota Yogyakarta"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>

              <div>
                <FieldLabel htmlFor="onb-province" label="Provinsi" required />
                <TextInput
                  id="onb-province"
                  placeholder="Contoh: DI Yogyakarta"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                />
              </div>
            </div>

            <div className="border-t border-[#E4EAF1] pt-4">
              <p className="mb-3 text-xs font-medium text-[#718096]">
                Kolom Opsional (Boleh dilewati dan diisi nanti)
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="onb-email" label="Alamat Email (Opsional)" />
                  <TextInput
                    id="onb-email"
                    type="email"
                    placeholder="nama@sekolah.sch.id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="onb-cohort" label="Angkatan / Kelompok Pelatihan (Opsional)" />
                  <TextInput
                    id="onb-cohort"
                    placeholder="Contoh: Angkatan 3 - Kelas B"
                    value={cohort}
                    onChange={(e) => setCohort(e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <FieldLabel
                    htmlFor="onb-title"
                    label="Judul Awal Praktik Baik (Opsional)"
                    hint="Anda juga dapat merumuskan judul nanti pada tahap Identifikasi."
                  />
                  <TextInput
                    id="onb-title"
                    placeholder="Contoh: Penggunaan Kartu Tanya Terbuka untuk Meningkatkan Diskusi IPA"
                    value={firstTitle}
                    onChange={(e) => setFirstTitle(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="min-h-11 rounded-lg bg-[#163A5F] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1e4d7d] disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2878B5]"
              >
                {submitting ? 'Menyiapkan Ruang Kerja...' : 'Masuk ke Ruang Kerja PRAKTIKA'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
