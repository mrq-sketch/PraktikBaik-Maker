import type {
  AppSettings,
  BuktiPendukungContent,
  DiscoverData,
  DocumentationContentMap,
  DocumentationSectionKey,
  DocumentationSectionRecord,
  EducationalLevel,
  EvidenceCategory,
  HasilDampakContent,
  LatarBelakangContent,
  PracticeProject,
  ProsesPelaksanaanContent,
  ReflectionRecord,
  RelatedComponent,
  TujuanContent,
  UserRole,
} from '../types/praktika';

export const EDUCATIONAL_LEVELS: EducationalLevel[] = [
  'PAUD / TK',
  'SD / MI',
  'SMP / MTs',
  'SMA / MA',
  'SMK / MAK',
  'SLB',
  'Lainnya',
];

export const EVIDENCE_CATEGORIES: Array<{
  value: EvidenceCategory;
  label: string;
  description: string;
}> = [
  {
    value: 'initial_conditions',
    label: 'Bukti Kondisi Awal',
    description: 'Catatan diagnostik, hasil asesmen awal, atau pengamatan situasi awal kelas.',
  },
  {
    value: 'implementation',
    label: 'Bukti Pelaksanaan',
    description: 'Foto kegiatan belajar, RPP/modul ajar, LKPD, atau catatan proses pembelajaran.',
  },
  {
    value: 'student_work',
    label: 'Bukti Karya Siswa',
    description: 'Hasil tugas, proyek, catatan refleksi, atau produk belajar peserta didik.',
  },
  {
    value: 'learning_outcomes',
    label: 'Bukti Hasil Belajar',
    description: 'Rekap nilai, rubrik capaian, atau perbandingan perkembangan belajar.',
  },
  {
    value: 'reflection',
    label: 'Bukti Refleksi',
    description: 'Catatan jurnal guru, umpan balik siswa, atau catatan diskusi rekan sejawat.',
  },
];

export const RELATED_COMPONENTS: Array<{ value: RelatedComponent; label: string }> = [
  { value: 'latarBelakang', label: '1. Latar Belakang' },
  { value: 'tujuan', label: '2. Tujuan' },
  { value: 'prosesPelaksanaan', label: '3. Proses Pelaksanaan' },
  { value: 'hasilDampak', label: '4. Hasil dan Dampak' },
  { value: 'umum', label: 'Umum / Lintas Komponen' },
];

export const DOCUMENTATION_SECTION_META: Record<
  DocumentationSectionKey,
  { number: string; title: string; subtitle: string }
> = {
  latarBelakang: {
    number: '01',
    title: 'Latar Belakang Praktik Baik',
    subtitle: 'Menggambarkan konteks awal kelas, masalah nyata peserta didik, dan alasan perubahan.',
  },
  tujuan: {
    number: '02',
    title: 'Tujuan Praktik Baik',
    subtitle: 'Merumuskan sasaran spesifik dan terukur yang ingin dicapai bersama peserta didik.',
  },
  prosesPelaksanaan: {
    number: '03',
    title: 'Proses Pelaksanaan',
    subtitle: 'Menceritakan persiapan, langkah pembelajaran, dan penyesuaian secara runtut.',
  },
  hasilDampak: {
    number: '04',
    title: 'Hasil dan Dampak',
    subtitle: 'Menyajikan perubahan berbasis bukti dan pengamatan jujur atas hasil pembelajaran.',
  },
  buktiPendukung: {
    number: '05',
    title: 'Bukti Pendukung',
    subtitle: 'Menghubungkan klaim dokumentasi dengan artefak bukti nyata dari kelas.',
  },
};

export const HELPFUL_TIPS: string[] = [
  'Mulailah dari masalah nyata di kelas Anda. Praktik baik yang bermakna tidak harus berupa inovasi teknologi yang rumit.',
  'Perubahan kecil pada cara bertanya, memberi umpan balik, atau mengelompokkan siswa sering kali berdampak paling nyata.',
  'Setiap klaim keberhasilan akan jauh lebih kuat bila didukung oleh bukti konkret seperti karya siswa atau catatan observasi.',
  'Refleksi yang jujur tentang kendala yang muncul justru menjadikan dokumentasi Anda lebih kredibel dan bermanfaat bagi guru lain.',
  'Gunakan bahasa yang sederhana dan runtut agar rekan guru dari jenjang lain dapat memahami konteks praktik Anda dengan mudah.',
  'Simpan cadangan file JSON secara berkala karena seluruh data tersimpan di peramban perangkat ini.',
];

export interface CrossLevelExample {
  level: string;
  subject: string;
  title: string;
  latarBelakang: string;
  tujuan: string;
  prosesRingkas: string;
  hasilCatatan: string;
}

export const ILLUSTRATION_EXAMPLES: CrossLevelExample[] = [
  {
    level: 'SD / MI (Kelas IV)',
    subject: 'Matematika',
    title: 'Pojok Benda Konkret untuk Pemahaman Pecahan Senilai',
    latarBelakang:
      'Ilustrasi contoh (bukan data nyata): Sebagian siswa kelas IV masih tertukar membandingkan 1/2 dan 1/3 karena pembelajaran sebelumnya langsung menggunakan simbol angka di papan tulis tanpa benda konkret.',
    tujuan:
      'Ilustrasi contoh: Membantu siswa membandingkan dan menentukan pecahan senilai secara akurat menggunakan lipatan kertas dan potongan benda konkret dalam 3 pertemuan.',
    prosesRingkas:
      'Siswa bekerja berpasangan melipat pita kertas warna untuk menemukan kesamaan bagian, lalu menuliskannya ke bentuk simbol pecahan.',
    hasilCatatan:
      'Catatan pengamatan guru menunjukkan siswa lebih aktif menjelaskan alasan mengapa 2/4 sama besar dengan 1/2 sebelum mengerjakan latihan tertulis.',
  },
  {
    level: 'SMP / MTs (Kelas VIII)',
    subject: 'IPA',
    title: 'Kartu Pertanyaan Terbuka dalam Eksperimen Gaya dan Gerak',
    latarBelakang:
      'Ilustrasi contoh (bukan data nyata): Saat praktikum IPA, sebagian besar siswa hanya menyalin langkah kerja LKS tanpa memahami mengapa hasil percobaan kelompoknya berbeda.',
    tujuan:
      'Ilustrasi contoh: Melatih siswa merumuskan hipotesis sederhana dan menjelaskan hubungan sebab-akibat hasil percobaan secara lisan maupun tertulis.',
    prosesRingkas:
      'Guru mengganti LKS langkah baku menjadi kartu tantangan dengan tiga pertanyaan pemantik dan sesi diskusi singkat antar kelompok.',
    hasilCatatan:
      'Kelompok yang sebelumnya pasif mulai berani membandingkan data percobaan, meski beberapa siswa masih memerlukan bimbingan membaca tabel.',
  },
  {
    level: 'SMA / MA (Kelas XI)',
    subject: 'Bahasa Indonesia',
    title: 'Umpan Balik Rekan Sebaya Terstruktur pada Penulisan Teks Argumentasi',
    latarBelakang:
      'Ilustrasi contoh (bukan data nyata): Banyak esai siswa berisi opini tanpa alasan pendukung yang kuat karena revisi hanya menunggu koreksi guru di akhir pekan.',
    tujuan:
      'Ilustrasi contoh: Meningkatkan kemampuan siswa menyusun klaim dan bukti argumen melalui umpan balik sebaya menggunakan daftar periksa 3 poin.',
    prosesRingkas:
      'Setiap siswa menukar draf paragraf pembuka dengan dua teman menggunakan lembar cek sederhana (klaim, bukti, kejelasan kalimat) sebelum revisi akhir.',
    hasilCatatan:
      'Draf revisi menunjukkan penambahan kutipan fakta pada mayoritas tulisan, sementara waktu koreksi guru menjadi lebih fokus pada alur gagasan.',
  },
  {
    level: 'SMK / MAK (Kelas X)',
    subject: 'Produktif Teknik / Kejuruan',
    title: 'Daftar Periksa Keselamatan Mandiri Sebelum Praktik Bengkel',
    latarBelakang:
      'Ilustrasi contoh (bukan data nyata): Di awal semester, beberapa siswa masih lupa memeriksa kelengkapan alat keselamatan dan urutan persiapan kerja sehingga waktu praktik tersita untuk penertiban ulang.',
    tujuan:
      'Ilustrasi contoh: Membiasakan prosedur persiapan bengkel yang aman dan tertib secara mandiri sebelum siswa menyalakan mesin atau peralatan praktik.',
    prosesRingkas:
      'Guru menerapkan sistem pemeriksaan berpasangan 5 menit menggunakan papan cek visual di setiap meja kerja bengkel.',
    hasilCatatan:
      'Persiapan praktik berjalan lebih tertib dan siswa terbiasa saling mengingatkan standar keselamatan sebelum bekerja.',
  },
];

export function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `id_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function createEmptyDiscoverData(): DiscoverData {
  return {
    proudExperience: '',
    triggerSituation: '',
    implementedStrategy: '',
    observedStudentChanges: '',
    initialCondition: '',
    specificProblem: '',
    studentNeeds: '',
    problemSignificance: '',
    strategyAction: '',
    strategyRationale: '',
    strategySteps: '',
    experienceMeaning: '',
    whatChanged: '',
    benefitedStudents: '',
    existingEvidence: '',
    targetStudents: '',
    focusStatement: '',
    candidates: [],
    selectedCandidateId: undefined,
  };
}

export function createEmptySectionContent(
  sectionKey: DocumentationSectionKey
): DocumentationContentMap[DocumentationSectionKey] {
  switch (sectionKey) {
    case 'latarBelakang': {
      const content: LatarBelakangContent = {
        situasiAwal: '',
        masalahSiswa: '',
        alasanPerubahan: '',
        buktiMasalah: '',
        narasiUtuh: '',
      };
      return content;
    }
    case 'tujuan': {
      const content: TujuanContent = {
        tujuanUtama: '',
        perilakuAtauHasil: '',
        indikatorKetercapaian: '',
        narasiUtuh: '',
      };
      return content;
    }
    case 'prosesPelaksanaan': {
      const content: ProsesPelaksanaanContent = {
        persiapanPerencanaan: '',
        persiapanSumberBelajar: '',
        persiapanMateri: '',
        persiapanPengelompokan: '',
        pelaksanaanAwal: '',
        pelaksanaanInti: '',
        peranGuruDanSiswa: '',
        evaluasiTerjadi: '',
        penyesuaianDilakukan: '',
      };
      return content;
    }
    case 'hasilDampak': {
      const content: HasilDampakContent = {
        hasilLangsung: '',
        perubahanPartisipasi: '',
        perubahanPemahaman: '',
        karyaAtauCapaianSiswa: '',
        observasiGuru: '',
        dampakTakTerduga: '',
      };
      return content;
    }
    case 'buktiPendukung': {
      const content: BuktiPendukungContent = {
        ringkasanKeterkaitan: '',
        catatanPrivasiSiswa: '',
        evidenceLinks: {
          latarBelakang: [],
          tujuan: [],
          prosesPelaksanaan: [],
          hasilDampak: [],
        },
      };
      return content;
    }
  }
}

export function createDefaultSections(projectId: string): DocumentationSectionRecord[] {
  const now = new Date().toISOString();
  const keys: DocumentationSectionKey[] = [
    'latarBelakang',
    'tujuan',
    'prosesPelaksanaan',
    'hasilDampak',
    'buktiPendukung',
  ];
  return keys.map((sectionKey) => ({
    id: `${projectId}_${sectionKey}`,
    projectId,
    sectionKey,
    content: createEmptySectionContent(sectionKey),
    updatedAt: now,
  }));
}

export function createEmptyReflection(projectId: string): ReflectionRecord {
  return {
    id: projectId,
    projectId,
    whatWorkedWell: '',
    effectiveActivities: '',
    positiveChanges: '',
    challengesEncountered: '',
    partsNotAsExpected: '',
    contributingFactors: '',
    studentImpact: '',
    supportingEvidenceNote: '',
    unexpectedOutcomes: '',
    keyLessons: '',
    wouldDoDifferently: '',
    willImprove: '',
    willMaintain: '',
    willDevelopFurther: '',
    updatedAt: new Date().toISOString(),
  };
}

export function createProjectRecord(params: {
  role?: UserRole;
  title: string;
  subject: string;
  educationalLevel: EducationalLevel;
  isPrimary?: boolean;
}): PracticeProject {
  const now = new Date().toISOString();
  return {
    id: generateId(),
    role: params.role || 'guru',
    title: params.title.trim() || 'Praktik Baik Pembelajaran Baru',
    subject: params.subject.trim() || 'Mata Pelajaran Umum',
    educationalLevel: params.educationalLevel,
    status: 'draft',
    isPrimary: Boolean(params.isPrimary),
    discoverData: createEmptyDiscoverData(),
    createdAt: now,
    updatedAt: now,
  };
}

export function createDefaultSettings(activeProjectId?: string): AppSettings {
  return {
    id: 'settings',
    activeProjectId,
    facilitatorName: '',
    facilitatorEmail: '',
    facilitatorWhatsapp: '',
    submissionInstructions:
      'Unduh Laporan Akhir (PDF) dan file cadangan proyek (JSON), lalu kirimkan melalui kanal resmi yang ditentukan oleh fasilitator pelatihan Anda.',
  };
}
