import React, { useEffect, useMemo, useState } from 'react';
import {
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  HardDrive,
  Image as ImageIcon,
  LayoutGrid,
  List,
  ShieldAlert,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  EVIDENCE_CATEGORIES,
  RELATED_COMPONENTS,
} from '../services/defaults';
import { triggerBlobDownload } from '../services/exportService';
import {
  formatBytes,
  formatDateTimeID,
  getLocalStorageStats,
} from '../services/progressService';
import type {
  EvidenceCategory,
  EvidenceFileRecord,
  RelatedComponent,
} from '../types/praktika';
import { ConfirmDialog, EmptyStateCard, FieldLabel, TextArea, TextInput } from './ui';

interface EvidenceViewProps {
  projectId: string;
  evidence: EvidenceFileRecord[];
  totalStorageBytes: number;
  onUploadEvidence: (
    files: File[],
    meta: {
      category: EvidenceCategory;
      relatedComponent: RelatedComponent;
      description: string;
      consentConfirmed: boolean;
      privacyChecked: boolean;
    }
  ) => Promise<void>;
  onUpdateEvidence: (
    id: string,
    updates: Partial<
      Pick<EvidenceFileRecord, 'category' | 'description' | 'relatedComponent'>
    >
  ) => Promise<void>;
  onDeleteEvidence: (id: string) => Promise<void>;
}

const ACCEPTED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.pdf', '.docx', '.xlsx'];

function isImageMime(mime: string, name: string): boolean {
  if (mime.startsWith('image/')) return true;
  return /\.(jpg|jpeg|png|webp)$/i.test(name);
}

function fileExtLabel(name: string): string {
  const parts = name.split('.');
  return parts.length > 1 ? parts[parts.length - 1].toUpperCase() : 'BERKAS';
}

function ImageThumbnail({
  blob,
  alt,
  className = '',
}: {
  blob: Blob;
  alt: string;
  className?: string;
}) {
  const [url, setUrl] = useState<string>('');

  useEffect(() => {
    const objectUrl = URL.createObjectURL(blob);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [blob]);

  if (!url) {
    return <div className={`bg-[#F5F8FC] ${className}`} />;
  }

  return <img src={url} alt={alt} className={`object-cover ${className}`} />;
}

export function EvidenceView({
  evidence,
  totalStorageBytes,
  onUploadEvidence,
  onUpdateEvidence,
  onDeleteEvidence,
}: EvidenceViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<EvidenceCategory | 'all'>('all');
  const [viewMode, setViewMode] = useState<'gallery' | 'list'>('gallery');
  const [uploadCategory, setUploadCategory] = useState<EvidenceCategory>('implementation');
  const [uploadRelated, setUploadRelated] = useState<RelatedComponent>('prosesPelaksanaan');
  const [uploadDesc, setUploadDesc] = useState('');
  const [privacyChecked, setPrivacyChecked] = useState(false);
  const [consentConfirmed, setConsentConfirmed] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [uploading, setUploading] = useState(false);

  const [previewItem, setPreviewItem] = useState<EvidenceFileRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<EvidenceFileRecord | null>(null);
  const [storageInfo, setStorageInfo] = useState<{
    evidenceBytes: number;
    quotaBytes?: number;
    usageBytes?: number;
  }>({ evidenceBytes: totalStorageBytes });

  useEffect(() => {
    getLocalStorageStats(totalStorageBytes).then(setStorageInfo);
  }, [totalStorageBytes, evidence.length]);

  const filteredEvidence = useMemo(() => {
    if (categoryFilter === 'all') return evidence;
    return evidence.filter((e) => e.category === categoryFilter);
  }, [evidence, categoryFilter]);

  const imageEvidence = useMemo(
    () => filteredEvidence.filter((e) => isImageMime(e.mimeType, e.fileName)),
    [filteredEvidence]
  );

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setUploadError('');

    const files = Array.from(fileList);
    const invalid = files.filter((f) => {
      const lower = f.name.toLowerCase();
      return !ACCEPTED_EXTENSIONS.some((ext) => lower.endsWith(ext));
    });

    if (invalid.length > 0) {
      setUploadError(
        `Format tidak didukung untuk: ${invalid.map((f) => f.name).join(', ')}. Gunakan JPG, PNG, WebP, PDF, DOCX, atau XLSX.`
      );
      return;
    }

    const oversized = files.filter((f) => f.size > 25 * 1024 * 1024);
    if (oversized.length > 0) {
      setUploadError(
        `Berkas terlalu besar (>25 MB): ${oversized
          .map((f) => f.name)
          .join(', ')}. Mohon perkecil ukuran berkas agar penyimpanan peramban tetap stabil.`
      );
      return;
    }

    setUploading(true);
    try {
      await onUploadEvidence(files, {
        category: uploadCategory,
        relatedComponent: uploadRelated,
        description: uploadDesc.trim(),
        consentConfirmed,
        privacyChecked,
      });
      setUploadDesc('');
    } catch {
      setUploadError('Gagal menyimpan berkas ke penyimpanan lokal.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Privacy & Ethics Notice */}
      <div className="rounded-xl border border-[#E8A23A]/50 bg-[#FFF9EE] p-5 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3 max-w-3xl">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#B4690E]" />
          <div className="space-y-1 text-xs leading-relaxed text-[#243447]">
            <p className="font-semibold text-[#163A5F]">
              Etika Privasi &amp; Keamanan Bukti Pembelajaran
            </p>
            <p>
              Seluruh berkas disimpan secara lokal di peramban perangkat ini dan tidak pernah diunggah
              otomatis ke internet. Samarkan nama lengkap, nomor induk, atau wajah peserta didik jika
              diperlukan, pastikan izin penggunaan foto pembelajaran telah diperoleh, dan hindari
              menampilkan data sensitif siswa pada laporan yang dibagikan ke publik.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#243447] shrink-0">
          <HardDrive className="h-4 w-4 text-[#2878B5]" />
          <span className="tabular-nums">
            Total Bukti: <strong>{formatBytes(storageInfo.evidenceBytes)}</strong>
            {storageInfo.quotaBytes ? ` / ${formatBytes(storageInfo.quotaBytes)}` : ''}
          </span>
        </div>
      </div>

      {/* Upload Box */}
      <section className="rounded-xl border border-[#E4EAF1] bg-white p-6 space-y-5">
        <div>
          <h2 className="font-display text-lg font-bold text-[#163A5F]">
            Unggah Bukti Praktik Baik
          </h2>
          <p className="mt-0.5 text-xs text-[#718096]">
            Format yang didukung: JPG, JPEG, PNG, WebP, PDF, DOCX, XLSX (maksimal 25 MB per berkas).
          </p>
        </div>

        {uploadError && (
          <div
            role="alert"
            className="rounded-lg border border-[#D9534F]/30 bg-[#D9534F]/10 px-4 py-3 text-xs text-[#D9534F]"
          >
            {uploadError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <FieldLabel htmlFor="ev-cat" label="Kategori Bukti" />
            <select
              id="ev-cat"
              value={uploadCategory}
              onChange={(e) => setUploadCategory(e.target.value as EvidenceCategory)}
              className="w-full min-h-10 rounded-lg border border-[#B4C1CD] bg-[#CFD8E0] px-3 py-2 text-sm text-[#163A5F] focus:border-[#163A5F] focus:bg-[#DCE4EB] focus:outline-none"
            >
              {EVIDENCE_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <FieldLabel htmlFor="ev-rel" label="Terkait Komponen Dokumentasi" />
            <select
              id="ev-rel"
              value={uploadRelated}
              onChange={(e) => setUploadRelated(e.target.value as RelatedComponent)}
              className="w-full min-h-10 rounded-lg border border-[#B4C1CD] bg-[#CFD8E0] px-3 py-2 text-sm text-[#163A5F] focus:border-[#163A5F] focus:bg-[#DCE4EB] focus:outline-none"
            >
              {RELATED_COMPONENTS.map((rc) => (
                <option key={rc.value} value={rc.value}>
                  {rc.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <FieldLabel htmlFor="ev-desc" label="Keterangan Singkat (Opsional)" />
            <TextInput
              id="ev-desc"
              value={uploadDesc}
              onChange={(e) => setUploadDesc(e.target.value)}
              placeholder="Contoh: Foto diskusi kelompok pertemuan ke-2"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 text-xs text-[#243447]">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={privacyChecked}
              onChange={(e) => setPrivacyChecked(e.target.checked)}
              className="h-4 w-4 rounded border-[#E4EAF1] text-[#163A5F]"
            />
            <span>
              Saya telah memeriksa bahwa informasi pribadi sensitif peserta didik tidak terlihat
              secara terbuka.
            </span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={consentConfirmed}
              onChange={(e) => setConsentConfirmed(e.target.checked)}
              className="h-4 w-4 rounded border-[#E4EAF1] text-[#163A5F]"
            />
            <span>
              Untuk foto kegiatan siswa, saya memastikan penggunaannya sesuai persetujuan sekolah /
              orang tua.
            </span>
          </label>
        </div>

        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#163A5F]/40 bg-[#A9CEEA]/55 px-6 py-8 text-center transition-colors hover:bg-[#A9CEEA]/80">
          <Upload className="h-6 w-6 text-[#163A5F]" />
          <span className="mt-2 text-sm font-semibold text-[#163A5F]">
            {uploading ? 'Menyimpan berkas ke penyimpanan lokal...' : 'Pilih Berkas untuk Diunggah'}
          </span>
          <span className="mt-1 text-xs text-[#1E3A54]">
            Anda dapat memilih satu atau beberapa berkas sekaligus.
          </span>
          <input
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.webp,.pdf,.docx,.xlsx"
            onChange={(e) => {
              handleFilesSelected(e.target.files);
              e.target.value = '';
            }}
            className="hidden"
          />
        </label>
      </section>

      {/* Filter & View Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              categoryFilter === 'all'
                ? 'bg-[#163A5F] text-white'
                : 'border border-[#E4EAF1] bg-white text-[#243447] hover:bg-[#F5F8FC]'
            }`}
          >
            Semua ({evidence.length})
          </button>
          {EVIDENCE_CATEGORIES.map((c) => {
            const count = evidence.filter((e) => e.category === c.value).length;
            const active = categoryFilter === c.value;
            return (
              <button
                key={c.value}
                type="button"
                onClick={() => setCategoryFilter(c.value)}
                className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#163A5F] text-white'
                    : 'border border-[#E4EAF1] bg-white text-[#243447] hover:bg-[#F5F8FC]'
                }`}
              >
                {c.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[#E4EAF1] bg-white p-1">
          <button
            type="button"
            onClick={() => setViewMode('gallery')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
              viewMode === 'gallery' ? 'bg-[#F5F8FC] text-[#163A5F]' : 'text-[#718096]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Galeri &amp; Dokumen</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
              viewMode === 'list' ? 'bg-[#F5F8FC] text-[#163A5F]' : 'text-[#718096]'
            }`}
          >
            <List className="h-3.5 w-3.5" />
            <span>Daftar Lengkap</span>
          </button>
        </div>
      </div>

      {/* Content */}
      {filteredEvidence.length === 0 ? (
        <EmptyStateCard
          icon={<ImageIcon className="h-7 w-7" />}
          title="Belum Ada Berkas Bukti di Kategori Ini"
          description="Unggah foto kegiatan belajar, contoh karya siswa, catatan asesmen, atau dokumen pendukung lain untuk memperkuat klaim praktik baik Anda."
        />
      ) : (
        <div className="space-y-6">
          {/* Visual Image Gallery when in gallery mode */}
          {viewMode === 'gallery' && imageEvidence.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-sm font-semibold text-[#0E2944]">
                Galeri Foto Bukti ({imageEvidence.length})
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {imageEvidence.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-xl border border-[#E4EAF1] bg-white flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      className="group relative h-44 w-full overflow-hidden bg-[#F5F8FC] text-left"
                    >
                      <ImageThumbnail
                        blob={item.blob}
                        alt={item.fileName}
                        className="h-full w-full transition-transform duration-200 group-hover:scale-105"
                      />
                    </button>

                    <div className="flex-1 p-4 space-y-3">
                      <div>
                        <p className="truncate text-sm font-semibold text-[#163A5F]">
                          {item.fileName}
                        </p>
                        <p className="mt-0.5 text-xs text-[#718096] tabular-nums">
                          {fileExtLabel(item.fileName)} · {formatBytes(item.fileSize)} ·{' '}
                          {formatDateTimeID(item.uploadedAt)}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <select
                          aria-label="Kategori bukti"
                          value={item.category}
                          onChange={(e) =>
                            onUpdateEvidence(item.id, {
                              category: e.target.value as EvidenceCategory,
                            })
                          }
                          className="w-full rounded-lg border border-[#B4C1CD] bg-[#CFD8E0] px-2.5 py-1.5 text-xs text-[#163A5F] focus:border-[#163A5F] focus:outline-none"
                        >
                          {EVIDENCE_CATEGORIES.map((c) => (
                            <option key={c.value} value={c.value}>
                              {c.label}
                            </option>
                          ))}
                        </select>

                        <TextArea
                          rows={2}
                          value={item.description}
                          onChange={(e) =>
                            onUpdateEvidence(item.id, { description: e.target.value })
                          }
                          placeholder="Tambahkan keterangan foto..."
                          className="text-xs py-1.5"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-[#E4EAF1]">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setPreviewItem(item)}
                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#2878B5] hover:bg-[#F5F8FC]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Lihat</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => triggerBlobDownload(item.blob, item.fileName)}
                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#243447] hover:bg-[#F5F8FC]"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Unduh</span>
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          aria-label={`Hapus ${item.fileName}`}
                          className="rounded-md p-1.5 text-[#718096] hover:bg-[#D9534F]/10 hover:text-[#D9534F]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Document / Full List View */}
          {(viewMode === 'list' ||
            filteredEvidence.some((e) => !isImageMime(e.mimeType, e.fileName))) && (
            <section className="rounded-xl border border-[#E4EAF1] bg-white overflow-hidden">
              <div className="border-b border-[#E4EAF1] px-5 py-3.5">
                <h3 className="text-sm font-semibold text-[#163A5F]">
                  {viewMode === 'list'
                    ? `Daftar Seluruh Berkas Bukti (${filteredEvidence.length})`
                    : 'Berkas Dokumen & Lembar Kerja'}
                </h3>
              </div>

              <div className="divide-y divide-[#E4EAF1]">
                {(viewMode === 'list'
                  ? filteredEvidence
                  : filteredEvidence.filter((e) => !isImageMime(e.mimeType, e.fileName))
                ).map((item) => {
                  const isImg = isImageMime(item.mimeType, item.fileName);
                  const isSheet = /\.xlsx$/i.test(item.fileName);
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5F8FC] text-[#2878B5] border border-[#E4EAF1]">
                          {isImg ? (
                            <ImageIcon className="h-5 w-5" />
                          ) : isSheet ? (
                            <FileSpreadsheet className="h-5 w-5 text-[#258B70]" />
                          ) : (
                            <FileText className="h-5 w-5" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1 space-y-2">
                          <div>
                            <p className="truncate text-sm font-semibold text-[#163A5F]">
                              {item.fileName}
                            </p>
                            <p className="text-xs text-[#718096] tabular-nums">
                              {fileExtLabel(item.fileName)} · {formatBytes(item.fileSize)} · Diunggah{' '}
                              {formatDateTimeID(item.uploadedAt)}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            <select
                              aria-label="Ubah kategori"
                              value={item.category}
                              onChange={(e) =>
                                onUpdateEvidence(item.id, {
                                  category: e.target.value as EvidenceCategory,
                                })
                              }
                              className="rounded-lg border border-[#B4C1CD] bg-[#CFD8E0] px-2.5 py-1.5 text-xs text-[#163A5F] focus:border-[#163A5F] focus:outline-none"
                            >
                              {EVIDENCE_CATEGORIES.map((c) => (
                                <option key={c.value} value={c.value}>
                                  {c.label}
                                </option>
                              ))}
                            </select>

                            <select
                              aria-label="Komponen terkait"
                              value={item.relatedComponent}
                              onChange={(e) =>
                                onUpdateEvidence(item.id, {
                                  relatedComponent: e.target.value as RelatedComponent,
                                })
                              }
                              className="rounded-lg border border-[#B4C1CD] bg-[#CFD8E0] px-2.5 py-1.5 text-xs text-[#163A5F] focus:border-[#163A5F] focus:outline-none"
                            >
                              {RELATED_COMPONENTS.map((rc) => (
                                <option key={rc.value} value={rc.value}>
                                  {rc.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <TextInput
                            value={item.description}
                            onChange={(e) =>
                              onUpdateEvidence(item.id, { description: e.target.value })
                            }
                            placeholder="Deskripsi atau catatan bukti..."
                            className="text-xs min-h-9"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {isImg && (
                          <button
                            type="button"
                            onClick={() => setPreviewItem(item)}
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E4EAF1] bg-white px-3 py-1.5 text-xs font-medium text-[#2878B5] hover:bg-[#F5F8FC]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Pratinjau</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => triggerBlobDownload(item.blob, item.fileName)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E4EAF1] bg-white px-3 py-1.5 text-xs font-medium text-[#243447] hover:bg-[#F5F8FC]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Unduh</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E4EAF1] bg-white px-3 py-1.5 text-xs font-medium text-[#D9534F] hover:bg-[#D9534F]/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Image Preview Lightbox Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#163A5F]/75 p-4 no-print"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-3xl overflow-hidden rounded-xl border border-[#E4EAF1] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E4EAF1] px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#163A5F]">
                  {previewItem.fileName}
                </p>
                <p className="text-xs text-[#718096]">
                  {previewItem.description || 'Tanpa keterangan'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Tutup pratinjau"
                className="rounded-lg p-1.5 text-[#718096] hover:bg-[#F5F8FC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex max-h-[75vh] items-center justify-center bg-[#F5F8FC] p-4">
              <ImageThumbnail
                blob={previewItem.blob}
                alt={previewItem.fileName}
                className="max-h-[68vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Berkas Bukti?"
        description={`Berkas "${deleteTarget?.fileName || ''}" akan dihapus permanen dari penyimpanan peramban proyek ini.`}
        confirmLabel="Hapus Berkas"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={async () => {
          if (deleteTarget) {
            await onDeleteEvidence(deleteTarget.id);
          }
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
