import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import { jsPDF } from 'jspdf';
import type {
  BuktiPendukungContent,
  DocumentationSectionKey,
  DocumentationSectionRecord,
  EvidenceFileRecord,
  HasilDampakContent,
  LatarBelakangContent,
  PracticeProject,
  ProsesPelaksanaanContent,
  ReflectionRecord,
  TeacherProfile,
  TujuanContent,
} from '../types/praktika';
import { formatDateID } from './progressService';
import { getRoleConfig } from './roleConfig';

export type ShareFormat = 'full' | 'onepage' | 'outline';

export interface ExportDocumentInput {
  format: ShareFormat;
  profile?: TeacherProfile;
  project: PracticeProject;
  sections: DocumentationSectionRecord[];
  evidence: EvidenceFileRecord[];
  reflection?: ReflectionRecord;
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function sanitizeFilename(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9\s-_]/gi, '')
      .trim()
      .replace(/\s+/g, '_')
      .slice(0, 50) || 'praktik_baik'
  );
}

function getSectionContent<K extends DocumentationSectionKey>(
  sections: DocumentationSectionRecord[],
  key: K
): Record<string, unknown> {
  const found = sections.find((s) => s.sectionKey === key);
  return (found?.content as unknown as Record<string, unknown>) ?? {};
}

function textOrNotice(val: string | undefined, fallbackNotice: string): string {
  return val && val.trim().length > 0 ? val.trim() : fallbackNotice;
}

export interface CompiledSectionBlock {
  heading: string;
  paragraphs: Array<{ label?: string; text: string; isMissing?: boolean }>;
}

export function compileShareBlocks(input: ExportDocumentInput): {
  title: string;
  subtitle: string;
  metadataLines: string[];
  missingWarnings: string[];
  blocks: CompiledSectionBlock[];
} {
  const { format, profile, project, sections, evidence, reflection } = input;
  const lb = getSectionContent(sections, 'latarBelakang') as Partial<LatarBelakangContent>;
  const tj = getSectionContent(sections, 'tujuan') as Partial<TujuanContent>;
  const pp = getSectionContent(sections, 'prosesPelaksanaan') as Partial<ProsesPelaksanaanContent>;
  const hd = getSectionContent(sections, 'hasilDampak') as Partial<HasilDampakContent>;
  const bp = getSectionContent(sections, 'buktiPendukung') as Partial<BuktiPendukungContent>;

  const roleMeta = getRoleConfig(project.role ?? profile?.role);
  const roleLower = roleMeta.label.toLowerCase();

  const missingWarnings: string[] = [];
  if (!lb.narasiUtuh && !lb.situasiAwal && !lb.masalahSiswa) {
    missingWarnings.push(`${roleMeta.sectionMeta.latarBelakang.title} belum dilengkapi.`);
  }
  if (!tj.narasiUtuh && !tj.tujuanUtama) {
    missingWarnings.push(`${roleMeta.sectionMeta.tujuan.title} belum dilengkapi.`);
  }
  if (!pp.pelaksanaanInti && !pp.persiapanPerencanaan) {
    missingWarnings.push(`${roleMeta.sectionMeta.prosesPelaksanaan.title} belum dilengkapi.`);
  }
  if (!hd.hasilLangsung && !hd.observasiGuru && !hd.perubahanPemahaman) {
    missingWarnings.push(`${roleMeta.sectionMeta.hasilDampak.title} belum dilengkapi.`);
  }
  if (evidence.length === 0) {
    missingWarnings.push('Belum ada bukti pendukung yang diunggah.');
  }
  if (!reflection?.whatWorkedWell && !reflection?.keyLessons) {
    missingWarnings.push('Catatan Refleksi belum dilengkapi.');
  }

  const metadataLines = [
    `Penyusun: ${profile?.fullName || '[Nama Belum Diisi]'}`,
    `Peran / Status: ${roleMeta.exportLabels.roleName}`,
    `${roleMeta.profileLabels.schoolLabel}: ${profile?.school || '[Belum Diisi]'} (${project.educationalLevel})`,
    `${roleMeta.profileLabels.subjectLabel}: ${project.subject}`,
    `Wilayah: ${[profile?.city, profile?.province].filter(Boolean).join(', ') || '-'}`,
    `Tanggal Penyusunan: ${formatDateID(new Date().toISOString())}`,
  ];

  const categoryLabel = (cat: string) =>
    roleMeta.evidenceCategories.find((c) => c.value === cat)?.label || cat;

  const relatedComponentLabel = (rel: string) =>
    roleMeta.relatedComponents.find((r) => r.value === rel)?.label || rel;

  if (format === 'onepage') {
    const blocks: CompiledSectionBlock[] = [
      {
        heading: roleMeta.exportLabels.onepageProblemHeading,
        paragraphs: [
          {
            text: textOrNotice(
              lb.masalahSiswa || lb.situasiAwal || project.discoverData.specificProblem,
              `[Belum diisi oleh ${roleLower} pada bagian ${roleMeta.sectionMeta.latarBelakang.title}]`
            ),
            isMissing: !(lb.masalahSiswa || lb.situasiAwal || project.discoverData.specificProblem),
          },
        ],
      },
      {
        heading: roleMeta.exportLabels.onepageStrategyHeading,
        paragraphs: [
          {
            text: textOrNotice(
              project.discoverData.focusStatement || pp.pelaksanaanInti || pp.persiapanPerencanaan,
              `[Belum diisi oleh ${roleLower} pada bagian ${roleMeta.sectionMeta.prosesPelaksanaan.title}]`
            ),
            isMissing: !(
              project.discoverData.focusStatement ||
              pp.pelaksanaanInti ||
              pp.persiapanPerencanaan
            ),
          },
        ],
      },
      {
        heading: roleMeta.exportLabels.onepageResultHeading,
        paragraphs: [
          {
            text: textOrNotice(
              hd.hasilLangsung || hd.perubahanPemahaman || hd.observasiGuru,
              `[Belum diisi oleh ${roleLower} pada bagian ${roleMeta.sectionMeta.hasilDampak.title}]`
            ),
            isMissing: !(hd.hasilLangsung || hd.perubahanPemahaman || hd.observasiGuru),
          },
        ],
      },
      {
        heading: '4. Refleksi Kunci',
        paragraphs: [
          {
            text: textOrNotice(
              reflection?.keyLessons || reflection?.whatWorkedWell,
              `[Belum diisi oleh ${roleLower} pada Studio Refleksi]`
            ),
            isMissing: !(reflection?.keyLessons || reflection?.whatWorkedWell),
          },
        ],
      },
      {
        heading: '5. Sorotan Bukti Pendukung',
        paragraphs:
          evidence.length > 0
            ? evidence.slice(0, 6).map((ev, idx) => ({
                text: `${idx + 1}. ${ev.fileName} (${categoryLabel(ev.category)}) — ${
                  ev.description || 'Tanpa keterangan tambahan'
                }`,
              }))
            : [
                {
                  text: '[Belum ada berkas bukti yang dilampirkan pada proyek ini]',
                  isMissing: true,
                },
              ],
      },
    ];

    return {
      title: project.title,
      subtitle: `Ringkasan Praktik Baik Satu Halaman (${roleMeta.label})`,
      metadataLines,
      missingWarnings,
      blocks,
    };
  }

  if (format === 'outline') {
    const blocks: CompiledSectionBlock[] = [
      {
        heading: roleMeta.exportLabels.slide1Title,
        paragraphs: [
          {
            label: 'Kondisi Awal',
            text: textOrNotice(
              lb.situasiAwal || project.discoverData.initialCondition,
              '[Lengkapi situasi awal kelas]'
            ),
            isMissing: !(lb.situasiAwal || project.discoverData.initialCondition),
          },
          {
            label: 'Masalah Utama',
            text: textOrNotice(
              lb.masalahSiswa || project.discoverData.specificProblem,
              '[Lengkapi rumusan masalah siswa]'
            ),
            isMissing: !(lb.masalahSiswa || project.discoverData.specificProblem),
          },
        ],
      },
      {
        heading: roleMeta.exportLabels.slide2Title,
        paragraphs: [
          {
            label: 'Pernyataan Fokus',
            text: textOrNotice(
              project.discoverData.focusStatement,
              '[Susun pernyataan fokus di modul Identifikasi]'
            ),
            isMissing: !project.discoverData.focusStatement,
          },
          {
            label: 'Tujuan yang Ingin Dicapai',
            text: textOrNotice(
              tj.tujuanUtama || tj.narasiUtuh,
              '[Lengkapi tujuan praktik baik]'
            ),
            isMissing: !(tj.tujuanUtama || tj.narasiUtuh),
          },
        ],
      },
      {
        heading: roleMeta.exportLabels.slide3Title,
        paragraphs: [
          {
            label: 'Persiapan Kunci',
            text: textOrNotice(pp.persiapanPerencanaan, '[Lengkapi catatan persiapan]'),
            isMissing: !pp.persiapanPerencanaan,
          },
          {
            label: 'Aktivitas Inti & Penyesuaian',
            text: textOrNotice(
              [pp.pelaksanaanInti, pp.penyesuaianDilakukan].filter(Boolean).join(' — '),
              '[Lengkapi catatan kegiatan inti]'
            ),
            isMissing: !pp.pelaksanaanInti,
          },
        ],
      },
      {
        heading: roleMeta.exportLabels.slide4Title,
        paragraphs: [
          {
            label: 'Perubahan yang Teramati',
            text: textOrNotice(
              [hd.hasilLangsung, hd.perubahanPartisipasi, hd.observasiGuru]
                .filter(Boolean)
                .join(' | '),
              '[Lengkapi hasil dan dampak berbasis bukti]'
            ),
            isMissing: !(hd.hasilLangsung || hd.perubahanPartisipasi || hd.observasiGuru),
          },
          {
            label: 'Artefak Bukti',
            text:
              evidence.length > 0
                ? evidence.map((e) => `${e.fileName} (${categoryLabel(e.category)})`).join('; ')
                : '[Belum ada bukti pendukung terlampir]',
            isMissing: evidence.length === 0,
          },
        ],
      },
      {
        heading: roleMeta.exportLabels.slide5Title,
        paragraphs: [
          {
            label: 'Keberhasilan & Kendala',
            text: textOrNotice(
              [
                reflection?.whatWorkedWell ? `Berjalan baik: ${reflection.whatWorkedWell}` : '',
                reflection?.challengesEncountered
                  ? `Kendala: ${reflection.challengesEncountered}`
                  : '',
              ]
                .filter(Boolean)
                .join('\n'),
              '[Lengkapi catatan keberhasilan dan kendala di Studio Refleksi]'
            ),
            isMissing: !(reflection?.whatWorkedWell || reflection?.challengesEncountered),
          },
          {
            label: 'Pesan / Pelajaran untuk Dibagikan',
            text: textOrNotice(
              [reflection?.keyLessons, reflection?.willDevelopFurther].filter(Boolean).join(' '),
              '[Lengkapi pembelajaran utama untuk dibagikan]'
            ),
            isMissing: !(reflection?.keyLessons || reflection?.willDevelopFurther),
          },
        ],
      },
    ];

    return {
      title: project.title,
      subtitle: `Kerangka Paparan Berbagi Praktik Baik (${roleMeta.label})`,
      metadataLines,
      missingWarnings,
      blocks,
    };
  }

  // Format A: Full Practice Report
  const missingPlaceholder = `[Belum diisi oleh ${roleLower}]`;
  const blocks: CompiledSectionBlock[] = [
    {
      heading: roleMeta.exportLabels.fullSecA,
      paragraphs: [
        ...(lb.narasiUtuh
          ? [{ label: 'Narasi Utama', text: lb.narasiUtuh }]
          : []),
        {
          label: 'Kondisi Awal',
          text: textOrNotice(lb.situasiAwal, missingPlaceholder),
          isMissing: !lb.situasiAwal,
        },
        {
          label: roleMeta.exportLabels.lb2ExportLabel,
          text: textOrNotice(lb.masalahSiswa, missingPlaceholder),
          isMissing: !lb.masalahSiswa,
        },
        {
          label: roleMeta.exportLabels.lb3ExportLabel,
          text: textOrNotice(lb.alasanPerubahan, missingPlaceholder),
          isMissing: !lb.alasanPerubahan,
        },
        {
          label: 'Bukti Awal Masalah',
          text: textOrNotice(lb.buktiMasalah, missingPlaceholder),
          isMissing: !lb.buktiMasalah,
        },
      ],
    },
    {
      heading: roleMeta.exportLabels.fullSecB,
      paragraphs: [
        ...(tj.narasiUtuh ? [{ label: 'Rumusan Tujuan Utuh', text: tj.narasiUtuh }] : []),
        {
          label: 'Tujuan Utama',
          text: textOrNotice(tj.tujuanUtama, missingPlaceholder),
          isMissing: !tj.tujuanUtama,
        },
        {
          label: 'Perubahan / Target Kinerja yang Ditingkatkan',
          text: textOrNotice(tj.perilakuAtauHasil, missingPlaceholder),
          isMissing: !tj.perilakuAtauHasil,
        },
        {
          label: 'Indikator Pengamatan Keberhasilan',
          text: textOrNotice(tj.indikatorKetercapaian, missingPlaceholder),
          isMissing: !tj.indikatorKetercapaian,
        },
      ],
    },
    {
      heading: roleMeta.exportLabels.fullSecC,
      paragraphs: [
        {
          label: `1. ${roleMeta.docFields.ppGroupA.replace(/^A\.\s*/, '')}`,
          text: textOrNotice(
            [
              pp.persiapanPerencanaan && `${roleMeta.docFields.pp1}: ${pp.persiapanPerencanaan}`,
              pp.persiapanSumberBelajar && `${roleMeta.docFields.pp2}: ${pp.persiapanSumberBelajar}`,
              pp.persiapanMateri && `${roleMeta.docFields.pp3}: ${pp.persiapanMateri}`,
              pp.persiapanPengelompokan && `${roleMeta.docFields.pp4}: ${pp.persiapanPengelompokan}`,
            ]
              .filter(Boolean)
              .join('\n'),
            missingPlaceholder
          ),
          isMissing: !(
            pp.persiapanPerencanaan ||
            pp.persiapanSumberBelajar ||
            pp.persiapanMateri ||
            pp.persiapanPengelompokan
          ),
        },
        {
          label: `2. ${roleMeta.docFields.ppGroupB.replace(/^B\.\s*/, '')}`,
          text: textOrNotice(
            [
              pp.pelaksanaanAwal && `${roleMeta.docFields.pp5}: ${pp.pelaksanaanAwal}`,
              pp.pelaksanaanInti && `${roleMeta.docFields.pp6}: ${pp.pelaksanaanInti}`,
              pp.peranGuruDanSiswa && `${roleMeta.docFields.pp7}: ${pp.peranGuruDanSiswa}`,
            ]
              .filter(Boolean)
              .join('\n'),
            missingPlaceholder
          ),
          isMissing: !(pp.pelaksanaanAwal || pp.pelaksanaanInti || pp.peranGuruDanSiswa),
        },
        {
          label: `3. ${roleMeta.docFields.ppGroupC.replace(/^C\.\s*/, '')}`,
          text: textOrNotice(
            [
              pp.evaluasiTerjadi && `${roleMeta.docFields.pp8}: ${pp.evaluasiTerjadi}`,
              pp.penyesuaianDilakukan && `${roleMeta.docFields.pp9}: ${pp.penyesuaianDilakukan}`,
            ]
              .filter(Boolean)
              .join('\n'),
            missingPlaceholder
          ),
          isMissing: !(pp.evaluasiTerjadi || pp.penyesuaianDilakukan),
        },
      ],
    },
    {
      heading: roleMeta.exportLabels.fullSecD,
      paragraphs: [
        {
          label: 'Capaian Langsung yang Terlihat',
          text: textOrNotice(hd.hasilLangsung, missingPlaceholder),
          isMissing: !hd.hasilLangsung,
        },
        {
          label: 'Perubahan Partisipasi / Kolaborasi',
          text: textOrNotice(hd.perubahanPartisipasi, missingPlaceholder),
          isMissing: !hd.perubahanPartisipasi,
        },
        {
          label: 'Perkembangan Pemahaman / Mutu Pelaksanaan',
          text: textOrNotice(hd.perubahanPemahaman, missingPlaceholder),
          isMissing: !hd.perubahanPemahaman,
        },
        {
          label: roleMeta.exportLabels.hd4ExportLabel,
          text: textOrNotice(hd.karyaAtauCapaianSiswa, missingPlaceholder),
          isMissing: !hd.karyaAtauCapaianSiswa,
        },
        {
          label: roleMeta.exportLabels.hd5ExportLabel,
          text: textOrNotice(hd.observasiGuru, missingPlaceholder),
          isMissing: !hd.observasiGuru,
        },
        {
          label: 'Temuan atau Dampak Tak Terduga',
          text: textOrNotice(hd.dampakTakTerduga, '[Tidak ada catatan / belum diisi]'),
          isMissing: !hd.dampakTakTerduga,
        },
      ],
    },
    {
      heading: roleMeta.exportLabels.fullSecE,
      paragraphs: [
        ...(bp.ringkasanKeterkaitan
          ? [{ label: 'Keterkaitan Bukti dengan Dokumentasi', text: bp.ringkasanKeterkaitan }]
          : []),
        ...(evidence.length > 0
          ? evidence.map((ev, idx) => ({
              text: `${idx + 1}. ${ev.fileName} — Kategori: ${categoryLabel(ev.category)} · Terkait: ${relatedComponentLabel(
                ev.relatedComponent
              )}${ev.description ? ` · Keterangan: ${ev.description}` : ''}`,
            }))
          : [{ text: '[Belum ada berkas bukti pendukung yang diunggah]', isMissing: true }]),
      ],
    },
    {
      heading: roleMeta.exportLabels.fullSecF,
      paragraphs: [
        {
          label: 'Hal yang Berjalan Baik (Keberhasilan)',
          text: textOrNotice(
            [reflection?.whatWorkedWell, reflection?.effectiveActivities, reflection?.positiveChanges]
              .filter(Boolean)
              .join(' '),
            '[Belum diisi pada Studio Refleksi]'
          ),
          isMissing: !(
            reflection?.whatWorkedWell ||
            reflection?.effectiveActivities ||
            reflection?.positiveChanges
          ),
        },
        {
          label: 'Kendala dan Tantangan',
          text: textOrNotice(
            [
              reflection?.challengesEncountered,
              reflection?.partsNotAsExpected,
              reflection?.contributingFactors,
            ]
              .filter(Boolean)
              .join(' '),
            '[Belum diisi pada Studio Refleksi]'
          ),
          isMissing: !(
            reflection?.challengesEncountered ||
            reflection?.partsNotAsExpected ||
            reflection?.contributingFactors
          ),
        },
        {
          label: roleMeta.exportLabels.refLessonLabel,
          text: textOrNotice(
            [reflection?.keyLessons, reflection?.wouldDoDifferently].filter(Boolean).join(' '),
            '[Belum diisi pada Studio Refleksi]'
          ),
          isMissing: !(reflection?.keyLessons || reflection?.wouldDoDifferently),
        },
        {
          label: 'Rencana Perbaikan & Pengembangan (Selanjutnya?)',
          text: textOrNotice(
            [
              reflection?.willImprove && `Akan diperbaiki: ${reflection.willImprove}`,
              reflection?.willMaintain && `Akan dipertahankan: ${reflection.willMaintain}`,
              reflection?.willDevelopFurther && `Akan dikembangkan: ${reflection.willDevelopFurther}`,
            ]
              .filter(Boolean)
              .join('\n'),
            '[Belum diisi pada Studio Refleksi]'
          ),
          isMissing: !(
            reflection?.willImprove ||
            reflection?.willMaintain ||
            reflection?.willDevelopFurther
          ),
        },
      ],
    },
  ];

  return {
    title: project.title,
    subtitle: `Laporan Lengkap Praktik Baik (${roleMeta.label})`,
    metadataLines,
    missingWarnings,
    blocks,
  };
}

function sanitizePdfText(input: string): string {
  return input
    .replace(/[\u2018\u2019\u201A]/g, "'")
    .replace(/[\u201C\u201D\u201E]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u2192/g, '->')
    .replace(/\u2190/g, '<-')
    .replace(/\u2022/g, '-')
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, '');
}

export function exportPracticePdf(input: ExportDocumentInput): void {
  const compiled = compileShareBlocks(input);
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const maxWidth = pageWidth - margin * 2;
  let y = 20;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 18) {
      doc.addPage();
      y = 20;
    }
  };

  // Header brand strip
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(40, 120, 181);
  doc.text(sanitizePdfText(`PRAKTIKA · ${compiled.subtitle.toUpperCase()}`), margin, y);
  y += 7;

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(22, 58, 95);
  const titleLines = doc.splitTextToSize(sanitizePdfText(compiled.title), maxWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 2;

  // Metadata box lines
  doc.setDrawColor(228, 234, 241);
  doc.setFillColor(245, 248, 252);
  const metaHeight = compiled.metadataLines.length * 5.5 + 6;
  doc.rect(margin, y, maxWidth, metaHeight, 'FD');
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(36, 52, 71);
  for (const line of compiled.metadataLines) {
    doc.text(sanitizePdfText(line), margin + 4, y);
    y += 5.5;
  }
  y += 6;

  if (compiled.missingWarnings.length > 0) {
    ensureSpace(16);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(180, 105, 14);
    const noticeText = sanitizePdfText(
      `Catatan Kelengkapan: Beberapa bagian masih kosong (${compiled.missingWarnings.join(' ')})`
    );
    const noticeLines = doc.splitTextToSize(noticeText, maxWidth);
    doc.text(noticeLines, margin, y);
    y += noticeLines.length * 4.5 + 4;
  }

  for (const block of compiled.blocks) {
    ensureSpace(18);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(22, 58, 95);
    const headLines = doc.splitTextToSize(sanitizePdfText(block.heading), maxWidth);
    doc.text(headLines, margin, y);
    y += headLines.length * 5.5 + 1.5;

    doc.setDrawColor(228, 234, 241);
    doc.line(margin, y, pageWidth - margin, y);
    y += 4.5;

    for (const para of block.paragraphs) {
      if (para.label) {
        ensureSpace(10);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(36, 52, 71);
        const labelLines = doc.splitTextToSize(sanitizePdfText(para.label), maxWidth);
        doc.text(labelLines, margin, y);
        y += labelLines.length * 4.8;
      }

      doc.setFont('helvetica', para.isMissing ? 'italic' : 'normal');
      doc.setFontSize(10);
      if (para.isMissing) {
        doc.setTextColor(113, 128, 150);
      } else {
        doc.setTextColor(36, 52, 71);
      }
      const lines = doc.splitTextToSize(sanitizePdfText(para.text), maxWidth);
      for (const line of lines) {
        ensureSpace(6);
        doc.text(line, margin, y);
        y += 5;
      }
      y += 2.5;
    }
    y += 3;
  }

  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(113, 128, 150);
    doc.text(
      sanitizePdfText(
        `Disusun menggunakan PRAKTIKA V1 (Penyimpanan Lokal) - Halaman ${i} dari ${totalPages}`
      ),
      margin,
      pageHeight - 10
    );
  }

  const suffix = input.format === 'full' ? 'lengkap' : input.format === 'onepage' ? 'ringkasan' : 'paparan';
  doc.save(`${sanitizeFilename(input.project.title)}_${suffix}.pdf`);
}

export async function exportPracticeDocx(input: ExportDocumentInput): Promise<void> {
  const compiled = compileShareBlocks(input);
  const children: Array<Paragraph | Table> = [];

  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: `PRAKTIKA · ${compiled.subtitle}`,
          color: '2878B5',
          bold: true,
          size: 20,
        }),
      ],
      spacing: { after: 120 },
    }),
    new Paragraph({
      text: compiled.title,
      heading: HeadingLevel.TITLE,
      spacing: { after: 200 },
    })
  );

  // Metadata table
  const metaTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: compiled.metadataLines.map((line) => {
      const [key, ...rest] = line.split(':');
      const val = rest.join(':').trim();
      return new TableRow({
        children: [
          new TableCell({
            width: { size: 32, type: WidthType.PERCENTAGE },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 1, color: 'E4EAF1' },
              bottom: { style: BorderStyle.SINGLE, size: 1, color: 'E4EAF1' },
              left: { style: BorderStyle.SINGLE, size: 1, color: 'E4EAF1' },
              right: { style: BorderStyle.SINGLE, size: 1, color: 'E4EAF1' },
            },
            children: [
              new Paragraph({
                children: [new TextRun({ text: key, bold: true, size: 20, color: '163A5F' })],
              }),
            ],
          }),
          new TableCell({
            width: { size: 68, type: WidthType.PERCENTAGE },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 1, color: 'E4EAF1' },
              bottom: { style: BorderStyle.SINGLE, size: 1, color: 'E4EAF1' },
              left: { style: BorderStyle.SINGLE, size: 1, color: 'E4EAF1' },
              right: { style: BorderStyle.SINGLE, size: 1, color: 'E4EAF1' },
            },
            children: [
              new Paragraph({
                children: [new TextRun({ text: val || '-', size: 20, color: '243447' })],
              }),
            ],
          }),
        ],
      });
    }),
  });
  children.push(metaTable);
  children.push(new Paragraph({ text: '', spacing: { after: 180 } }));

  if (compiled.missingWarnings.length > 0) {
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `Catatan Kelengkapan: ${compiled.missingWarnings.join(' ')}`,
            italics: true,
            color: 'B4690E',
            size: 19,
          }),
        ],
        spacing: { after: 200 },
      })
    );
  }

  for (const block of compiled.blocks) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [
          new TextRun({
            text: block.heading,
            bold: true,
            color: '163A5F',
            size: 26,
          }),
        ],
        spacing: { before: 240, after: 120 },
      })
    );

    for (const para of block.paragraphs) {
      if (para.label) {
        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text: para.label,
                bold: true,
                color: '243447',
                size: 22,
              }),
            ],
            spacing: { before: 100, after: 60 },
          })
        );
      }

      const subLines = para.text.split('\n');
      for (const sub of subLines) {
        children.push(
          new Paragraph({
            alignment: AlignmentType.LEFT,
            children: [
              new TextRun({
                text: sub,
                italics: Boolean(para.isMissing),
                color: para.isMissing ? '718096' : '243447',
                size: 21,
              }),
            ],
            spacing: { after: 90 },
          })
        );
      }
    }
  }

  const wordDoc = new Document({
    sections: [{ children }],
  });

  const blob = await Packer.toBlob(wordDoc);
  const suffix = input.format === 'full' ? 'lengkap' : input.format === 'onepage' ? 'ringkasan' : 'paparan';
  triggerBlobDownload(blob, `${sanitizeFilename(input.project.title)}_${suffix}.docx`);
}
