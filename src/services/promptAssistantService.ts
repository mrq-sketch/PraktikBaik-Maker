import type {
  DocumentationSectionKey,
  DocumentationSectionRecord,
  EvidenceFileRecord,
  PracticeProject,
  ReflectionRecord,
  TeacherProfile,
} from '../types/praktika';

export type AssistantActionId =
  | 'improve_clarity'
  | 'specific_objectives'
  | 'review_documentation'
  | 'help_reflect'
  | 'missing_evidence';

export interface AssistantActionMeta {
  id: AssistantActionId;
  label: string;
  description: string;
}

export const ASSISTANT_ACTIONS: AssistantActionMeta[] = [
  {
    id: 'improve_clarity',
    label: 'Perbaiki Kejelasan Tulisan',
    description:
      'Memperhalus alur kalimat pada bagian yang sedang Anda tulis tanpa mengubah fakta atau suara asli Anda.',
  },
  {
    id: 'specific_objectives',
    label: 'Pertajam Tujuan Spesifik',
    description:
      'Membantu menyusun tujuan praktik baik agar lebih konkret, teramati, dan terukur sesuai konteks kelas.',
  },
  {
    id: 'review_documentation',
    label: 'Tinjau Konsistensi Dokumen',
    description:
      'Memeriksa keselarasan antara masalah di Latar Belakang, Tujuan, Proses, dan Hasil yang Anda laporkan.',
  },
  {
    id: 'help_reflect',
    label: 'Bantu Saya Berefleksi',
    description:
      'Menghasilkan pertanyaan pemantik reflektif (Apa / Lalu Apa / Selanjutnya) berdasarkan catatan Anda.',
  },
  {
    id: 'missing_evidence',
    label: 'Identifikasi Bukti yang Kurang',
    description:
      'Menemukan klaim dalam tulisan Anda yang belum memiliki bukti pendukung konkret dari daftar berkas.',
  },
];

const STRICT_GUARDRAILS = `ATURAN WAJIB UNTUK ASISTEN AI:
1. JANGAN PERNAH mengarang data siswa, angka statistik, persentase nilai, atau kutipan hasil belajar baru.
2. JANGAN menciptakan bukti fiktif. Gunakan hanya fakta yang tertulis di draf guru.
3. Pisahkan dengan jelas mana FAKTA PENGAMATAN dan mana INTERPRETASI GURU.
4. Tandai klaim yang belum memiliki bukti pendukung dengan catatan [Perlu Bukti Pendukung].
5. Pertahankan suara asli, konteks kelas, dan bahasa guru—jangan mengubahnya menjadi teks kaku atau terlalu akademis.
6. JANGAN menggantikan refleksi pribadi guru dengan pernyataan generik; berikan pertanyaan pemantik agar guru menjawab sendiri.`;

const SECTION_LABELS: Record<DocumentationSectionKey, string> = {
  latarBelakang: 'Latar Belakang',
  tujuan: 'Tujuan Praktik Baik',
  prosesPelaksanaan: 'Proses Pelaksanaan',
  hasilDampak: 'Hasil dan Dampak',
  buktiPendukung: 'Bukti Pendukung',
};

function summarizeSectionText(
  sections: DocumentationSectionRecord[],
  key: DocumentationSectionKey
): string {
  const sec = sections.find((s) => s.sectionKey === key);
  if (!sec) return '(Belum diisi)';
  const entries = Object.entries(sec.content as unknown as Record<string, unknown>)
    .filter(([k, val]) => k !== 'evidenceLinks' && typeof val === 'string' && val.trim().length > 0)
    .map(([k, val]) => `- ${k}: ${String(val).trim()}`);
  return entries.length > 0 ? entries.join('\n') : '(Belum ada catatan yang diisi pada bagian ini)';
}

export function buildContextualPrompt(params: {
  action: AssistantActionId;
  activeSectionKey?: DocumentationSectionKey;
  profile?: TeacherProfile;
  project: PracticeProject;
  sections: DocumentationSectionRecord[];
  evidence: EvidenceFileRecord[];
  reflection?: ReflectionRecord;
}): string {
  const { action, activeSectionKey = 'latarBelakang', profile, project, sections, evidence, reflection } =
    params;

  const contextHeader = `KONTEKS PRAKTIK BAIK GURU:
- Nama Guru: ${profile?.fullName || '(Belum diisi)'}
- Sekolah / Jenjang: ${profile?.school || '-'} (${project.educationalLevel})
- Mata Pelajaran / Bidang: ${project.subject}
- Judul Proyek: ${project.title}
- Jumlah Bukti Tersimpan: ${evidence.length} berkas (${
    evidence.map((e) => `${e.fileName} [${e.category}]`).join(', ') || 'belum ada berkas'
  })`;

  switch (action) {
    case 'improve_clarity': {
      const activeText = summarizeSectionText(sections, activeSectionKey);
      return `Anda adalah editor pendamping penulisan praktik baik guru yang suportif.

${STRICT_GUARDRAILS}

${contextHeader}

DRAF BAGIAN YANG SEDANG DIEDIT (${SECTION_LABELS[activeSectionKey]}):
${activeText}

TUGAS ANDA:
1. Berikan versi perbaikan alur paragraf dalam bahasa Indonesia yang jernih, runtut, dan natural dengan tetap mempertahankan seluruh fakta asli guru.
2. Jika ada bagian penting yang masih kosong atau samar, tandai dengan [Lengkapi bagian ini berdasarkan pengalaman nyata di kelas]—jangan mengarang isinya.
3. Berikan 2–3 saran singkat perbaikan struktur kalimat agar mudah dibaca guru lain.`;
    }

    case 'specific_objectives': {
      const lbText = summarizeSectionText(sections, 'latarBelakang');
      const tjText = summarizeSectionText(sections, 'tujuan');
      return `Anda adalah pendamping kurikulum yang membantu guru merumuskan tujuan pembelajaran secara spesifik dan realistis.

${STRICT_GUARDRAILS}

${contextHeader}

LATAR BELAKANG MASALAH:
${lbText}

DRAF TUJUAN SAAT INI:
${tjText}

TUGAS ANDA:
1. Evaluasi apakah draf tujuan sudah nyambung dengan masalah di latar belakang dan dapat diamati secara nyata di kelas.
2. Susun 2 alternatif rumusan tujuan yang lebih spesifik dan dapat diamati (menggunakan kata kerja operasional serta indikator pengamatan), dengan menandai [sesuaikan angka/indikator nyata Anda] jika guru belum mencantumkan ukuran spesifik.
3. Jelaskan bukti sederhana apa yang dapat menunjukkan tujuan tersebut tercapai atau belum tercapai.`;
    }

    case 'review_documentation': {
      const fullDoc = (
        ['latarBelakang', 'tujuan', 'prosesPelaksanaan', 'hasilDampak'] as DocumentationSectionKey[]
      )
        .map((k) => `### ${SECTION_LABELS[k].toUpperCase()}\n${summarizeSectionText(sections, k)}`)
        .join('\n\n');

      return `Anda adalah penelaah sejawat praktik baik pembelajaran yang konstruktif.

${STRICT_GUARDRAILS}

${contextHeader}

RINGKASAN ISI DOKUMENTASI:
${fullDoc}

TUGAS ANDA:
1. Periksa konsistensi benang merah antara Masalah (Latar Belakang) -> Tujuan -> Langkah Pelaksanaan -> Hasil dan Dampak.
2. Identifikasi klaim keberhasilan yang belum didukung fakta atau masih berupa asumsi, lalu beri tanda [Perlu Bukti / Perlu Penjelasan Proses].
3. Berikan daftar periksa konkret bagian mana yang paling kuat dan bagian mana yang masih perlu dilengkapi oleh guru sendiri.`;
    }

    case 'help_reflect': {
      const hdText = summarizeSectionText(sections, 'hasilDampak');
      const refText = reflection
        ? [
            `Keberhasilan: ${reflection.whatWorkedWell || '-'}`,
            `Kendala: ${reflection.challengesEncountered || '-'}`,
            `Dampak Siswa: ${reflection.studentImpact || '-'}`,
            `Pembelajaran Guru: ${reflection.keyLessons || '-'}`,
            `Rencana Perbaikan: ${reflection.willImprove || '-'}`,
          ].join('\n')
        : '(Belum ada catatan refleksi)';

      return `Anda adalah fasilitator refleksi pembelajaran dengan kerangka APA? — LALU APA? — SELANJUTNYA?.

${STRICT_GUARDRAILS}

${contextHeader}

CATATAN HASIL & DAMPAK:
${hdText}

CATATAN REFLEKSI GURU SAAT INI:
${refText}

TUGAS ANDA:
1. Jangan menuliskan jawaban refleksi untuk menggantikan suara guru.
2. Ajukan 5 pertanyaan pemantik yang tajam namun suportif untuk menggali kendala nyata, alasan mengapa strategi bekerja/kurang bekerja, dan tindak lanjut realistis.
3. Soroti sisi positif maupun tantangan yang tersirat dari catatan guru sebagai bahan perenungan lanjutan.`;
    }

    case 'missing_evidence': {
      const lbText = summarizeSectionText(sections, 'latarBelakang');
      const ppText = summarizeSectionText(sections, 'prosesPelaksanaan');
      const hdText = summarizeSectionText(sections, 'hasilDampak');
      return `Anda adalah asisten verifikasi bukti dokumentasi praktik baik.

${STRICT_GUARDRAILS}

${contextHeader}

LATAR BELAKANG:
${lbText}

PROSES PELAKSANAAN:
${ppText}

HASIL DAN DAMPAK:
${hdText}

TUGAS ANDA:
1. Bandingkan setiap pernyataan/klaim di atas dengan daftar berkas bukti yang sudah diunggah guru.
2. Sebutkan secara spesifik klaim mana yang sudah ada buktinya dan klaim mana yang masih memerlukan bukti pendukung tambahan (misalnya: foto proses, contoh karya siswa sebelum/sesudah, atau catatan observasi).
3. Ingatkan guru untuk tetap menjaga privasi siswa (menyamarkan nama atau wajah jika diperlukan) sebelum melampirkan bukti.`;
    }
  }
}
