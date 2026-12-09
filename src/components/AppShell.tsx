import React, { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Download,
  FileText,
  FolderKanban,
  HelpCircle,
  Image as ImageIcon,
  LayoutDashboard,
  Loader2,
  Menu,
  MessageSquareQuote,
  Share2,
  UserPen,
  X,
  AlertCircle,
} from 'lucide-react';
import { formatDateTimeID } from '../services/progressService';
import { getRoleConfig } from '../services/roleConfig';
import type {
  NavSection,
  PracticeProject,
  SaveState,
  TeacherProfile,
} from '../types/praktika';

interface AppShellProps {
  activeNav: NavSection;
  onNavigate: (section: NavSection) => void;
  profile: TeacherProfile;
  activeProject?: PracticeProject;
  saveState: SaveState;
  lastBackupAt?: string;
  onQuickBackup: () => void;
  onOpenHelp: () => void;
  onEditProfile: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{
  id: NavSection;
  label: string;
  sublabel?: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Dasbor', icon: LayoutDashboard },
  { id: 'discover', label: '01. Identifikasi', sublabel: 'Temukan Praktik', icon: Compass },
  { id: 'document', label: '02. Dokumentasi', sublabel: 'Susun Dokumentasi', icon: FileText },
  { id: 'evidence', label: '03. Bukti Praktik', sublabel: 'Kelola Bukti', icon: ImageIcon },
  { id: 'reflect', label: '04. Refleksi', sublabel: 'Studio Refleksi', icon: MessageSquareQuote },
  { id: 'share', label: '05. Berbagi', sublabel: 'Bagikan & Kirim', icon: Share2 },
  { id: 'portfolio', label: 'Portofolio Saya', sublabel: 'Proyek & Cadangan', icon: FolderKanban },
];

const PAGE_TITLES: Record<NavSection, string> = {
  dashboard: 'Dasbor Utama',
  discover: '01. Identifikasi — Temukan Praktik Baik',
  document: '02. Dokumentasi — Penyusunan Praktik Baik',
  evidence: '03. Bukti Praktik — Pengelola Bukti',
  reflect: '04. Refleksi — Studio Refleksi',
  share: '05. Berbagi — Studio Berbagi & Persiapan Fasilitator',
  portfolio: 'Portofolio & Manajemen Data Lokal',
};

export function AppShell({
  activeNav,
  onNavigate,
  profile,
  activeProject,
  saveState,
  lastBackupAt,
  onQuickBackup,
  onOpenHelp,
  onEditProfile,
  children,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeRole = activeProject?.role ?? profile.role ?? 'guru';
  const roleMeta = getRoleConfig(activeRole);
  const profileRoleMeta = getRoleConfig(profile.role);
  const theme = roleMeta.theme;

  const handleSelectNav = (id: NavSection) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  const renderSidebarContent = () => (
    <div className={`flex h-full flex-col justify-between ${theme.sidebarBg} text-white border-r ${theme.sidebarBorder} transition-colors duration-200`}>
      <div>
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/12">
          <button
            type="button"
            onClick={() => handleSelectNav('dashboard')}
            className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-white"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-0.5 shrink-0 overflow-hidden">
              <img
                src="/assets/aistudio/Open_Book_with_Teal_Sparkle_c3e9d654.png"
                alt="Logo PRAKTIKA"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <span className="block font-display text-lg font-bold leading-none tracking-tight text-white">
                PRAKTIKA
              </span>
              <span className="mt-0.5 block text-[11px] text-white/75">
                Mode: {roleMeta.label}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Tutup menu"
            className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Active project summary */}
        <div className="px-4 pt-4 pb-2">
          <div className="rounded-lg bg-white/10 px-3.5 py-3 border border-white/15">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-medium text-white/70">Proyek Aktif</p>
              <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${theme.sidebarBadge}`}>
                {roleMeta.label}
              </span>
            </div>
            <p className="mt-0.5 truncate text-xs font-semibold text-white">
              {activeProject ? activeProject.title : 'Belum ada proyek aktif'}
            </p>
            {activeProject && (
              <p className="mt-0.5 truncate text-[11px] text-white/75">
                {activeProject.subject} · {activeProject.educationalLevel}
              </p>
            )}
          </div>
        </div>

        {/* Main Navigation */}
        <nav aria-label="Navigasi utama" className="px-3 py-2 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors min-h-10 focus-visible:outline-2 focus-visible:outline-white ${
                  active
                    ? theme.sidebarActiveNav
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active ? 'text-white' : theme.sidebarIcon
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium whitespace-nowrap">
                    {item.label}
                  </span>
                  {item.sublabel && (
                    <span
                      className={`block truncate text-[11px] ${
                        active ? 'text-white/90' : 'text-white/65'
                      }`}
                    >
                      {item.sublabel}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile + Local Backup Status */}
      <div className="border-t border-white/12 p-4 space-y-3">
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onEditProfile();
          }}
          title={`Buka & Ubah Profil ${profileRoleMeta.label}`}
          className="flex w-full items-center justify-between gap-2.5 rounded-lg bg-white/10 px-3 py-2.5 text-left transition-colors hover:bg-white/18 focus-visible:outline-2 focus-visible:outline-white"
        >
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium text-white/70">
              Profil {profileRoleMeta.label}
            </p>
            <p className="truncate text-sm font-semibold text-white">{profile.fullName}</p>
            <p className="truncate text-xs text-white/75">
              {profile.school} · {profile.educationalLevel}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2 py-1 text-[11px] font-medium text-white shrink-0">
            <UserPen className="h-3.5 w-3.5" />
            <span>Ubah</span>
          </span>
        </button>

        <div className="border-t border-white/12 pt-3 text-xs text-white/75">
          <p className="font-medium text-white/90">Status Cadangan Lokal</p>
          <p className="mt-0.5 tabular-nums">
            {lastBackupAt
              ? `Terakhir: ${formatDateTimeID(lastBackupAt)}`
              : 'Belum pernah dicadangkan'}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${theme.workspaceBg} transition-colors duration-200 lg:flex`}>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-[260px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen no-print">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden no-print">
          <div
            className={`fixed inset-0 ${theme.mobileOverlay}`}
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-[272px] max-w-[85vw] h-full">
            {renderSidebarContent()}
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Persistent Top Bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#E4EAF1] bg-white px-4 py-3 sm:px-6 no-print">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka navigasi"
              className="rounded-lg border border-[#E4EAF1] p-2 text-[#243447] hover:bg-[#F5F8FC] lg:hidden shrink-0"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h1 className={`truncate font-display text-sm font-semibold sm:text-base ${theme.headingText}`}>
                {PAGE_TITLES[activeNav]}
              </h1>
              <p className="truncate text-xs text-[#718096]">
                {activeProject ? activeProject.title : 'Belum ada proyek terpilih'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Save indicator */}
            <div
              className="hidden sm:flex items-center gap-1.5 text-xs font-medium whitespace-nowrap"
              aria-live="polite"
            >
              {saveState === 'saving' && (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#2878B5]" />
                  <span className="text-[#2878B5]">Menyimpan...</span>
                </>
              )}
              {saveState === 'saved' && (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#258B70]" />
                  <span className="text-[#258B70]">Tersimpan lokal</span>
                </>
              )}
              {saveState === 'error' && (
                <>
                  <AlertCircle className="h-3.5 w-3.5 text-[#D9534F]" />
                  <span className="text-[#D9534F]">Gagal menyimpan</span>
                </>
              )}
              {saveState === 'idle' && (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#718096]" />
                  <span className="text-[#718096]">Penyimpanan lokal aktif</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onQuickBackup}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E4EAF1] bg-white px-3 py-1.5 text-xs font-medium transition-colors hover:bg-[#F5F8FC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2878B5] ${theme.headingText}`}
            >
              <Download className={`h-3.5 w-3.5 ${theme.accentText}`} />
              <span>Cadangkan</span>
            </button>

            <button
              type="button"
              onClick={onOpenHelp}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#E4EAF1] bg-white px-3 py-1.5 text-xs font-medium text-[#243447] transition-colors hover:bg-[#F5F8FC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2878B5]"
            >
              <HelpCircle className="h-3.5 w-3.5 text-[#718096]" />
              <span className="hidden sm:inline">Panduan</span>
            </button>
          </div>
        </header>

        {/* Page Viewport */}
        <main className="mx-auto w-full max-w-[1220px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
