import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { EDUCATIONAL_LEVELS } from '../services/defaults';
import type { EducationalLevel, TeacherProfile } from '../types/praktika';
import { FieldLabel, TextInput } from './ui';

interface ProfileModalProps {
  open: boolean;
  profile: TeacherProfile;
  onClose: () => void;
  onSave: (updates: Omit<TeacherProfile, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
}

export function ProfileModal({ open, profile, onClose, onSave }: ProfileModalProps) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [school, setSchool] = useState(profile.school);
  const [educationalLevel, setEducationalLevel] = useState<EducationalLevel>(profile.educationalLevel);
  const [subject, setSubject] = useState(profile.subject);
  const [city, setCity] = useState(profile.city);
  const [province, setProvince] = useState(profile.province);
  const [email, setEmail] = useState(profile.email || '');
  const [cohort, setCohort] = useState(profile.cohort || '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setFullName(profile.fullName);
      setSchool(profile.school);
      setEducationalLevel(profile.educationalLevel);
      setSubject(profile.subject);
      setCity(profile.city);
      setProvince(profile.province);
      setEmail(profile.email || '');
      setCohort(profile.cohort || '');
    }
  }, [open, profile]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !school.trim() || !subject.trim()) return;
    setSaving(true);
    try {
      await onSave({
        fullName: fullName.trim(),
        school: school.trim(),
        educationalLevel,
        subject: subject.trim(),
        city: city.trim(),
        province: province.trim(),
        email: email.trim() || undefined,
        cohort: cohort.trim() || undefined,
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#163A5F]/40 p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-[#E4EAF1] bg-white p-6 shadow-xl space-y-4"
      >
        <div className="flex items-center justify-between border-b border-[#E4EAF1] pb-3">
          <h2 id="profile-modal-title" className="text-lg font-semibold text-[#163A5F]">
            Ubah Profil Guru
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="rounded-lg p-1.5 text-[#718096] hover:bg-[#F5F8FC] hover:text-[#243447]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <FieldLabel htmlFor="prof-name" label="Nama Lengkap" required />
            <TextInput
              id="prof-name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <FieldLabel htmlFor="prof-school" label="Sekolah / Institusi" required />
            <TextInput
              id="prof-school"
              required
              value={school}
              onChange={(e) => setSchool(e.target.value)}
            />
          </div>
          <div>
            <FieldLabel htmlFor="prof-level" label="Jenjang Pendidikan" required />
            <select
              id="prof-level"
              value={educationalLevel}
              onChange={(e) => setEducationalLevel(e.target.value as EducationalLevel)}
              className="w-full min-h-10 rounded-lg border border-[#B4C1CD] bg-[#CFD8E0] px-3.5 py-2 text-sm text-[#163A5F] focus:border-[#163A5F] focus:bg-[#DCE4EB] focus:outline-none"
            >
              {EDUCATIONAL_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>
          <div>
            <FieldLabel htmlFor="prof-subject" label="Mata Pelajaran / Bidang" required />
            <TextInput
              id="prof-subject"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>
          <div>
            <FieldLabel htmlFor="prof-city" label="Kota / Kabupaten" />
            <TextInput id="prof-city" value={city} onChange={(e) => setCity(e.target.value)} />
          </div>
          <div>
            <FieldLabel htmlFor="prof-prov" label="Provinsi" />
            <TextInput
              id="prof-prov"
              value={province}
              onChange={(e) => setProvince(e.target.value)}
            />
          </div>
          <div>
            <FieldLabel htmlFor="prof-email" label="Email (Opsional)" />
            <TextInput
              id="prof-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <FieldLabel htmlFor="prof-cohort" label="Angkatan Pelatihan (Opsional)" />
            <TextInput id="prof-cohort" value={cohort} onChange={(e) => setCohort(e.target.value)} />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-[#E4EAF1] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-10 rounded-lg border border-[#E4EAF1] bg-white px-4 py-2 text-sm font-medium text-[#243447] hover:bg-[#F5F8FC]"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={saving}
            className="min-h-10 rounded-lg bg-[#163A5F] px-5 py-2 text-sm font-medium text-white hover:bg-[#1e4b7a] disabled:opacity-60"
          >
            {saving ? 'Menyimpan...' : 'Simpan Profil'}
          </button>
        </div>
      </form>
    </div>
  );
}
