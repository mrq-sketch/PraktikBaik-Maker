import React, { useState } from 'react';
import {
  BookOpenCheck,
  Building2,
  GraduationCap,
  HardDrive,
  Mail,
  MessageCircle,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { EDUCATIONAL_LEVELS } from '../services/defaults';
import { USER_ROLES, getRoleConfig } from '../services/roleConfig';
import type { EducationalLevel, TeacherProfile, UserRole } from '../types/praktika';
import { FieldLabel, TextInput } from './ui';

interface OnboardingFlowProps {
  onComplete: (
    profile: Omit<TeacherProfile, 'id' | 'createdAt' | 'updatedAt'>,
    initialProject?: { title: string; subject: string; educationalLevel: EducationalLevel }
  ) => Promise<void>;
  onRestoreBackup: (file: File) => Promise<void>;
}

const ROLE_ICONS: Record<UserRole, React.ComponentType<{ className?: string }>> = {
  guru: GraduationCap,
  kepala_sekolah: Building2,
  mahasiswa: BookOpenCheck,
};

export function OnboardingFlow({ onComplete, onRestoreBackup }: OnboardingFlowProps) {
  const [role, setRole] = useState<UserRole>('guru');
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
  const [devModalOpen, setDevModalOpen] = useState(false);

  const roleMeta = getRoleConfig(role);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !school.trim() || !subject.trim() || !city.trim() || !province.trim()) {
      setError(
        `Mohon lengkapi nama lengkap, ${roleMeta.profileLabels.schoolLabel.toLowerCase()}, ${roleMeta.profileLabels.subjectLabel.toLowerCase()}, kota/kabupaten, dan provinsi.`
      );
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await onComplete(
        {
          role,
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
    <div className="min-h-screen bg-[#163A5F] px-4 py-6 sm:px-6 lg:flex lg:items-center lg:justify-center lg:py-8">
      <div className="mx-auto w-full max-w-[1180px] lg:aspect-video lg:flex lg:flex-col lg:justify-center gap-4 space-y-4 lg:space-y-0">
        {/* 1. Judul Utama */}
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#3B6EA0]/50 bg-[#204E7D] px-5 py-3.5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-0.5 shadow-xs shrink-0 overflow-hidden">
              <img
                src="/assets/aistudio/Open_Book_with_Teal_Sparkle_c3e9d654.png"
                alt="Ikon Logo PRAKTIKA"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                PRAKTIKA
              </span>
              <p className="text-xs text-[#CFE5F7]">
                Pendamping Praktik Baik Pendidikan · Temukan. Dokumentasikan. Refleksikan. Bagikan.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setDevModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#8BB8DC]/70 bg-[#163A5F] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#102C48] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
            >
              <UserCheck className="h-4 w-4 text-[#A9CEEA]" />
              <span>Profil Pengembang</span>
            </button>

            <label className="cursor-pointer rounded-lg border border-[#8BB8DC] bg-[#A9CEEA] px-4 py-2 text-xs sm:text-sm font-semibold text-[#163A5F] transition-colors hover:bg-[#BFDDF3] whitespace-nowrap shrink-0">
              Pulihkan dari Cadangan JSON
              <input type="file" accept=".json,application/json" onChange={handleFileChange} className="hidden" />
            </label>
          </div>
        </header>

        {/* Main 16:9 Two-Column Workspace */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-stretch">
          {/* Left Column: Cover Logo + Pilih Peran + Ucapan Selamat Datang & Privasi-Penyimpanan */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <section className="flex-1 flex flex-col overflow-hidden rounded-xl border border-[#8BB8DC] bg-[#A9CEEA] shadow-sm">
              <div className="flex items-center justify-center border-b border-[#8BB8DC]/60 bg-[#09315B] px-5 py-3.5">
                <img
                  src="/assets/aistudio/Praktika_Book_and_Sparkle_Logo_f5369a13.png"
                  alt="Logo PRAKTIKA"
                  className="h-12 w-auto max-w-full object-contain"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1E4976]">
                    Ruang Kerja Pendidik
                  </p>
                  <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#163A5F] text-balance">
                    Selamat Datang di PRAKTIKA!
                  </h1>
                  <p className="mt-2 text-sm leading-relaxed text-[#134A7C] font-medium">
                    {roleMeta.tagline}
                  </p>
                </div>

                {/* Pilihan Status / Peran Pengguna */}
                <div className="space-y-2 border-t border-[#163A5F]/15 pt-3.5">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#163A5F]">
                    Pilih Status / Peran Anda:
                  </p>
                  <div className="grid grid-cols-1 gap-2" role="radiogroup" aria-label="Pilih status pengguna">
                    {USER_ROLES.map((item) => {
                      const Icon = ROLE_ICONS[item.id];
                      const active = role === item.id;
                      const itemTheme = getRoleConfig(item.id).theme;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => {
                            setRole(item.id);
                            setError('');
                          }}
                          className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#163A5F] ${
                            active
                              ? `border-transparent ${itemTheme.sidebarBg} text-white shadow-xs`
                              : 'border-[#7BAAD0] bg-white/85 text-[#163A5F] hover:bg-white'
                          }`}
                        >
                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
                              active ? itemTheme.sidebarActiveNav : 'bg-[#D7EAF8] text-[#163A5F]'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className={`h-2 w-2 rounded-full ${active ? 'bg-white' : itemTheme.roleDot}`} />
                              <p className="text-sm font-bold leading-tight">{item.label}</p>
                            </div>
                            <p
                              className={`text-[11px] leading-snug ${
                                active ? 'text-white/85' : 'text-[#244A6E]'
                              }`}
                            >
                              {item.badgeDesc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-xl border border-[#3B6EA0]/60 bg-[#204E7D] p-4 sm:p-5 space-y-2 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <ShieldCheck className="h-4 w-4 text-[#A9CEEA] shrink-0" />
                <span>Privasi &amp; Penyimpanan Lokal</span>
              </div>
              <p className="text-xs leading-relaxed text-[#D8EAFA]">
                Informasi dan proyek Anda disimpan secara lokal di perangkat ini. PRAKTIKA tidak
                mengunggah data Anda secara otomatis ke server pusat.
              </p>
              <div className="flex items-start gap-2 pt-0.5 text-xs leading-relaxed text-[#BFDDF3]">
                <HardDrive className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A9CEEA]" />
                <span>
                  Struktur dokumentasi otomatis menyesuaikan peran <strong>{roleMeta.label}</strong>{' '}
                  dan dapat dicadangkan ke JSON kapan saja.
                </span>
              </div>
            </section>
          </div>

          {/* Right Column: Identitas Profil */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-xl border border-[#9EC3E2] bg-[#E8F2FA] p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-3.5"
          >
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#BFD8ED] pb-2.5">
                <div>
                  <h2 className="text-lg font-bold text-[#163A5F]">
                    {roleMeta.profileLabels.formTitle}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#244A6E]">
                    Digunakan untuk mempersonalisasi struktur praktik baik dan kop laporan Anda.
                  </p>
                </div>
                <span className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${roleMeta.theme.sidebarBg} text-white`}>
                  Mode: {roleMeta.label}
                </span>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-[#D9534F]/40 bg-[#FFF5F5] px-4 py-2.5 text-xs font-medium text-[#B53733]"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="onb-name" label="Nama Lengkap & Gelar" required />
                  <TextInput
                    id="onb-name"
                    placeholder="Contoh: Siti Rahmawati, S.Pd."
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                <div>
                  <FieldLabel
                    htmlFor="onb-school"
                    label={roleMeta.profileLabels.schoolLabel}
                    required
                  />
                  <TextInput
                    id="onb-school"
                    placeholder={roleMeta.profileLabels.schoolPlaceholder}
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
                    className="w-full min-h-10 rounded-lg border border-[#9FB6CA] bg-[#CFD8E0] px-3.5 py-2 text-sm text-[#163A5F] focus:border-[#163A5F] focus:bg-[#DCE4EB] focus:outline-none focus:ring-2 focus:ring-[#163A5F]/15"
                  >
                    {EDUCATIONAL_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <FieldLabel
                    htmlFor="onb-subject"
                    label={roleMeta.profileLabels.subjectLabel}
                    required
                  />
                  <TextInput
                    id="onb-subject"
                    placeholder={roleMeta.profileLabels.subjectPlaceholder}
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

              <div className="border-t border-[#BFD8ED] pt-3">
                <p className="mb-2 text-xs font-semibold text-[#1E4976]">
                  Kolom Opsional (Boleh dilewati dan diisi nanti)
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                    <FieldLabel
                      htmlFor="onb-cohort"
                      label={roleMeta.profileLabels.cohortLabel}
                    />
                    <TextInput
                      id="onb-cohort"
                      placeholder={roleMeta.profileLabels.cohortPlaceholder}
                      value={cohort}
                      onChange={(e) => setCohort(e.target.value)}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <FieldLabel
                      htmlFor="onb-title"
                      label="Judul Awal Praktik Baik (Opsional)"
                      hint="Dapat dirumuskan nanti pada tahap Identifikasi."
                    />
                    <TextInput
                      id="onb-title"
                      placeholder={roleMeta.profileLabels.firstTitlePlaceholder}
                      value={firstTitle}
                      onChange={(e) => setFirstTitle(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end border-t border-[#BFD8ED] pt-3">
              <button
                type="submit"
                disabled={submitting}
                className={`min-h-10 rounded-lg px-6 py-2 text-sm font-semibold transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2878B5] ${roleMeta.theme.primaryBtn}`}
              >
                {submitting
                  ? 'Menyiapkan Ruang Kerja...'
                  : `Masuk sebagai ${roleMeta.label}`}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Modal Profil Pengembang */}
      {devModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091E34]/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dev-profile-title"
          onClick={() => setDevModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-[#8BB8DC] bg-[#E8F2FA] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#BFD8ED] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#163A5F] text-white shrink-0">
                  <UserCheck className="h-4 w-4 text-[#A9CEEA]" />
                </div>
                <div>
                  <h2 id="dev-profile-title" className="text-base font-bold text-[#163A5F]">
                    Profil Pengembang
                  </h2>
                  <p className="text-xs text-[#244A6E]">PRAKTIKA — Pendamping Praktik Baik Guru</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDevModalOpen(false)}
                aria-label="Tutup profil pengembang"
                className="rounded-lg p-1.5 text-[#163A5F]/70 hover:bg-[#A9CEEA]/50 hover:text-[#163A5F]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="rounded-lg border border-[#9EC3E2] bg-[#A9CEEA]/60 p-3.5">
                <p className="text-xs font-medium text-[#1E4976]">Nama Pengembang</p>
                <p className="mt-0.5 font-bold text-[#163A5F]">Qurrota A&apos;yun, M.Pd.</p>
              </div>

              <div className="rounded-lg border border-[#BFD8ED] bg-white p-3.5 flex items-start gap-2.5">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2878B5]" />
                <div>
                  <p className="text-xs font-medium text-[#4A5E73]">Instansi</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#163A5F]">
                    SMP Pribadi Premiere, Kota Depok, Jawa Barat
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-[#BFD8ED] bg-white p-3.5 flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2878B5]" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#4A5E73]">Email</p>
                  <a
                    href="mailto:mrq@pribadipremiere.sch.id"
                    className="mt-0.5 block truncate text-sm font-semibold text-[#2878B5] hover:underline"
                  >
                    mrq@pribadipremiere.sch.id
                  </a>
                </div>
              </div>

              <div className="rounded-lg border border-[#BFD8ED] bg-white p-3.5 flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#258B70]" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[#4A5E73]">Kontak WhatsApp</p>
                  <a
                    href="https://wa.me/628991636570"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-[#258B70] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1f765f]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>wa.me/628991636570</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t border-[#BFD8ED] pt-3">
              <button
                type="button"
                onClick={() => setDevModalOpen(false)}
                className="min-h-9 rounded-lg bg-[#163A5F] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1e4d7d]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
