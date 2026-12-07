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
import {
  DOCUMENTATION_SECTION_META,
  ILLUSTRATION_EXAMPLES,
  createEmptySectionContent,
} from '../services/defaults';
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

  const activeMeta = DOCUMENTATION_SECTION_META[activeKey];

  return (
    <div className="space-y-6">
      {/* Component Tabs */}
      <div className="rounded-xl border border-[#8BB8DC] bg-[#A9CEEA] p-2">
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-5">
          {SECTION_KEYS.map((key) => {
            const meta = DOCUMENTATION_SECTION_META[key];
            const pct = progress.sectionCompletion[key];
            const active = activeKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveKey(key)}
                className={`rounded-lg px-3 py-2.5 text-left transition-colors ${
                  active ? 'bg-[#163A5F] text-white' : 'text-[#163A5F] hover:bg-white/55'
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className={active ? 'text-white/80 font-mono' : 'text-[#1E3A54] font-mono'}>
                    Komponen {meta.number}
                  </span>
                  <span
                    className={`font-mono tabular-nums font-medium ${
                      active ? 'text-white/95' : pct >= 80 ? 'text-[#165B49]' : 'text-[#1E3A54]'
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
              <p className="font-mono text-xs font-medium text-[#2878B5]">
                Komponen {activeMeta.number} dari 05
              </p>
              <h2 className="mt-0.5 font-display text-lg font-bold text-[#163A5F]">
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
                Ilustrasi Contoh Penulisan (Bukan Data Nyata)
              </p>
              {activeKey === 'latarBelakang' && (
                <p className="leading-relaxed text-[#243447]">
                  {ILLUSTRATION_EXAMPLES[0].latarBelakang}
                </p>
              )}
              {activeKey === 'tujuan' && (
                <p className="leading-relaxed text-[#243447]">{ILLUSTRATION_EXAMPLES[0].tujuan}</p>
              )}
              {activeKey === 'prosesPelaksanaan' && (
                <p className="leading-relaxed text-[#243447]">
                  Ilustrasi contoh ({ILLUSTRATION_EXAMPLES[1].level}):{' '}
                  {ILLUSTRATION_EXAMPLES[1].prosesRingkas}
                </p>
              )}
              {activeKey === 'hasilDampak' && (
                <p className="leading-relaxed text-[#243447]">
                  Ilustrasi contoh ({ILLUSTRATION_EXAMPLES[1].level}):{' '}
                  {ILLUSTRATION_EXAMPLES[1].hasilCatatan}
                </p>
              )}
              {activeKey === 'buktiPendukung' && (
                <p className="leading-relaxed text-[#243447]">
                  Tautkan minimal satu bukti kondisi awal atau pelaksanaan dan satu bukti karya/hasil
                  belajar siswa agar setiap klaim dalam dokumentasi Anda memiliki pijakan nyata.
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
                <FieldLabel
                  htmlFor="doc-lb-1"
                  label="1. Bagaimana situasi awal kelas sebelum perubahan?"
                />
                <TextArea
                  id="doc-lb-1"
                  rows={3}
                  value={lb.situasiAwal}
                  onChange={(e) => onSaveSection('latarBelakang', { ...lb, situasiAwal: e.target.value })}
                  placeholder="Ceritakan konteks kelas, jumlah/karakter siswa secara umum, dan pola pembelajaran sebelumnya..."
                />
              </div>

              <div>
                <FieldLabel
                  htmlFor="doc-lb-2"
                  label="2. Masalah belajar spesifik apa yang dialami peserta didik?"
                />
                <TextArea
                  id="doc-lb-2"
                  rows={3}
                  value={lb.masalahSiswa}
                  onChange={(e) => onSaveSection('latarBelakang', { ...lb, masalahSiswa: e.target.value })}
                  placeholder="Jelaskan kesulitan nyata yang tampak pada proses atau hasil belajar siswa..."
                />
              </div>

              <div>
                <FieldLabel
                  htmlFor="doc-lb-3"
                  label="3. Mengapa Anda merasa perlu melakukan perubahan?"
                />
                <TextArea
                  id="doc-lb-3"
                  rows={3}
                  value={lb.alasanPerubahan}
                  onChange={(e) =>
                    onSaveSection('latarBelakang', { ...lb, alasanPerubahan: e.target.value })
                  }
                  placeholder="Apa urgensi atau kebutuhan siswa yang mendorong Anda mencoba pendekatan baru?"
                />
              </div>

              <div>
                <FieldLabel
                  htmlFor="doc-lb-4"
                  label="4. Bukti awal apa yang menunjukkan masalah tersebut memang terjadi?"
                />
                <TextArea
                  id="doc-lb-4"
                  rows={2}
                  value={lb.buktiMasalah}
                  onChange={(e) => onSaveSection('latarBelakang', { ...lb, buktiMasalah: e.target.value })}
                  placeholder="Misalnya: catatan pengamatan kelas, hasil kuis diagnostik, atau contoh tugas siswa sebelumnya..."
                />
              </div>

              <div>
                <FieldLabel
                  htmlFor="doc-lb-5"
                  label="Paragraf Narasi Utuh Latar Belakang (Opsional — untuk laporan)"
                  hint="Gabungkan keempat poin di atas menjadi 1–2 paragraf cerita yang mengalir."
                />
                <TextArea
                  id="doc-lb-5"
                  rows={4}
                  value={lb.narasiUtuh}
                  onChange={(e) => onSaveSection('latarBelakang', { ...lb, narasiUtuh: e.target.value })}
                  placeholder="Tulis paragraf latar belakang yang utuh dan siap dibaca guru lain..."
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
                <FieldLabel
                  htmlFor="doc-tj-1"
                  label="1. Apa yang ingin Anda capai melalui praktik baik ini?"
                  hint="Usahakan spesifik, realistis, dan terkait langsung dengan masalah di Latar Belakang."
                />
                <TextArea
                  id="doc-tj-1"
                  rows={3}
                  value={tj.tujuanUtama}
                  onChange={(e) => onSaveSection('tujuan', { ...tj, tujuanUtama: e.target.value })}
                  placeholder="Contoh: Membantu siswa kelas V mampu menjelaskan alasan pemilihan langkah penyelesaian soal cerita..."
                />
              </div>

              <div>
                <FieldLabel
                  htmlFor="doc-tj-2"
                  label="2. Perilaku belajar atau hasil belajar apa yang diharapkan membaik?"
                />
                <TextArea
                  id="doc-tj-2"
                  rows={3}
                  value={tj.perilakuAtauHasil}
                  onChange={(e) =>
                    onSaveSection('tujuan', { ...tj, perilakuAtauHasil: e.target.value })
                  }
                  placeholder="Contoh: Keberanian bertanya saat diskusi kelompok, ketepatan menyusun argumen, atau ketertiban praktik..."
                />
              </div>

              <div>
                <FieldLabel
                  htmlFor="doc-tj-3"
                  label="3. Bagaimana ketercapaian tujuan tersebut dapat diamati atau diukur?"
                />
                <TextArea
                  id="doc-tj-3"
                  rows={3}
                  value={tj.indikatorKetercapaian}
                  onChange={(e) =>
                    onSaveSection('tujuan', { ...tj, indikatorKetercapaian: e.target.value })
                  }
                  placeholder="Contoh: Terlihat melalui catatan observasi partisipasi, rubrik produk karya, dan hasil latihan mandiri..."
                />
              </div>

              <div>
                <FieldLabel
                  htmlFor="doc-tj-4"
                  label="Rumusan Tujuan Ringkas (Untuk bagian inti laporan)"
                />
                <TextArea
                  id="doc-tj-4"
                  rows={3}
                  value={tj.narasiUtuh}
                  onChange={(e) => onSaveSection('tujuan', { ...tj, narasiUtuh: e.target.value })}
                  placeholder="Tulis rumusan tujuan yang ringkas dan jelas..."
                />
              </div>
            </div>
          )}

          {/* COMPONENT 3: PROSES PELAKSANAAN */}
          {activeKey === 'prosesPelaksanaan' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-[#163A5F] border-b border-[#E4EAF1] pb-2">
                  A. Tahap Persiapan
                </h3>
                <div>
                  <FieldLabel htmlFor="doc-pp-1" label="Perencanaan pembelajaran" />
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
                    placeholder="Bagaimana Anda merancang alur pertemuan, alokasi waktu, atau penyesuaian modul ajar?"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <FieldLabel htmlFor="doc-pp-2" label="Sumber belajar & media" />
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
                      placeholder="Alat peraga, kartu soal, video, atau benda di sekitar..."
                    />
                  </div>
                  <div>
                    <FieldLabel htmlFor="doc-pp-3" label="Materi ajar & LKPD" />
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
                      placeholder="Materi atau lembar panduan apa yang disiapkan?"
                    />
                  </div>
                </div>
                <div>
                  <FieldLabel htmlFor="doc-pp-4" label="Pengelompokan / pengaturan ruang siswa" />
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
                    placeholder="Misalnya: berpasangan, kelompok heterogen 4 orang, atau rotasi stasiun belajar..."
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-[#163A5F] border-b border-[#E4EAF1] pb-2">
                  B. Tahap Pelaksanaan (Ceritakan Secara Runtut)
                </h3>
                <div>
                  <FieldLabel htmlFor="doc-pp-5" label="Kegiatan awal / pembuka" />
                  <TextArea
                    id="doc-pp-5"
                    rows={2}
                    value={pp.pelaksanaanAwal}
                    onChange={(e) =>
                      onSaveSection('prosesPelaksanaan', { ...pp, pelaksanaanAwal: e.target.value })
                    }
                    placeholder="Bagaimana Anda membuka pembelajaran, memantik rasa ingin tahu, atau menyepakati aturan belajar?"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="doc-pp-6" label="Kegiatan inti pembelajaran" />
                  <TextArea
                    id="doc-pp-6"
                    rows={4}
                    value={pp.pelaksanaanInti}
                    onChange={(e) =>
                      onSaveSection('prosesPelaksanaan', { ...pp, pelaksanaanInti: e.target.value })
                    }
                    placeholder="Jelaskan langkah demi langkah kegiatan inti yang dilakukan siswa di kelas..."
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="doc-pp-7" label="Peran guru dan peran siswa" />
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
                    placeholder="Apa yang dilakukan guru selama siswa beraktivitas, dan bagaimana siswa mengambil peran aktif?"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-[#163A5F] border-b border-[#E4EAF1] pb-2">
                  C. Evaluasi dan Penyesuaian di Kelas
                </h3>
                <div>
                  <FieldLabel
                    htmlFor="doc-pp-8"
                    label="Apa yang sebenarnya terjadi selama pelaksanaan?"
                  />
                  <TextArea
                    id="doc-pp-8"
                    rows={2}
                    value={pp.evaluasiTerjadi}
                    onChange={(e) =>
                      onSaveSection('prosesPelaksanaan', { ...pp, evaluasiTerjadi: e.target.value })
                    }
                    placeholder="Ceritakan dinamika nyata, termasuk hal yang berjalan lancar maupun hambatan mendadak..."
                  />
                </div>
                <div>
                  <FieldLabel
                    htmlFor="doc-pp-9"
                    label="Penyesuaian apa yang perlu Anda lakukan saat itu?"
                  />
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
                    placeholder="Contoh: menambah waktu diskusi, memberi contoh tambahan bagi kelompok tertentu, atau mengubah instruksi..."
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
                <FieldLabel htmlFor="doc-hd-1" label="1. Hasil pembelajaran langsung yang terlihat" />
                <TextArea
                  id="doc-hd-1"
                  rows={2}
                  value={hd.hasilLangsung}
                  onChange={(e) =>
                    onSaveSection('hasilDampak', { ...hd, hasilLangsung: e.target.value })
                  }
                  placeholder="Hasil asesmen, ketuntasan tugas, atau capaian langsung yang terjadi setelah praktik diterapkan..."
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-hd-2" label="2. Perubahan partisipasi siswa" />
                <TextArea
                  id="doc-hd-2"
                  rows={2}
                  value={hd.perubahanPartisipasi}
                  onChange={(e) =>
                    onSaveSection('hasilDampak', { ...hd, perubahanPartisipasi: e.target.value })
                  }
                  placeholder="Bagaimana keaktifan bertanya, kerja sama, atau keterlibatan siswa dibandingkan sebelumnya?"
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-hd-3" label="3. Perubahan pemahaman siswa" />
                <TextArea
                  id="doc-hd-3"
                  rows={2}
                  value={hd.perubahanPemahaman}
                  onChange={(e) =>
                    onSaveSection('hasilDampak', { ...hd, perubahanPemahaman: e.target.value })
                  }
                  placeholder="Konsep apa yang tampak lebih dipahami siswa, dan konsep mana yang masih perlu pendampingan?"
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-hd-4" label="4. Karya atau capaian nyata peserta didik" />
                <TextArea
                  id="doc-hd-4"
                  rows={2}
                  value={hd.karyaAtauCapaianSiswa}
                  onChange={(e) =>
                    onSaveSection('hasilDampak', { ...hd, karyaAtauCapaianSiswa: e.target.value })
                  }
                  placeholder="Jelaskan bentuk karya, proyek, tulisan, atau produk belajar siswa yang dihasilkan..."
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-hd-5" label="5. Catatan observasi guru" />
                <TextArea
                  id="doc-hd-5"
                  rows={2}
                  value={hd.observasiGuru}
                  onChange={(e) =>
                    onSaveSection('hasilDampak', { ...hd, observasiGuru: e.target.value })
                  }
                  placeholder="Pengamatan pribadi Anda terhadap suasana kelas dan respons siswa..."
                />
              </div>

              <div>
                <FieldLabel htmlFor="doc-hd-6" label="6. Hasil atau dampak tak terduga (jika ada)" />
                <TextArea
                  id="doc-hd-6"
                  rows={2}
                  value={hd.dampakTakTerduga}
                  onChange={(e) =>
                    onSaveSection('hasilDampak', { ...hd, dampakTakTerduga: e.target.value })
                  }
                  placeholder="Apakah muncul dampak positif atau tantangan baru yang tidak Anda perkirakan sebelumnya?"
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
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#2878B5] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#21669a]"
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>Kelola / Unggah Bukti</span>
                </button>
              </div>

              <div>
                <FieldLabel
                  htmlFor="doc-bp-1"
                  label="Ringkasan Keterkaitan Bukti dengan Dokumentasi"
                />
                <TextArea
                  id="doc-bp-1"
                  rows={3}
                  value={bp.ringkasanKeterkaitan}
                  onChange={(e) =>
                    onSaveSection('buktiPendukung', { ...bp, ringkasanKeterkaitan: e.target.value })
                  }
                  placeholder="Jelaskan bagaimana berkas bukti yang Anda lampirkan mendukung uraian di Latar Belakang, Proses, dan Hasil..."
                />
              </div>

              <div>
                <FieldLabel
                  htmlFor="doc-bp-2"
                  label="Catatan Privasi & Persetujuan Foto/Karya Siswa"
                />
                <TextArea
                  id="doc-bp-2"
                  rows={2}
                  value={bp.catatanPrivasiSiswa}
                  onChange={(e) =>
                    onSaveSection('buktiPendukung', { ...bp, catatanPrivasiSiswa: e.target.value })
                  }
                  placeholder="Contoh: Nama siswa pada lembar karya telah disamarkan dan foto kelas hanya digunakan untuk keperluan pelatihan..."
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
                            {(
                              [
                                { k: 'latarBelakang', label: 'Latar Belakang' },
                                { k: 'tujuan', label: 'Tujuan' },
                                { k: 'prosesPelaksanaan', label: 'Proses' },
                                { k: 'hasilDampak', label: 'Hasil & Dampak' },
                              ] as const
                            ).map((item) => {
                              const linked = (bp.evidenceLinks?.[item.k] || []).includes(ev.id);
                              return (
                                <button
                                  key={item.k}
                                  type="button"
                                  onClick={() => toggleEvidenceLink(item.k, ev.id)}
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
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#163A5F] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#1e4d7d]"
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
                  ? 'bg-[#163A5F] text-white'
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
                  ? 'bg-[#163A5F] text-white'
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
                  <span className="text-xs font-medium text-[#2878B5]">Pratinjau Langsung</span>
                  <FileText className="h-4 w-4 text-[#718096]" />
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-[#163A5F]">
                  {project.title}
                </h3>
                <p className="text-xs text-[#718096]">
                  {project.subject} · {project.educationalLevel}
                </p>
                <div className="mt-3">
                  <ProgressBar value={progress.documentPercent} tone="teal" showLabel />
                </div>
              </div>

              <div className="space-y-4 text-xs leading-relaxed text-[#243447] max-h-[600px] overflow-y-auto pr-1">
                <div>
                  <h4 className="font-semibold text-[#163A5F]">1. Latar Belakang</h4>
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
                  <h4 className="font-semibold text-[#163A5F]">2. Tujuan</h4>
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
                  <h4 className="font-semibold text-[#163A5F]">3. Proses Pelaksanaan</h4>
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
                  <h4 className="font-semibold text-[#163A5F]">4. Hasil dan Dampak</h4>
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
                    5. Bukti Pendukung ({evidence.length} berkas)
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
