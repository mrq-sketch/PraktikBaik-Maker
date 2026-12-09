import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Eye,
  FileText,
  Image as ImageIcon,
  Import,
  Lightbulb,
  Link2,
} from 'lucide-react';
import { createEmptySectionContent } from '../services/defaults';
import { getRoleConfig } from '../services/roleConfig';
import type {
  BuktiPendukungContent,
  DocumentationContentMap,
  DocumentationSectionKey,
  DocumentationSectionRecord,
  EvidenceFileRecord,
  HasilDampakContent,
  LatarBelakangContent,
  PracticeProject,
  ProgressSummary,
  ProsesPelaksanaanContent,
  ReflectionRecord,
  TeacherProfile,
  TujuanContent,
} from '../types/praktika';
import { AiAssistantPanel } from './AiAssistantPanel';
import { FieldLabel, ProgressBar, TextArea } from './ui';

interface DocumentViewProps {
  profile?: TeacherProfile;
  project: PracticeProject;
  sections: DocumentationSectionRecord[];
  evidence: EvidenceFileRecord[];
  reflection?: ReflectionRecord;
  progress: ProgressSummary;
  initialTab?: DocumentationSectionKey;
  onSaveSection: <K extends DocumentationSectionKey>(
    key: K,
    content: DocumentationContentMap[K]
  ) => void;
  onNavigateEvidence: () => void;
  onNavigateReflect: () => void;
}

const SECTION_KEYS: DocumentationSectionKey[] = [
  'latarBelakang',
  'tujuan',
  'prosesPelaksanaan',
  'hasilDampak',
  'buktiPendukung',
];

export function DocumentView({
  profile,
  project,
  sections,
  evidence,
  reflection,
  progress,
  initialTab = 'latarBelakang',
  onSaveSection,
  onNavigateEvidence,
  onNavigateReflect,
}: DocumentViewProps) {
  const [activeKey, setActiveKey] = useState<DocumentationSectionKey>(initialTab);
  const [rightPane, setRightPane] = useState<'preview' | 'assistant'>('preview');
  const [showExample, setShowExample] = useState(false);

  const roleMeta = getRoleConfig(project.role ?? profile?.role);
  const fields = roleMeta.docFields;
  const theme = roleMeta.theme;

  const sectionMap = useMemo(() => {
    const m = new Map<DocumentationSectionKey, DocumentationSectionRecord>();
    sections.forEach((s) => m.set(s.sectionKey, s));
    return m;
  }, [sections]);

  const getContent = <K extends DocumentationSectionKey>(key: K): DocumentationContentMap[K] => {
    const rec = sectionMap.get(key);
    return (rec?.content as DocumentationContentMap[K]) ?? (createEmptySectionContent(key) as DocumentationContentMap[K]);
  };

  const lb = getContent('latarBelakang') as LatarBelakangContent;
  const tj = getContent('tujuan') as TujuanContent;
  const pp = getContent('prosesPelaksanaan') as ProsesPelaksanaanContent;
  const hd = getContent('hasilDampak') as HasilDampakContent;
  const bp = getContent('buktiPendukung') as BuktiPendukungContent;

  const pullFromDiscoverToLatarBelakang = () => {
    const d = project.discoverData;
    onSaveSection('latarBelakang', {
      ...lb,
      situasiAwal: lb.situasiAwal || d.initialCondition || d.triggerSituation,
      masalahSiswa: lb.masalahSiswa || d.specificProblem,
      alasanPerubahan: lb.alasanPerubahan || d.problemSignificance || d.strategyRationale,
      buktiMasalah: lb.buktiMasalah || d.existingEvidence,
    });
  };

  const pullFromDiscoverToTujuan = () => {
    const d = project.discoverData;
    onSaveSection('tujuan', {
      ...tj,
      tujuanUtama: tj.tujuanUtama || d.focusStatement,
      perilakuAtauHasil: tj.perilakuAtauHasil || d.whatChanged || d.observedStudentChanges,
    });
  };

  const toggleEvidenceLink = (componentKey: string, evidenceId: string) => {
    const currentLinks = bp.evidenceLinks || {};
    const list = currentLinks[componentKey] || [];
    const exists = list.includes(evidenceId);
    const nextList = exists ? list.filter((id) => id !== evidenceId) : [...list, evidenceId];
    onSaveSection('buktiPendukung', {
      ...bp,
      evidenceLinks: {
        ...currentLinks,
        [componentKey]: nextList,
      },
    });
  };

  const activeMeta = roleMeta.sectionMeta[activeKey];
  const linkableComponents = roleMeta.relatedComponents.filter((c) => c.value !== 'umum');

  return (
    <div className="space-y-6">
      {/* Component Tabs */}
      <div className={`rounded-xl border p-2 transition-colors ${theme.heroBox}`}>
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-5">
          {SECTION_KEYS.map((key) => {
            const meta = roleMeta.sectionMeta[key];
            const pct = progress.sectionCompletion[key];
            const active = activeKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveKey(key)}
                className={`rounded-lg px-3 py-2.5 text-left transition-colors ${
                  active ? theme.tabActive : theme.tabInactive
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className={active ? 'text-white/80 font-mono' : `${theme.heroBody} font-mono`}>
                    Komponen {meta.number}
                  </span>
                  <span
                    className={`font-mono tabular-nums font-medium ${
                      active ? 'text-white/95' : pct >= 80 ? 'text-[#165B49]' : theme.heroBody
                    }`}
                  >
                    {pct}%
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs font-semibold">{meta.title}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Workspace: Editor (7 cols) + Preview/Assistant (5 cols) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left Editor */}
        <section className="lg:col-span-7 rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E4EAF1] pb-4">
            <div>
              <p className={`font-mono text-xs font-medium ${theme.accentText}`}>
                Komponen {activeMeta.number} dari 05 · Mode {roleMeta.label}
              </p>
              <h2 className={`mt-0.5 font-display text-lg font-bold ${theme.headingText}`}>
                {activeMeta.title}
              </h2>
              <p className="mt-1 text-xs text-[#718096]">{activeMeta.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={() => setShowExample((v) => !v)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E4EAF1] bg-[#F5F8FC] px-3 py-1.5 text-xs font-medium text-[#163A5F] hover:bg-[#E4EAF1]/70 whitespace-nowrap"
            >
              <Lightbulb className="h-3.5 w-3.5 text-[#E8A23A]" />
              <span>{showExample ? 'Sembunyikan Contoh' : 'Contoh & Saran'}</span>
            </button>
          </div>

          {showExample && (
            <div className="rounded-xl border border-[#E4EAF1] bg-[#F5F8FC] p-4 space-y-2.5 text-xs">
              <p className="font-semibold text-[#163A5F]">
                Ilustrasi Contoh Penulisan — {roleMeta.label} ({roleMeta.example.subject})
              </p>
              {activeKey === 'latarBelakang' && (
                <p className="leading-relaxed text-[#243447]">
                  {roleMeta.example.latarBelakang}
                </p>
              )}
              {activeKey === 'tujuan' && (
                <p className="leading-relaxed text-[#243447]">{roleMeta.example.tujuan}</p>
              )}
              {activeKey === 'prosesPelaksanaan' && (
                <p className="leading-relaxed text-[#243447]">
                  Ilustrasi contoh ({roleMeta.example.level}):{' '}
                  {roleMeta.example.prosesRingkas}
                </p>
              )}
              {activeKey === 'hasilDampak' && (
                <p className="leading-relaxed text-[#243447]">
                  Ilustrasi contoh ({roleMeta.example.level}):{' '}
                  {roleMeta.example.hasilCatatan}
                </p>
              )}
              {activeKey === 'buktiPendukung' && (
                <p className="leading-relaxed text-[#243447]">
                  Tautkan minimal satu bukti kondisi awal atau pelaksanaan dan satu bukti hasil/capaian
                  agar setiap klaim dalam dokumentasi Anda memiliki pijakan nyata.
                </p>
              )}
            </div>
          )}

          {/* COMPONENT 1: LATAR BELAKANG */}
          {activeKey === 'latarBelakang' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#F5F8FC] px-4 py-2.5 border border-[#E4EAF1]">
                <span className="text-xs text-[#243447]">
                  Sudah mengisi catatan awal di tahap Identifikasi?
                </span>
                <button
                  type="button"
                  onClick={pullFromDiscoverToLatarBelakang}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2878B5] hover:underline"
                >
                  <Import className="h-3.5 w-3.5" />
                  <span>Salin Catatan dari Identifikasi</span>
                </button>
              </div>

              <div>
                <FieldLabel htmlFor="doc-lb-1" label={fields.lb1} />
                <TextArea
                  id="doc-lb-1"
                  rows={3}
                  value={lb.situasiAwal}
                  onChange={(e) => onSaveSection('latarBelakang', { ...lb, situasiAwal: e.target.value })}
                  placeholder={fields.lb1Ph}
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-lb-2" label={fields.lb2} />
                <TextArea
                  id="doc-lb-2"
                  rows={3}
                  value={lb.masalahSiswa}
                  onChange={(e) => onSaveSection('latarBelakang', { ...lb, masalahSiswa: e.target.value })}
                  placeholder={fields.lb2Ph}
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-lb-3" label={fields.lb3} />
                <TextArea
                  id="doc-lb-3"
                  rows={3}
                  value={lb.alasanPerubahan}
                  onChange={(e) =>
                    onSaveSection('latarBelakang', { ...lb, alasanPerubahan: e.target.value })
                  }
                  placeholder={fields.lb3Ph}
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-lb-4" label={fields.lb4} />
                <TextArea
                  id="doc-lb-4"
                  rows={2}
                  value={lb.buktiMasalah}
                  onChange={(e) => onSaveSection('latarBelakang', { ...lb, buktiMasalah: e.target.value })}
                  placeholder={fields.lb4Ph}
                />
              </div>

              <div>
                <FieldLabel
                  htmlFor="doc-lb-5"
                  label={fields.lb5}
                  hint="Gabungkan keempat poin di atas menjadi 1–2 paragraf cerita yang mengalir."
                />
                <TextArea
                  id="doc-lb-5"
                  rows={4}
                  value={lb.narasiUtuh}
                  onChange={(e) => onSaveSection('latarBelakang', { ...lb, narasiUtuh: e.target.value })}
                  placeholder={fields.lb5Ph}
                />
              </div>
            </div>
          )}

          {/* COMPONENT 2: TUJUAN */}
          {activeKey === 'tujuan' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#F5F8FC] px-4 py-2.5 border border-[#E4EAF1]">
                <span className="text-xs text-[#243447]">
                  Gunakan pernyataan fokus dari tahap Identifikasi sebagai titik awal tujuan.
                </span>
                <button
                  type="button"
                  onClick={pullFromDiscoverToTujuan}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2878B5] hover:underline"
                >
                  <Import className="h-3.5 w-3.5" />
                  <span>Ambil dari Pernyataan Fokus</span>
                </button>
              </div>

              <div>
                <FieldLabel htmlFor="doc-tj-1" label={fields.tj1} hint={fields.tj1Hint} />
                <TextArea
                  id="doc-tj-1"
                  rows={3}
                  value={tj.tujuanUtama}
                  onChange={(e) => onSaveSection('tujuan', { ...tj, tujuanUtama: e.target.value })}
                  placeholder={fields.tj1Ph}
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-tj-2" label={fields.tj2} />
                <TextArea
                  id="doc-tj-2"
                  rows={3}
                  value={tj.perilakuAtauHasil}
                  onChange={(e) =>
                    onSaveSection('tujuan', { ...tj, perilakuAtauHasil: e.target.value })
                  }
                  placeholder={fields.tj2Ph}
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-tj-3" label={fields.tj3} />
                <TextArea
                  id="doc-tj-3"
                  rows={3}
                  value={tj.indikatorKetercapaian}
                  onChange={(e) =>
                    onSaveSection('tujuan', { ...tj, indikatorKetercapaian: e.target.value })
                  }
                  placeholder={fields.tj3Ph}
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-tj-4" label={fields.tj4} />
                <TextArea
                  id="doc-tj-4"
                  rows={3}
                  value={tj.narasiUtuh}
                  onChange={(e) => onSaveSection('tujuan', { ...tj, narasiUtuh: e.target.value })}
                  placeholder={fields.tj4Ph}
                />
              </div>
            </div>
          )}

          {/* COMPONENT 3: PROSES PELAKSANAAN */}
          {activeKey === 'prosesPelaksanaan' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-[#163A5F] border-b border-[#E4EAF1] pb-2">
                  {fields.ppGroupA}
                </h3>
                <div>
                  <FieldLabel htmlFor="doc-pp-1" label={fields.pp1} />
                  <TextArea
                    id="doc-pp-1"
                    rows={2}
                    value={pp.persiapanPerencanaan}
                    onChange={(e) =>
                      onSaveSection('prosesPelaksanaan', {
                        ...pp,
                        persiapanPerencanaan: e.target.value,
                      })
                    }
                    placeholder={fields.pp1Ph}
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <FieldLabel htmlFor="doc-pp-2" label={fields.pp2} />
                    <TextArea
                      id="doc-pp-2"
                      rows={2}
                      value={pp.persiapanSumberBelajar}
                      onChange={(e) =>
                        onSaveSection('prosesPelaksanaan', {
                          ...pp,
                          persiapanSumberBelajar: e.target.value,
                        })
                      }
                      placeholder={fields.pp2Ph}
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="doc-pp-3" label={fields.pp3} />
                    <TextArea
                      id="doc-pp-3"
                      rows={2}
                      value={pp.persiapanMateri}
                      onChange={(e) =>
                        onSaveSection('prosesPelaksanaan', {
                          ...pp,
                          persiapanMateri: e.target.value,
                        })
                      }
                      placeholder={fields.pp3Ph}
                    />
                  </div>
                </div>
                <div>
                  <FieldLabel htmlFor="doc-pp-4" label={fields.pp4} />
                  <TextArea
                    id="doc-pp-4"
                    rows={2}
                    value={pp.persiapanPengelompokan}
                    onChange={(e) =>
                      onSaveSection('prosesPelaksanaan', {
                        ...pp,
                        persiapanPengelompokan: e.target.value,
                      })
                    }
                    placeholder={fields.pp4Ph}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-[#163A5F] border-b border-[#E4EAF1] pb-2">
                  {fields.ppGroupB}
                </h3>
                <div>
                  <FieldLabel htmlFor="doc-pp-5" label={fields.pp5} />
                  <TextArea
                    id="doc-pp-5"
                    rows={2}
                    value={pp.pelaksanaanAwal}
                    onChange={(e) =>
                      onSaveSection('prosesPelaksanaan', { ...pp, pelaksanaanAwal: e.target.value })
                    }
                    placeholder={fields.pp5Ph}
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="doc-pp-6" label={fields.pp6} />
                  <TextArea
                    id="doc-pp-6"
                    rows={4}
                    value={pp.pelaksanaanInti}
                    onChange={(e) =>
                      onSaveSection('prosesPelaksanaan', { ...pp, pelaksanaanInti: e.target.value })
                    }
                    placeholder={fields.pp6Ph}
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="doc-pp-7" label={fields.pp7} />
                  <TextArea
                    id="doc-pp-7"
                    rows={2}
                    value={pp.peranGuruDanSiswa}
                    onChange={(e) =>
                      onSaveSection('prosesPelaksanaan', {
                        ...pp,
                        peranGuruDanSiswa: e.target.value,
                      })
                    }
                    placeholder={fields.pp7Ph}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-[#163A5F] border-b border-[#E4EAF1] pb-2">
                  {fields.ppGroupC}
                </h3>
                <div>
                  <FieldLabel htmlFor="doc-pp-8" label={fields.pp8} />
                  <TextArea
                    id="doc-pp-8"
                    rows={2}
                    value={pp.evaluasiTerjadi}
                    onChange={(e) =>
                      onSaveSection('prosesPelaksanaan', { ...pp, evaluasiTerjadi: e.target.value })
                    }
                    placeholder={fields.pp8Ph}
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="doc-pp-9" label={fields.pp9} />
                  <TextArea
                    id="doc-pp-9"
                    rows={2}
                    value={pp.penyesuaianDilakukan}
                    onChange={(e) =>
                      onSaveSection('prosesPelaksanaan', {
                        ...pp,
                        penyesuaianDilakukan: e.target.value,
                      })
                    }
                    placeholder={fields.pp9Ph}
                  />
                </div>
              </div>
            </div>
          )}

          {/* COMPONENT 4: HASIL DAN DAMPAK */}
          {activeKey === 'hasilDampak' && (
            <div className="space-y-4">
              <div className="rounded-lg border border-[#E4EAF1] bg-[#F5F8FC] px-4 py-3 text-xs leading-relaxed text-[#243447]">
                Tuliskan hasil secara jujur dan berbasis bukti. Tidak semua aspek harus selalu sempurna—mencatat
                bagian yang belum sepenuhnya berhasil membantu dokumentasi Anda tetap dipercaya.
              </div>

              <div>
                <FieldLabel htmlFor="doc-hd-1" label={fields.hd1} />
                <TextArea
                  id="doc-hd-1"
                  rows={2}
                  value={hd.hasilLangsung}
                  onChange={(e) =>
                    onSaveSection('hasilDampak', { ...hd, hasilLangsung: e.target.value })
                  }
                  placeholder={fields.hd1Ph}
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-hd-2" label={fields.hd2} />
                <TextArea
                  id="doc-hd-2"
                  rows={2}
                  value={hd.perubahanPartisipasi}
                  onChange={(e) =>
                    onSaveSection('hasilDampak', { ...hd, perubahanPartisipasi: e.target.value })
                  }
                  placeholder={fields.hd2Ph}
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-hd-3" label={fields.hd3} />
                <TextArea
                  id="doc-hd-3"
                  rows={2}
                  value={hd.perubahanPemahaman}
                  onChange={(e) =>
                    onSaveSection('hasilDampak', { ...hd, perubahanPemahaman: e.target.value })
                  }
                  placeholder={fields.hd3Ph}
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-hd-4" label={fields.hd4} />
                <TextArea
                  id="doc-hd-4"
                  rows={2}
                  value={hd.karyaAtauCapaianSiswa}
                  onChange={(e) =>
                    onSaveSection('hasilDampak', { ...hd, karyaAtauCapaianSiswa: e.target.value })
                  }
                  placeholder={fields.hd4Ph}
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-hd-5" label={fields.hd5} />
                <TextArea
                  id="doc-hd-5"
                  rows={2}
                  value={hd.observasiGuru}
                  onChange={(e) =>
                    onSaveSection('hasilDampak', { ...hd, observasiGuru: e.target.value })
                  }
                  placeholder={fields.hd5Ph}
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-hd-6" label={fields.hd6} />
                <TextArea
                  id="doc-hd-6"
                  rows={2}
                  value={hd.dampakTakTerduga}
                  onChange={(e) =>
                    onSaveSection('hasilDampak', { ...hd, dampakTakTerduga: e.target.value })
                  }
                  placeholder={fields.hd6Ph}
                />
              </div>
            </div>
          )}

          {/* COMPONENT 5: BUKTI PENDUKUNG */}
          {activeKey === 'buktiPendukung' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E4EAF1] bg-[#F5F8FC] p-4">
                <div>
                  <p className="text-sm font-semibold text-[#163A5F]">
                    Tersimpan {evidence.length} Berkas Bukti Lokal
                  </p>
                  <p className="text-xs text-[#718096]">
                    Unggah foto, PDF, DOCX, atau XLSX di Pengelola Bukti lalu kaitkan di bawah ini.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onNavigateEvidence}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium ${theme.accentBtn}`}
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>Kelola / Unggah Bukti</span>
                </button>
              </div>

              <div>
                <FieldLabel htmlFor="doc-bp-1" label={fields.bp1} />
                <TextArea
                  id="doc-bp-1"
                  rows={3}
                  value={bp.ringkasanKeterkaitan}
                  onChange={(e) =>
                    onSaveSection('buktiPendukung', { ...bp, ringkasanKeterkaitan: e.target.value })
                  }
                  placeholder={fields.bp1Ph}
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-bp-2" label={fields.bp2} />
                <TextArea
                  id="doc-bp-2"
                  rows={2}
                  value={bp.catatanPrivasiSiswa}
                  onChange={(e) =>
                    onSaveSection('buktiPendukung', { ...bp, catatanPrivasiSiswa: e.target.value })
                  }
                  placeholder={fields.bp2Ph}
                />
              </div>

              {evidence.length > 0 && (
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-[#163A5F]">
                    Kaitkan Bukti ke Komponen Spesifik
                  </p>
                  <div className="divide-y divide-[#E4EAF1] rounded-xl border border-[#E4EAF1]">
                    {evidence.map((ev) => {
                      const linkedSections = (
                        ['latarBelakang', 'tujuan', 'prosesPelaksanaan', 'hasilDampak'] as const
                      ).filter((secKey) => (bp.evidenceLinks?.[secKey] || []).includes(ev.id));

                      return (
                        <div key={ev.id} className="p-3.5 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-sm font-medium text-[#243447]">
                              {ev.fileName}
                            </span>
                            <span className="text-xs text-[#718096] shrink-0">
                              {linkedSections.length} tautan
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {linkableComponents.map((item) => {
                              const linked = (bp.evidenceLinks?.[item.value] || []).includes(ev.id);
                              return (
                                <button
                                  key={item.value}
                                  type="button"
                                  onClick={() => toggleEvidenceLink(item.value, ev.id)}
                                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                                    linked
                                      ? 'bg-[#258B70] text-white'
                                      : 'border border-[#E4EAF1] bg-white text-[#718096] hover:text-[#243447]'
                                  }`}
                                >
                                  <Link2 className="h-3 w-3" />
                                  <span>{item.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Editor Footer Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4EAF1] pt-4">
            <div className="flex items-center gap-2 text-xs text-[#258B70]">
              <CheckCircle2 className="h-4 w-4" />
              <span>Perubahan tersimpan otomatis secara lokal</span>
            </div>

            <div className="flex items-center gap-2">
              {activeKey !== 'buktiPendukung' ? (
                <button
                  type="button"
                  onClick={() => {
                    const idx = SECTION_KEYS.indexOf(activeKey);
                    if (idx < SECTION_KEYS.length - 1) setActiveKey(SECTION_KEYS[idx + 1]);
                  }}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-medium ${theme.primaryBtn}`}
                >
                  <span>Komponen Berikutnya</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onNavigateReflect}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#258B70] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#1e745d]"
                >
                  <span>Lanjut ke Studio Refleksi</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Right Column: Segmented Toggle between Live Document Preview and AI Prompt Assistant */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-1 rounded-xl border border-[#E4EAF1] bg-white p-1.5">
            <button
              type="button"
              onClick={() => setRightPane('preview')}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                rightPane === 'preview'
                  ? theme.tabActive
                  : 'text-[#718096] hover:text-[#243447]'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Pratinjau Dokumen</span>
            </button>
            <button
              type="button"
              onClick={() => setRightPane('assistant')}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                rightPane === 'assistant'
                  ? theme.tabActive
                  : 'text-[#718096] hover:text-[#243447]'
              }`}
            >
              <Bot className="h-3.5 w-3.5" />
              <span>Asisten Instruksi AI</span>
            </button>
          </div>

          {rightPane === 'preview' ? (
            <div className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-5">
              <div className="border-b border-[#E4EAF1] pb-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-medium ${theme.accentText}`}>
                    Pratinjau Langsung ({roleMeta.label})
                  </span>
                  <FileText className="h-4 w-4 text-[#718096]" />
                </div>
                <h3 className={`mt-1 font-display text-base font-bold ${theme.headingText}`}>
                  {project.title}
                </h3>
                <p className="text-xs text-[#718096]">
                  {project.subject} · {project.educationalLevel}
                </p>
                <div className="mt-3">
                  <ProgressBar value={progress.documentPercent} tone={theme.progressTone} showLabel />
                </div>
              </div>

              <div className="space-y-4 text-xs leading-relaxed text-[#243447] max-h-[600px] overflow-y-auto pr-1">
                <div>
                  <h4 className="font-semibold text-[#163A5F]">
                    1. {roleMeta.sectionMeta.latarBelakang.title}
                  </h4>
                  <p className="mt-1 whitespace-pre-line text-[#243447]">
                    {lb.narasiUtuh ||
                      [lb.situasiAwal, lb.masalahSiswa, lb.alasanPerubahan, lb.buktiMasalah]
                        .filter(Boolean)
                        .join('\n\n') || (
                        <span className="italic text-[#718096]">Belum diisi</span>
                      )}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#163A5F]">
                    2. {roleMeta.sectionMeta.tujuan.title}
                  </h4>
                  <p className="mt-1 whitespace-pre-line">
                    {tj.narasiUtuh ||
                      [tj.tujuanUtama, tj.perilakuAtauHasil, tj.indikatorKetercapaian]
                        .filter(Boolean)
                        .join('\n\n') || (
                        <span className="italic text-[#718096]">Belum diisi</span>
                      )}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#163A5F]">
                    3. {roleMeta.sectionMeta.prosesPelaksanaan.title}
                  </h4>
                  <p className="mt-1 whitespace-pre-line">
                    {[
                      pp.persiapanPerencanaan,
                      pp.pelaksanaanAwal,
                      pp.pelaksanaanInti,
                      pp.penyesuaianDilakukan,
                    ]
                      .filter(Boolean)
                      .join('\n\n') || <span className="italic text-[#718096]">Belum diisi</span>}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#163A5F]">
                    4. {roleMeta.sectionMeta.hasilDampak.title}
                  </h4>
                  <p className="mt-1 whitespace-pre-line">
                    {[
                      hd.hasilLangsung,
                      hd.perubahanPartisipasi,
                      hd.perubahanPemahaman,
                      hd.observasiGuru,
                    ]
                      .filter(Boolean)
                      .join('\n\n') || <span className="italic text-[#718096]">Belum diisi</span>}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-[#163A5F]">
                    5. {roleMeta.sectionMeta.buktiPendukung.title} ({evidence.length} berkas)
                  </h4>
                  {evidence.length > 0 ? (
                    <ul className="mt-1 list-disc pl-4 space-y-1 text-[#718096]">
                      {evidence.map((ev) => (
                        <li key={ev.id}>{ev.fileName}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 italic text-[#718096]">Belum ada berkas bukti terunggah</p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <AiAssistantPanel
              activeSectionKey={activeKey}
              profile={profile}
              project={project}
              sections={sections}
              evidence={evidence}
              reflection={reflection}
            />
          )}
        </aside>
      </div>
    </div>
  );
}
