import type {
  DocumentationSectionKey,
  DocumentationSectionRecord,
  EvidenceFileRecord,
  PracticeProject,
  ProgressSummary,
  ReflectionRecord,
} from '../types/praktika';

function ratioFilled(values: Array<string | undefined | null>): number {
  if (values.length === 0) return 0;
  const filled = values.filter((v) => typeof v === 'string' && v.trim().length >= 8).length;
  return Math.round((filled / values.length) * 100);
}

export function calculateProjectProgress(
  project: PracticeProject | undefined,
  sections: DocumentationSectionRecord[],
  evidence: EvidenceFileRecord[],
  reflection: ReflectionRecord | undefined
): ProgressSummary {
  if (!project) {
    return {
      discoverPercent: 0,
      documentPercent: 0,
      reflectPercent: 0,
      sharePercent: 0,
      overallPercent: 0,
      sectionCompletion: {
        latarBelakang: 0,
        tujuan: 0,
        prosesPelaksanaan: 0,
        hasilDampak: 0,
        buktiPendukung: 0,
      },
      evidenceCount: 0,
    };
  }

  const d = project.discoverData;
  const discoverPercent = ratioFilled([
    d.proudExperience,
    d.triggerSituation,
    d.initialCondition,
    d.specificProblem,
    d.strategyAction,
    d.strategyRationale,
    d.whatChanged,
    d.focusStatement,
    project.title,
  ]);

  const byKey = new Map<DocumentationSectionKey, DocumentationSectionRecord>();
  sections.forEach((s) => byKey.set(s.sectionKey, s));

  const lb = byKey.get('latarBelakang')?.content as
    | {
        situasiAwal?: string;
        masalahSiswa?: string;
        alasanPerubahan?: string;
        buktiMasalah?: string;
        narasiUtuh?: string;
      }
    | undefined;
  const lbPercent = lb
    ? ratioFilled([
        lb.situasiAwal,
        lb.masalahSiswa,
        lb.alasanPerubahan,
        lb.buktiMasalah,
        lb.narasiUtuh,
      ])
    : 0;

  const tj = byKey.get('tujuan')?.content as
    | {
        tujuanUtama?: string;
        perilakuAtauHasil?: string;
        indikatorKetercapaian?: string;
        narasiUtuh?: string;
      }
    | undefined;
  const tjPercent = tj
    ? ratioFilled([
        tj.tujuanUtama,
        tj.perilakuAtauHasil,
        tj.indikatorKetercapaian,
        tj.narasiUtuh,
      ])
    : 0;

  const pp = byKey.get('prosesPelaksanaan')?.content as
    | {
        persiapanPerencanaan?: string;
        persiapanSumberBelajar?: string;
        pelaksanaanAwal?: string;
        pelaksanaanInti?: string;
        peranGuruDanSiswa?: string;
        evaluasiTerjadi?: string;
        penyesuaianDilakukan?: string;
      }
    | undefined;
  const ppPercent = pp
    ? ratioFilled([
        pp.persiapanPerencanaan,
        pp.persiapanSumberBelajar,
        pp.pelaksanaanAwal,
        pp.pelaksanaanInti,
        pp.peranGuruDanSiswa,
        pp.evaluasiTerjadi,
        pp.penyesuaianDilakukan,
      ])
    : 0;

  const hd = byKey.get('hasilDampak')?.content as
    | {
        hasilLangsung?: string;
        perubahanPartisipasi?: string;
        perubahanPemahaman?: string;
        observasiGuru?: string;
      }
    | undefined;
  const hdPercent = hd
    ? ratioFilled([
        hd.hasilLangsung,
        hd.perubahanPartisipasi,
        hd.perubahanPemahaman,
        hd.observasiGuru,
      ])
    : 0;

  const bp = byKey.get('buktiPendukung')?.content as
    | {
        ringkasanKeterkaitan?: string;
        catatanPrivasiSiswa?: string;
      }
    | undefined;
  const hasEvidence = evidence.length > 0;
  const bpBase = bp ? ratioFilled([bp.ringkasanKeterkaitan, bp.catatanPrivasiSiswa]) : 0;
  const bpPercent = hasEvidence ? Math.min(100, Math.round(bpBase * 0.5 + 50)) : Math.round(bpBase * 0.5);

  const sectionCompletion: Record<DocumentationSectionKey, number> = {
    latarBelakang: lbPercent,
    tujuan: tjPercent,
    prosesPelaksanaan: ppPercent,
    hasilDampak: hdPercent,
    buktiPendukung: bpPercent,
  };

  const documentPercent = Math.round(
    (lbPercent + tjPercent + ppPercent + hdPercent + bpPercent) / 5
  );

  const reflectPercent = reflection
    ? ratioFilled([
        reflection.whatWorkedWell,
        reflection.challengesEncountered,
        reflection.studentImpact,
        reflection.keyLessons,
        reflection.willImprove,
        reflection.willMaintain,
      ])
    : 0;

  // Share readiness derives from having substantial Documentation + Reflection + Evidence
  const readinessChecks = [
    project.title.trim().length > 3,
    lbPercent >= 40,
    tjPercent >= 40,
    ppPercent >= 40,
    hdPercent >= 40,
    evidence.length > 0,
    reflectPercent >= 40,
  ];
  const sharePercent = Math.round(
    (readinessChecks.filter(Boolean).length / readinessChecks.length) * 100
  );

  const overallPercent = Math.round(
    (discoverPercent + documentPercent + reflectPercent + sharePercent) / 4
  );

  return {
    discoverPercent,
    documentPercent,
    reflectPercent,
    sharePercent,
    overallPercent,
    sectionCompletion,
    evidenceCount: evidence.length,
  };
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const exp = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, exp);
  return `${value.toFixed(exp === 0 ? 0 : 1)} ${units[exp]}`;
}

export async function getLocalStorageStats(totalEvidenceBytes: number): Promise<{
  evidenceBytes: number;
  quotaBytes?: number;
  usageBytes?: number;
}> {
  try {
    if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
      const est = await navigator.storage.estimate();
      return {
        evidenceBytes: totalEvidenceBytes,
        quotaBytes: est.quota,
        usageBytes: est.usage,
      };
    }
  } catch {
    // Graceful fallback when StorageManager is unavailable
  }
  return { evidenceBytes: totalEvidenceBytes };
}

export function formatDateTimeID(iso?: string): string {
  if (!iso) return 'Belum tersedia';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function formatDateID(iso?: string): string {
  if (!iso) return '-';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}
