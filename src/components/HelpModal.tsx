import React from 'react';
import { HardDrive, HelpCircle, ShieldAlert, X } from 'lucide-react';

export function HelpModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#163A5F]/40 p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#E4EAF1] bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#E4EAF1] pb-4">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="h-5 w-5 text-[#2878B5]" />
            <h2 id="help-modal-title" className="text-lg font-semibold text-[#163A5F]">
              Panduan Penggunaan PRAKTIKA V1
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan"
            className="rounded-lg p-1.5 text-[#718096] hover:bg-[#F5F8FC] hover:text-[#243447]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-[#243447]">
          <section className="space-y-2">
            <h3 className="font-semibold text-[#163A5F]">Alur 4 Tahap Praktik Baik</h3>
            <ul className="space-y-2 text-[#718096]">
              <li>
                <strong className="text-[#243447]">01. Identifikasi (Hari 1):</strong> Refleksi awal untuk
                menemukan pengalaman mengajar yang paling bermakna dan merumuskan kalimat fokus.
              </li>
              <li>
                <strong className="text-[#243447]">02. Dokumentasi (Hari 2):</strong> Menyusun lima komponen
                utama dokumentasi: Latar Belakang, Tujuan, Proses Pelaksanaan, Hasil &amp; Dampak, serta
                Bukti Pendukung.
              </li>
              <li>
                <strong className="text-[#243447]">03. Bukti &amp; Refleksi (Hari 3):</strong> Mengorganisasi
                foto atau dokumen bukti kelas dan melakukan refleksi kritis (Apa? Lalu Apa? Selanjutnya?).
              </li>
              <li>
                <strong className="text-[#243447]">04. Berbagi:</strong> Meninjau draf laporan utuh, ringkasan
                satu halaman, atau kerangka paparan, lalu mengekspor PDF/DOCX/JSON.
              </li>
            </ul>
          </section>

          <section className="rounded-xl border border-[#E4EAF1] bg-[#F5F8FC] p-4 space-y-2">
            <div className="flex items-center gap-2 font-semibold text-[#163A5F]">
              <HardDrive className="h-4 w-4 text-[#2878B5]" />
              <span>Cara Kerja Penyimpanan Lokal (Berbasis Perangkat)</span>
            </div>
            <p className="text-xs leading-relaxed text-[#718096]">
              Seluruh tulisan dan berkas bukti Anda disimpan secara otomatis di peramban (IndexedDB) pada
              perangkat ini. Data tidak disinkronkan ke server pusat secara otomatis. Jika Anda berpindah
              perangkat atau membersihkan data peramban, proyek dapat hilang apabila belum dicadangkan.
            </p>
            <p className="text-xs font-medium text-[#243447]">
              Biasakan menekan tombol &ldquo;Cadangkan JSON&rdquo; di bilah atas setelah sesi menulis selesai.
            </p>
          </section>

          <section className="rounded-xl border border-[#E8A23A]/40 bg-[#E8A23A]/10 p-4 space-y-1.5">
            <div className="flex items-center gap-2 font-semibold text-[#243447]">
              <ShieldAlert className="h-4 w-4 text-[#E8A23A]" />
              <span>Etika Bukti &amp; Pengiriman ke Fasilitator</span>
            </div>
            <p className="text-xs leading-relaxed text-[#243447]">
              Hindari menampilkan informasi pribadi sensitif peserta didik pada dokumen publik dan pastikan
              ada persetujuan saat menggunakan foto siswa. Mengunduh PDF atau DOCX belum berarti mengirimkannya
              kepada fasilitator—kirimkan berkas secara manual melalui kanal yang disepakati.
            </p>
          </section>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-10 rounded-lg bg-[#163A5F] px-5 py-2 text-sm font-medium text-white hover:bg-[#1e4b7a]"
          >
            Mengerti
          </button>
        </div>
      </div>
    </div>
  );
}
