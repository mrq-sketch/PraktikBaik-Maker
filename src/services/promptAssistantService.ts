import type {
  DocumentationSectionKey,
  DocumentationSectionRecord,
  EvidenceFileRecord,
  PracticeProject,
  ReflectionRecord,
  TeacherProfile,
} from '../types/praktika';
import { getRoleConfig } from './roleConfig';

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
      'Membantu menyusun tujuan praktik baik agar lebih konkret, teramati, dan terukur sesuai konteks nyata Anda.',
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

function getGuardrails(roleLabel: string): string {
  const roleLower = roleLabel.toLowerCase();
  return `ATURAN WAJIB UNTUK ASISTEN AI:
1. JANGAN PERNAH mengarang data, angka statistik, persentase nilai, atau kutipan hasil baru.
2. JANGAN menciptakan bukti fiktif. Gunakan hanya fakta yang tertulis di draf ${roleLower}.
3. Pisahkan dengan jelas mana FAKTA PENGAMATAN dan mana INTERPRETASI PENULIS.
4. Tandai klaim yang belum memiliki bukti pendukung dengan catatan [Perlu Bukti Pendukung].
5. Pertahankan suara asli, konteks nyata, dan gaya bahasa ${roleLower}—jangan mengubahnya menjadi teks kaku atau terlalu akademis.
6. JANGAN menggantikan refleksi pribadi ${roleLower} dengan pernyataan generik; berikan pertanyaan pemantik agar penulis menjawab sendiri.`;
}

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

  const roleMeta = getRoleConfig(project.role ?? profile?.role);
  const roleLower = roleMeta.label.toLowerCase();
  const guardrails = getGuardrails(roleMeta.label);

  const contextHeader = `KONTEKS PRAKTIK BAIK (${roleMeta.label.toUpperCase()}):
- Peran Pengguna: ${roleMeta.label} (${roleMeta.shortDesc})
- Nama Penyusun: ${profile?.fullName || '(Belum diisi)'}
- ${roleMeta.profileLabels.schoolLabel}: ${profile?.school || '-'} (${project.educationalLevel})
- ${roleMeta.profileLabels.subjectLabel}: ${project.subject}
- Judul Proyek: ${project.title}
- Jumlah Bukti Tersimpan: ${evidence.length} berkas (${
    evidence.map((e) => `${e.fileName} [${e.category}]`).join(', ') || 'belum ada berkas'
  })`;

  switch (action) {
    case 'improve_clarity': {
      const activeText = summarizeSectionText(sections, activeSectionKey);
      return `Anda adalah editor pendamping penulisan praktik baik bagi ${roleLower} yang suportif.

${guardrails}

${contextHeader}

DRAF BAGIAN YANG SEDANG DIEDIT (${roleMeta.sectionMeta[activeSectionKey].title}):
${activeText}

TUGAS ANDA:
1. Berikan versi perbaikan alur paragraf dalam bahasa Indonesia yang jernih, runtut, dan natural dengan tetap mempertahankan seluruh fakta asli penulis.
2. Jika ada bagian penting yang masih kosong atau samar, tandai dengan [Lengkapi bagian ini berdasarkan pengalaman nyata Anda]—jangan mengarang isinya.
3. Berikan 2–3 saran singkat perbaikan struktur kalimat agar mudah dibaca rekan sejawat.`;
    }

    case 'specific_objectives': {
      const lbText = summarizeSectionText(sections, 'latarBelakang');
      const tjText = summarizeSectionText(sections, 'tujuan');
      return `Anda adalah pendamping penulisan praktik baik yang membantu ${roleLower} merumuskan tujuan secara spesifik dan realistis.

${guardrails}

${contextHeader}

${roleMeta.sectionMeta.latarBelakang.title.toUpperCase()}:
${lbText}

DRAF ${roleMeta.sectionMeta.tujuan.title.toUpperCase()} SAAT INI:
${tjText}

TUGAS ANDA:
1. Evaluasi apakah draf tujuan sudah nyambung dengan masalah di latar belakang dan dapat diamati secara nyata di lapangan.
2. Susun 2 alternatif rumusan tujuan yang lebih spesifik dan dapat diamati (menggunakan kata kerja operasional serta indikator pengamatan), dengan menandai [sesuaikan angka/indikator nyata Anda] jika penulis belum mencantumkan ukuran spesifik.
3. Jelaskan bukti sederhana apa yang dapat menunjukkan tujuan tersebut tercapai atau belum tercapai.`;
    }

    case 'review_documentation': {
      const fullDoc = (
        ['latarBelakang', 'tujuan', 'prosesPelaksanaan', 'hasilDampak'] as DocumentationSectionKey[]
      )
        .map((k) => `### ${roleMeta.sectionMeta[k].title.toUpperCase()}\n${summarizeSectionText(sections, k)}`)
        .join('\n\n');

      return `Anda adalah penelaah sejawat praktik baik (${roleMeta.label}) yang konstruktif.

${guardrails}

${contextHeader}

RINGKASAN ISI DOKUMENTASI:
${fullDoc}

TUGAS ANDA:
1. Periksa konsistensi benang merah antara Masalah (${roleMeta.sectionMeta.latarBelakang.title}) -> Tujuan -> Pelaksanaan -> Hasil dan Dampak.
2. Identifikasi klaim keberhasilan yang belum didukung fakta atau masih berupa asumsi, lalu beri tanda [Perlu Bukti / Perlu Penjelasan Proses].
3. Berikan daftar periksa konkret bagian mana yang paling kuat dan bagian mana yang masih perlu dilengkapi oleh ${roleLower} sendiri.`;
    }

    case 'help_reflect': {
      const hdText = summarizeSectionText(sections, 'hasilDampak');
      const refText = reflection
        ? [
            `Keberhasilan: ${reflection.whatWorkedWell || '-'}`,
            `Kendala: ${reflection.challengesEncountered || '-'}`,
            `Dampak yang Teramati: ${reflection.studentImpact || '-'}`,
            `Pembelajaran ${roleMeta.label}: ${reflection.keyLessons || '-'}`,
            `Rencana Perbaikan: ${reflection.willImprove || '-'}`,
          ].join('\n')
        : '(Belum ada catatan refleksi)';

      return `Anda adalah fasilitator refleksi praktik baik (${roleMeta.label}) dengan kerangka APA? — LALU APA? — SELANJUTNYA?.

${guardrails}

${contextHeader}

CATATAN HASIL & DAMPAK:
${hdText}

CATATAN REFLEKSI SAAT INI:
${refText}

TUGAS ANDA:
1. Jangan menuliskan jawaban refleksi untuk menggantikan suara ${roleLower}.
2. Ajukan 5 pertanyaan pemantik yang tajam namun suportif untuk menggali kendala nyata, alasan mengapa strategi bekerja/kurang bekerja, dan tindak lanjut realistis.
3. Soroti sisi positif maupun tantangan yang tersirat dari catatan penulis sebagai bahan perenungan lanjutan.`;
    }

    case 'missing_evidence': {
      const lbText = summarizeSectionText(sections, 'latarBelakang');
      const ppText = summarizeSectionText(sections, 'prosesPelaksanaan');
      const hdText = summarizeSectionText(sections, 'hasilDampak');
      return `Anda adalah asisten verifikasi bukti dokumentasi praktik baik (${roleMeta.label}).

${guardrails}

${contextHeader}

${roleMeta.sectionMeta.latarBelakang.title.toUpperCase()}:
${lbText}

${roleMeta.sectionMeta.prosesPelaksanaan.title.toUpperCase()}:
${ppText}

${roleMeta.sectionMeta.hasilDampak.title.toUpperCase()}:
${hdText}

TUGAS ANDA:
1. Bandingkan setiap pernyataan/klaim di atas dengan daftar berkas bukti yang sudah diunggah.
2. Sebutkan secara spesifik klaim mana yang sudah ada buktinya dan klaim mana yang masih memerlukan bukti pendukung tambahan sesuai peran ${roleLower}.
3. Ingatkan penulis untuk tetap menjaga privasi data peserta didik, guru, maupun warga sekolah sebelum melampirkan bukti.`;
    }
  }
}
