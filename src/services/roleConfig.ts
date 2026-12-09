import type {
  DocumentationSectionKey,
  EvidenceCategory,
  RelatedComponent,
  UserRole,
} from '../types/praktika';

export interface RoleTheme {
  sidebarBg: string;
  sidebarBorder: string;
  sidebarBadge: string;
  sidebarActiveNav: string;
  sidebarIcon: string;
  mobileOverlay: string;
  workspaceBg: string;
  heroBox: string;
  heroKicker: string;
  heroTitle: string;
  heroBody: string;
  heroDivider: string;
  heroButtonSecondary: string;
  heroButtonSecondaryIcon: string;
  primaryBtn: string;
  accentBtn: string;
  accentOutlineBtn: string;
  accentText: string;
  headingText: string;
  softBox: string;
  dropzone: string;
  tabActive: string;
  tabInactive: string;
  progressTone: 'navy' | 'maroon' | 'forest';
  badgePill: string;
  activeCardBorder: string;
  exampleHighlight: string;
  roleDot: string;
}

export interface RoleMeta {
  id: UserRole;
  label: string;
  shortDesc: string;
  tagline: string;
  theme: RoleTheme;
  profileLabels: {
    formTitle: string;
    schoolLabel: string;
    schoolPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    cohortLabel: string;
    cohortPlaceholder: string;
    firstTitlePlaceholder: string;
    defaultProjectTitlePrefix: string;
  };
  discover: {
    introTitle: string;
    introDesc: string;
    stepShortTitles: Record<'A' | 'B' | 'C' | 'D' | 'E', string>;
    stepAHeading: string;
    stepAHint: string;
    qA1: string;
    qA1Placeholder: string;
    qA2: string;
    qA2Placeholder: string;
    qA3: string;
    qA3Placeholder: string;
    qA4: string;
    qA4Placeholder: string;
    stepBHeading: string;
    stepBHint: string;
    qB1: string;
    qB1Placeholder: string;
    qB2: string;
    qB2Placeholder: string;
    qB3: string;
    qB3Placeholder: string;
    qB4: string;
    qB4Placeholder: string;
    stepCHeading: string;
    stepCHint: string;
    qC1: string;
    qC1Placeholder: string;
    qC2: string;
    qC2Placeholder: string;
    qC3: string;
    qC3Placeholder: string;
    qC4: string;
    qC4Placeholder: string;
    stepDHeading: string;
    stepDHint: string;
    qD1: string;
    qD1Placeholder: string;
    qD2: string;
    qD2Placeholder: string;
    qD3: string;
    qD3Hint: string;
    qD3Placeholder: string;
    targetLabel: string;
    targetHint: string;
    targetPlaceholder: string;
    titlePlaceholder: string;
    focusPattern: string;
    buildFocusStatement: (strategy: string, problem: string, target: string) => string;
  };
  sectionMeta: Record<
    DocumentationSectionKey,
    { number: string; title: string; subtitle: string }
  >;
  docFields: {
    lb1: string;
    lb1Ph: string;
    lb2: string;
    lb2Ph: string;
    lb3: string;
    lb3Ph: string;
    lb4: string;
    lb4Ph: string;
    lb5: string;
    lb5Ph: string;
    tj1: string;
    tj1Hint: string;
    tj1Ph: string;
    tj2: string;
    tj2Ph: string;
    tj3: string;
    tj3Ph: string;
    tj4: string;
    tj4Ph: string;
    ppGroupA: string;
    pp1: string;
    pp1Ph: string;
    pp2: string;
    pp2Ph: string;
    pp3: string;
    pp3Ph: string;
    pp4: string;
    pp4Ph: string;
    ppGroupB: string;
    pp5: string;
    pp5Ph: string;
    pp6: string;
    pp6Ph: string;
    pp7: string;
    pp7Ph: string;
    ppGroupC: string;
    pp8: string;
    pp8Ph: string;
    pp9: string;
    pp9Ph: string;
    hd1: string;
    hd1Ph: string;
    hd2: string;
    hd2Ph: string;
    hd3: string;
    hd3Ph: string;
    hd4: string;
    hd4Ph: string;
    hd5: string;
    hd5Ph: string;
    hd6: string;
    hd6Ph: string;
    bp1: string;
    bp1Ph: string;
    bp2: string;
    bp2Ph: string;
  };
  evidenceCategories: Array<{
    value: EvidenceCategory;
    label: string;
    description: string;
  }>;
  evidencePrivacyText: string;
  relatedComponents: Array<{ value: RelatedComponent; label: string }>;
  reflection: {
    introDesc: string;
    a1: string;
    a1Ph: string;
    a2: string;
    a3: string;
    b1: string;
    b1Ph: string;
    b2: string;
    b3: string;
    c1: string;
    c2: string;
    c3: string;
    d1: string;
    d2: string;
    e1: string;
    e2: string;
    e3: string;
  };
  exportLabels: {
    roleName: string;
    onepageProblemHeading: string;
    onepageStrategyHeading: string;
    onepageResultHeading: string;
    slide1Title: string;
    slide2Title: string;
    slide3Title: string;
    slide4Title: string;
    slide5Title: string;
    fullSecA: string;
    fullSecB: string;
    fullSecC: string;
    fullSecD: string;
    fullSecE: string;
    fullSecF: string;
    lb2ExportLabel: string;
    lb3ExportLabel: string;
    hd4ExportLabel: string;
    hd5ExportLabel: string;
    refLessonLabel: string;
  };
  example: {
    level: string;
    subject: string;
    title: string;
    latarBelakang: string;
    tujuan: string;
    prosesRingkas: string;
    hasilCatatan: string;
  };
}

export const USER_ROLES: Array<{ id: UserRole; label: string; badgeDesc: string }> = [
  {
    id: 'guru',
    label: 'Guru',
    badgeDesc: 'Praktik baik pembelajaran di kelas',
  },
  {
    id: 'kepala_sekolah',
    label: 'Kepala Sekolah',
    badgeDesc: 'Kepemimpinan, supervisi & inovasi sekolah',
  },
  {
    id: 'mahasiswa',
    label: 'Mahasiswa Calon Guru',
    badgeDesc: 'Praktik PPL / asistensi mengajar terbimbing',
  },
];

export const ROLE_CONFIGS: Record<UserRole, RoleMeta> = {
  guru: {
    id: 'guru',
    label: 'Guru',
    shortDesc: 'Praktik Baik Pembelajaran di Kelas',
    tagline: 'Dokumentasikan pengalaman mengajar nyata di kelas secara sistematis dan reflektif.',
    theme: {
      sidebarBg: 'bg-[#163A5F]',
      sidebarBorder: 'border-[#102C48]',
      sidebarBadge: 'bg-[#2878B5]/85 text-white',
      sidebarActiveNav: 'bg-[#2878B5] text-white',
      sidebarIcon: 'text-[#89C4F4]',
      mobileOverlay: 'bg-[#163A5F]/40',
      workspaceBg: 'bg-[#76ABAE]',
      heroBox: 'border-[#8BB8DC] bg-[#A9CEEA]',
      heroKicker: 'text-[#1E4976]',
      heroTitle: 'text-[#163A5F]',
      heroBody: 'text-[#1E3A54]',
      heroDivider: 'border-[#163A5F]/15',
      heroButtonSecondary: 'border-[#8BB8DC] bg-white text-[#163A5F] hover:bg-[#F5F8FC]',
      heroButtonSecondaryIcon: 'text-[#2878B5]',
      primaryBtn: 'bg-[#163A5F] text-white hover:bg-[#1e4d7d]',
      accentBtn: 'bg-[#2878B5] text-white hover:bg-[#21669a]',
      accentOutlineBtn: 'border-[#2878B5] bg-white text-[#2878B5] hover:bg-[#2878B5]/5',
      accentText: 'text-[#2878B5]',
      headingText: 'text-[#163A5F]',
      softBox: 'bg-[#A9CEEA]/55 border-[#8BB8DC]/60',
      dropzone: 'border-[#163A5F]/40 bg-[#A9CEEA]/55 hover:bg-[#A9CEEA]/80',
      tabActive: 'bg-[#163A5F] text-white',
      tabInactive: 'text-[#163A5F] hover:bg-white/55',
      progressTone: 'navy',
      badgePill: 'bg-[#E8F2FA] text-[#163A5F]',
      activeCardBorder: 'border-[#2878B5]',
      exampleHighlight: 'border-[#2878B5] bg-[#E8F2FA]/70',
      roleDot: 'bg-[#2878B5]',
    },
    profileLabels: {
      formTitle: 'Identitas Profil Guru',
      schoolLabel: 'Sekolah / Satuan Pendidikan',
      schoolPlaceholder: 'Contoh: SDN 04 Menteng / SMKN 2',
      subjectLabel: 'Mata Pelajaran / Bidang Ajar',
      subjectPlaceholder: 'Contoh: Guru Kelas IV / IPA',
      cohortLabel: 'Angkatan / Kelompok (Opsional)',
      cohortPlaceholder: 'Contoh: Angkatan 3 - Kelas B',
      firstTitlePlaceholder: 'Contoh: Kartu Tanya Terbuka untuk Meningkatkan Diskusi IPA',
      defaultProjectTitlePrefix: 'Praktik Baik',
    },
    discover: {
      introTitle: 'Temukan Pengalaman Mengajar yang Bermakna',
      introDesc:
        'Praktik baik tidak harus berupa terobosan besar atau teknologi canggih. Mulai dari situasi nyata di kelas yang membuat Anda mencoba cara baru agar siswa belajar lebih baik.',
      stepShortTitles: {
        A: 'Pengalaman Mengajar',
        B: 'Identifikasi Masalah',
        C: 'Strategi Pembelajaran',
        D: 'Dampak Awal',
        E: 'Pilih Fokus & Judul',
      },
      stepAHeading: 'Bagian A — Pengalaman Mengajar di Kelas',
      stepAHint: 'Tuliskan dengan bahasa sehari-hari pengalaman nyata yang paling Anda ingat.',
      qA1: '1. Pengalaman mengajar apa yang paling membuat Anda bangga atau berkesan?',
      qA1Placeholder: 'Ceritakan momen pembelajaran tertentu yang menurut Anda berjalan sangat bermakna...',
      qA2: '2. Situasi kelas seperti apa yang membuat Anda memutuskan mencoba cara yang berbeda?',
      qA2Placeholder: 'Misalnya: siswa tampak pasif saat diskusi, kesulitan memahami konsep tertentu, atau kurang fokus...',
      qA3: '3. Strategi atau perubahan cara mengajar apa yang Anda terapkan?',
      qA3Placeholder: 'Jelaskan pendekatan, media, atau langkah sederhana yang Anda ubah di kelas...',
      qA4: '4. Perubahan apa yang Anda amati pada peserta didik?',
      qA4Placeholder: 'Apa yang mulai dilakukan atau ditunjukkan oleh siswa setelah perubahan tersebut?',
      stepBHeading: 'Bagian B — Identifikasi Masalah Pembelajaran',
      stepBHint: 'Perjelas akar persoalan yang dialami peserta didik sebelum Anda melakukan perubahan.',
      qB1: 'Kondisi awal kelas',
      qB1Placeholder: 'Gambarkan suasana belajar, kebiasaan siswa, atau cara pembelajaran sebelumnya...',
      qB2: 'Masalah belajar yang spesifik',
      qB2Placeholder: 'Masalah konkret apa yang paling menghambat proses atau pemahaman siswa?',
      qB3: 'Kebutuhan peserta didik',
      qB3Placeholder: 'Bantuan, media, atau ruang belajar seperti apa yang sebenarnya dibutuhkan siswa?',
      qB4: 'Mengapa masalah ini penting untuk segera ditangani?',
      qB4Placeholder: 'Apa dampaknya jika masalah ini dibiarkan berlarut-larut?',
      stepCHeading: 'Bagian C — Strategi Pembelajaran yang Dilakukan',
      stepCHint: 'Jelaskan pilihan tindakan Anda dan alasan pedagogis di baliknya.',
      qC1: 'Apa yang Anda lakukan?',
      qC1Placeholder: 'Tuliskan inti strategi atau metode yang Anda terapkan...',
      qC2: 'Mengapa Anda memilih strategi ini?',
      qC2Placeholder: 'Mengapa strategi ini cocok dengan karakter siswa dan kondisi sekolah Anda?',
      qC3: 'Bagaimana Anda menerapkannya secara garis besar?',
      qC3Placeholder: 'Tuliskan ringkasan langkah dari awal hingga akhir...',
      qC4: 'Apa yang membuat pengalaman ini bermakna?',
      qC4Placeholder: 'Pelajaran berharga apa yang muncul bagi Anda maupun siswa?',
      stepDHeading: 'Bagian D — Dampak Awal yang Teramati',
      stepDHint: 'Catat perubahan nyata berdasarkan pengamatan dan bukti yang sudah Anda miliki saat ini.',
      qD1: 'Apa yang berubah setelah strategi diterapkan?',
      qD1Placeholder: 'Perubahan perilaku belajar, keterlibatan, atau pemahaman apa yang terlihat?',
      qD2: 'Kelompok siswa mana yang paling merasakan manfaatnya?',
      qD2Placeholder: 'Contoh: siswa yang sebelumnya pasif, kelas VIII-B, siswa yang kesulitan membaca soal...',
      qD3: 'Bukti awal apa yang sudah Anda miliki?',
      qD3Hint: 'Misalnya foto kegiatan, lembar kerja siswa, catatan observasi, atau daftar nilai.',
      qD3Placeholder: 'Sebutkan bukti nyata yang sudah tersedia atau masih perlu Anda kumpulkan...',
      targetLabel: 'Peserta Didik Sasaran',
      targetHint: 'Contoh: siswa kelas IV-A, siswa SMK kelas X Teknik Pemesinan',
      targetPlaceholder: 'Sebutkan kelas atau kelompok siswa sasaran...',
      titlePlaceholder: 'Contoh: Kartu Tanya Terbuka untuk Mengaktifkan Diskusi Praktikum IPA',
      focusPattern: 'Pola: "Saya menerapkan [strategi] untuk mengatasi [masalah] pada [peserta didik sasaran]."',
      buildFocusStatement: (strategy, problem, target) =>
        `Saya menerapkan ${strategy} untuk mengatasi ${problem} pada ${target}.`,
    },
    sectionMeta: {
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
    },
    docFields: {
      lb1: '1. Bagaimana situasi awal kelas sebelum perubahan?',
      lb1Ph: 'Ceritakan konteks kelas, jumlah/karakter siswa secara umum, dan pola pembelajaran sebelumnya...',
      lb2: '2. Masalah belajar spesifik apa yang dialami peserta didik?',
      lb2Ph: 'Jelaskan kesulitan nyata yang tampak pada proses atau hasil belajar siswa...',
      lb3: '3. Mengapa Anda merasa perlu melakukan perubahan?',
      lb3Ph: 'Apa urgensi atau kebutuhan siswa yang mendorong Anda mencoba pendekatan baru?',
      lb4: '4. Bukti awal apa yang menunjukkan masalah tersebut memang terjadi?',
      lb4Ph: 'Misalnya: catatan pengamatan kelas, hasil kuis diagnostik, atau contoh tugas siswa sebelumnya...',
      lb5: 'Paragraf Narasi Utuh Latar Belakang (Opsional — untuk laporan)',
      lb5Ph: 'Tulis paragraf latar belakang yang utuh dan siap dibaca guru lain...',
      tj1: '1. Apa yang ingin Anda capai melalui praktik baik ini?',
      tj1Hint: 'Usahakan spesifik, realistis, dan terkait langsung dengan masalah di Latar Belakang.',
      tj1Ph: 'Contoh: Membantu siswa kelas V mampu menjelaskan alasan pemilihan langkah penyelesaian soal cerita...',
      tj2: '2. Perilaku belajar atau hasil belajar apa yang diharapkan membaik?',
      tj2Ph: 'Contoh: Keberanian bertanya saat diskusi kelompok, ketepatan menyusun argumen, atau ketertiban praktik...',
      tj3: '3. Bagaimana ketercapaian tujuan tersebut dapat diamati atau diukur?',
      tj3Ph: 'Contoh: Terlihat melalui catatan observasi partisipasi, rubrik produk karya, dan hasil latihan mandiri...',
      tj4: 'Rumusan Tujuan Ringkas (Untuk bagian inti laporan)',
      tj4Ph: 'Tulis rumusan tujuan yang ringkas dan jelas...',
      ppGroupA: 'A. Tahap Persiapan',
      pp1: 'Perencanaan pembelajaran',
      pp1Ph: 'Bagaimana Anda merancang alur pertemuan, alokasi waktu, atau penyesuaian modul ajar?',
      pp2: 'Sumber belajar & media',
      pp2Ph: 'Alat peraga, kartu soal, video, atau benda di sekitar...',
      pp3: 'Materi ajar & LKPD',
      pp3Ph: 'Materi atau lembar panduan apa yang disiapkan?',
      pp4: 'Pengelompokan / pengaturan ruang siswa',
      pp4Ph: 'Misalnya: berpasangan, kelompok heterogen 4 orang, atau rotasi stasiun belajar...',
      ppGroupB: 'B. Tahap Pelaksanaan (Ceritakan Secara Runtut)',
      pp5: 'Kegiatan awal / pembuka',
      pp5Ph: 'Bagaimana Anda membuka pembelajaran, memantik rasa ingin tahu, atau menyepakati aturan belajar?',
      pp6: 'Kegiatan inti pembelajaran',
      pp6Ph: 'Jelaskan langkah demi langkah kegiatan inti yang dilakukan siswa di kelas...',
      pp7: 'Peran guru dan peran siswa',
      pp7Ph: 'Apa yang dilakukan guru selama siswa beraktivitas, dan bagaimana siswa mengambil peran aktif?',
      ppGroupC: 'C. Evaluasi dan Penyesuaian di Kelas',
      pp8: 'Apa yang sebenarnya terjadi selama pelaksanaan?',
      pp8Ph: 'Ceritakan dinamika nyata, termasuk hal yang berjalan lancar maupun hambatan mendadak...',
      pp9: 'Penyesuaian apa yang perlu Anda lakukan saat itu?',
      pp9Ph: 'Contoh: menambah waktu diskusi, memberi contoh tambahan bagi kelompok tertentu, atau mengubah instruksi...',
      hd1: '1. Hasil pembelajaran langsung yang terlihat',
      hd1Ph: 'Hasil asesmen, ketuntasan tugas, atau capaian langsung yang terjadi setelah praktik diterapkan...',
      hd2: '2. Perubahan partisipasi siswa',
      hd2Ph: 'Bagaimana keaktifan bertanya, kerja sama, atau keterlibatan siswa dibandingkan sebelumnya?',
      hd3: '3. Perubahan pemahaman siswa',
      hd3Ph: 'Konsep apa yang tampak lebih dipahami siswa, dan konsep mana yang masih perlu pendampingan?',
      hd4: '4. Karya atau capaian nyata peserta didik',
      hd4Ph: 'Jelaskan bentuk karya, proyek, tulisan, atau produk belajar siswa yang dihasilkan...',
      hd5: '5. Catatan observasi guru',
      hd5Ph: 'Pengamatan pribadi Anda terhadap suasana kelas dan respons siswa...',
      hd6: '6. Hasil atau dampak tak terduga (jika ada)',
      hd6Ph: 'Apakah muncul dampak positif atau tantangan baru yang tidak Anda perkirakan sebelumnya?',
      bp1: 'Ringkasan Keterkaitan Bukti dengan Dokumentasi',
      bp1Ph: 'Jelaskan bagaimana berkas bukti yang Anda lampirkan mendukung uraian di Latar Belakang, Proses, dan Hasil...',
      bp2: 'Catatan Privasi & Persetujuan Foto/Karya Siswa',
      bp2Ph: 'Contoh: Nama siswa pada lembar karya telah disamarkan dan foto kelas hanya digunakan untuk keperluan pelatihan...',
    },
    evidenceCategories: [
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
    ],
    evidencePrivacyText:
      'Seluruh berkas disimpan secara lokal di peramban perangkat ini dan tidak pernah diunggah otomatis ke internet. Samarkan nama lengkap, nomor induk, atau wajah peserta didik jika diperlukan, pastikan izin penggunaan foto pembelajaran telah diperoleh, dan hindari menampilkan data sensitif siswa pada laporan publik.',
    relatedComponents: [
      { value: 'latarBelakang', label: '1. Latar Belakang' },
      { value: 'tujuan', label: '2. Tujuan' },
      { value: 'prosesPelaksanaan', label: '3. Proses Pelaksanaan' },
      { value: 'hasilDampak', label: '4. Hasil dan Dampak' },
      { value: 'umum', label: 'Umum / Lintas Komponen' },
    ],
    reflection: {
      introDesc:
        'Refleksi yang jujur tidak hanya menampilkan hal yang berhasil, tetapi juga menelaah kendala dan pelajaran yang muncul agar praktik baik terus berkembang.',
      a1: 'Apa yang berjalan dengan baik?',
      a1Ph: 'Ceritakan momen atau tahapan yang berjalan efektif di kelas...',
      a2: 'Aktivitas mana yang paling efektif bagi siswa?',
      a3: 'Perubahan positif apa yang Anda amati?',
      b1: 'Kendala apa yang Anda hadapi saat pelaksanaan?',
      b1Ph: 'Misalnya keterbatasan waktu, perbedaan kesiapan siswa, atau manajemen kelompok...',
      b2: 'Bagian mana yang tidak berjalan sesuai rencana?',
      b3: 'Faktor apa saja yang memengaruhi munculnya kendala tersebut?',
      c1: 'Apa yang berubah bagi peserta didik?',
      c2: 'Bukti apa yang mendukung pengamatan ini?',
      c3: 'Apakah ada hasil atau respons yang tidak terduga?',
      d1: 'Pelajaran terpenting apa yang Anda peroleh?',
      d2: 'Jika mengulang praktik ini lagi, apa yang akan Anda lakukan secara berbeda?',
      e1: 'Apa yang akan Anda perbaiki?',
      e2: 'Apa yang akan tetap Anda pertahankan?',
      e3: 'Bagaimana Anda akan mengembangkan praktik ini lebih lanjut?',
    },
    exportLabels: {
      roleName: 'Guru',
      onepageProblemHeading: '1. Masalah Pembelajaran di Kelas',
      onepageStrategyHeading: '2. Strategi & Langkah Utama',
      onepageResultHeading: '3. Hasil dan Dampak Utama',
      slide1Title: 'Salindia 1 — Konteks & Latar Belakang Masalah',
      slide2Title: 'Salindia 2 — Strategi & Tujuan Praktik Baik',
      slide3Title: 'Salindia 3 — Pelaksanaan di Kelas',
      slide4Title: 'Salindia 4 — Hasil Nyata & Bukti',
      slide5Title: 'Salindia 5 — Refleksi Jujur & Pembelajaran bagi Rekan Guru',
      fullSecA: 'A. Latar Belakang Praktik Baik',
      fullSecB: 'B. Tujuan Praktik Baik',
      fullSecC: 'C. Proses Pelaksanaan',
      fullSecD: 'D. Hasil dan Dampak',
      fullSecE: 'E. Daftar Bukti Pendukung',
      fullSecF: 'F. Refleksi dan Rencana Perbaikan (Apa? Lalu Apa? Selanjutnya?)',
      lb2ExportLabel: 'Permasalahan yang Dialami Siswa',
      lb3ExportLabel: 'Alasan Guru Melakukan Perubahan',
      hd4ExportLabel: 'Karya atau Capaian Siswa',
      hd5ExportLabel: 'Observasi Guru',
      refLessonLabel: 'Pembelajaran Guru (Lalu Apa?)',
    },
    example: {
      level: 'SMP / MTs (Kelas VIII)',
      subject: 'IPA',
      title: 'Kartu Pertanyaan Terbuka dalam Eksperimen Gaya dan Gerak',
      latarBelakang:
        'Ilustrasi contoh: Saat praktikum IPA, sebagian besar siswa hanya menyalin langkah kerja LKS tanpa memahami mengapa hasil percobaan kelompoknya berbeda.',
      tujuan:
        'Ilustrasi contoh: Melatih siswa merumuskan hipotesis sederhana dan menjelaskan hubungan sebab-akibat hasil percobaan secara lisan maupun tertulis.',
      prosesRingkas:
        'Guru mengganti LKS langkah baku menjadi kartu tantangan dengan tiga pertanyaan pemantik dan sesi diskusi singkat antar kelompok.',
      hasilCatatan:
        'Kelompok yang sebelumnya pasif mulai berani membandingkan data percobaan, meski beberapa siswa masih memerlukan bimbingan membaca tabel.',
    },
  },

  kepala_sekolah: {
    id: 'kepala_sekolah',
    label: 'Kepala Sekolah',
    shortDesc: 'Kepemimpinan Pembelajaran, Supervisi & Manajemen Sekolah',
    tagline: 'Dokumentasikan praktik kepemimpinan, supervisi akademik, dan inovasi budaya sekolah secara terstruktur.',
    theme: {
      sidebarBg: 'bg-[#5B1722]',
      sidebarBorder: 'border-[#431018]',
      sidebarBadge: 'bg-[#9E2A3B]/90 text-white',
      sidebarActiveNav: 'bg-[#8F2434] text-white',
      sidebarIcon: 'text-[#F4B6BF]',
      mobileOverlay: 'bg-[#5B1722]/45',
      workspaceBg: 'bg-[#9E6B73]',
      heroBox: 'border-[#D69DA6] bg-[#F2D3D7]',
      heroKicker: 'text-[#78202E]',
      heroTitle: 'text-[#5B1722]',
      heroBody: 'text-[#4E1A22]',
      heroDivider: 'border-[#5B1722]/15',
      heroButtonSecondary: 'border-[#D69DA6] bg-white text-[#5B1722] hover:bg-[#FDF6F7]',
      heroButtonSecondaryIcon: 'text-[#8F2434]',
      primaryBtn: 'bg-[#5B1722] text-white hover:bg-[#73202E]',
      accentBtn: 'bg-[#8F2434] text-white hover:bg-[#761C2A]',
      accentOutlineBtn: 'border-[#8F2434] bg-white text-[#8F2434] hover:bg-[#8F2434]/5',
      accentText: 'text-[#8F2434]',
      headingText: 'text-[#5B1722]',
      softBox: 'bg-[#F2D3D7]/60 border-[#D69DA6]/70',
      dropzone: 'border-[#5B1722]/40 bg-[#F2D3D7]/55 hover:bg-[#F2D3D7]/85',
      tabActive: 'bg-[#5B1722] text-white',
      tabInactive: 'text-[#5B1722] hover:bg-white/60',
      progressTone: 'maroon',
      badgePill: 'bg-[#F9E6E9] text-[#5B1722]',
      activeCardBorder: 'border-[#8F2434]',
      exampleHighlight: 'border-[#8F2434] bg-[#F9E6E9]/80',
      roleDot: 'bg-[#8F2434]',
    },
    profileLabels: {
      formTitle: 'Identitas Profil Kepala Sekolah',
      schoolLabel: 'Sekolah yang Dipimpin',
      schoolPlaceholder: 'Contoh: SMPN 3 Depok / SD Harapan Bangsa',
      subjectLabel: 'Fokus Kepemimpinan / Program',
      subjectPlaceholder: 'Contoh: Supervisi Akademik / Komunitas Belajar',
      cohortLabel: 'Wilayah Binaan / MKKS / K3S (Opsional)',
      cohortPlaceholder: 'Contoh: MKKS Wilayah Timur',
      firstTitlePlaceholder: 'Contoh: Supervisi Klinis Berbasis Coaching untuk Meningkatkan Mutu Pembelajaran',
      defaultProjectTitlePrefix: 'Praktik Baik Kepemimpinan',
    },
    discover: {
      introTitle: 'Temukan Praktik Kepemimpinan Sekolah yang Berdampak',
      introDesc:
        'Praktik baik kepala sekolah lahir dari tantangan nyata dalam mengelola mutu pembelajaran, membina guru, membangun budaya kolaborasi, dan menghadirkan layanan belajar yang berpihak pada siswa.',
      stepShortTitles: {
        A: 'Pengalaman Memimpin',
        B: 'Tantangan Sekolah',
        C: 'Strategi Kepemimpinan',
        D: 'Dampak Ekosistem',
        E: 'Fokus & Judul Program',
      },
      stepAHeading: 'Bagian A — Pengalaman Kepemimpinan di Sekolah',
      stepAHint: 'Tuliskan momen nyata kepemimpinan atau pengelolaan program sekolah yang paling bermakna.',
      qA1: '1. Inisiatif kepemimpinan atau perubahan sekolah apa yang paling membuat Anda bangga?',
      qA1Placeholder: 'Ceritakan program, sistem supervisi, atau perubahan budaya sekolah yang Anda dorong...',
      qA2: '2. Kondisi sekolah atau tantangan guru seperti apa yang memicu inisiatif tersebut?',
      qA2Placeholder: 'Misalnya: komunitas belajar belum aktif, supervisi masih administratif, atau capaian literasi menurun...',
      qA3: '3. Strategi kepemimpinan, kebijakan, atau pola pendampingan apa yang Anda terapkan?',
      qA3Placeholder: 'Jelaskan langkah kolaborasi, coaching, manajemen sumber daya, atau kebijakan yang dijalankan...',
      qA4: '4. Perubahan apa yang Anda amati pada guru, staf, maupun iklim belajar siswa?',
      qA4Placeholder: 'Apa kebiasaan baru yang mulai tumbuh di kalangan guru atau warga sekolah?',
      stepBHeading: 'Bagian B — Identifikasi Tantangan & Kebutuhan Sekolah',
      stepBHint: 'Petakan kondisi awal sekolah berdasarkan data Rapor Pendidikan, EDS, atau supervisi.',
      qB1: 'Kondisi awal ekosistem sekolah',
      qB1Placeholder: 'Gambarkan budaya kerja guru, tata kelola sekolah, atau capaian mutu sebelum program...',
      qB2: 'Tantangan manajerial / pembelajaran yang spesifik',
      qB2Placeholder: 'Persoalan konkret apa yang paling menghambat peningkatan kualitas pembelajaran di sekolah?',
      qB3: 'Kebutuhan guru, tenaga kependidikan, dan sekolah',
      qB3Placeholder: 'Dukungan, ruang belajar bersama, atau sistem apa yang dibutuhkan para pendidik?',
      qB4: 'Mengapa pembenahan ini mendesak dan strategis bagi sekolah?',
      qB4Placeholder: 'Apa dampaknya terhadap layanan pendidikan jika tantangan ini tidak segera diatasi?',
      stepCHeading: 'Bagian C — Strategi Kepemimpinan & Rancangan Program',
      stepCHint: 'Jelaskan pendekatan kepemimpinan dan alasan pemilihan strategi perubahan.',
      qC1: 'Program atau tindakan kepemimpinan apa yang Anda jalankan?',
      qC1Placeholder: 'Tuliskan inti strategi kepemimpinan, supervisi, atau inovasi manajemen sekolah...',
      qC2: 'Mengapa pendekatan ini dipilih sesuai karakter sekolah Anda?',
      qC2Placeholder: 'Mengapa strategi ini realistis dan sesuai dengan kesiapan guru serta sumber daya sekolah?',
      qC3: 'Bagaimana tahapan pelaksanaannya secara garis besar?',
      qC3Placeholder: 'Tuliskan alur mulai dari perencanaan bersama tim, sosialisasi, pendampingan, hingga evaluasi...',
      qC4: 'Apa nilai kepemimpinan paling bermakna dari proses ini?',
      qC4Placeholder: 'Pelajaran berharga tentang menggerakkan orang dan budaya sekolah...',
      stepDHeading: 'Bagian D — Dampak Awal pada Guru & Budaya Sekolah',
      stepDHint: 'Catat perubahan teramati pada kinerja pendidik, kolaborasi, dan dukungan bukti awal.',
      qD1: 'Apa yang berubah setelah program kepemimpinan dijalankan?',
      qD1Placeholder: 'Perubahan budaya kerja guru, kualitas RPP/pembelajaran, atau suasana sekolah yang terlihat...',
      qD2: 'Kelompok guru / unit sekolah mana yang paling merasakan dampaknya?',
      qD2Placeholder: 'Contoh: guru rumpun IPA, wali kelas rendah, tim manajemen sekolah, atau seluruh dewan guru...',
      qD3: 'Bukti awal apa yang sudah Anda himpun?',
      qD3Hint: 'Misalnya notula rapat, instrumen supervisi, daftar hadir kombel, foto kegiatan, atau Rapor Pendidikan.',
      qD3Placeholder: 'Sebutkan dokumen/bukti manajerial yang sudah tersedia...',
      targetLabel: 'Sasaran Program (Guru / Unit / Warga Sekolah)',
      targetHint: 'Contoh: seluruh guru mata pelajaran, tim komunitas belajar sekolah, wali kelas I–VI',
      targetPlaceholder: 'Sebutkan sasaran program kepemimpinan Anda...',
      titlePlaceholder: 'Contoh: Supervisi Coaching Kolaboratif untuk Mengaktifkan Komunitas Belajar Sekolah',
      focusPattern: 'Pola: "Saya menerapkan [strategi kepemimpinan] untuk mengatasi [tantangan sekolah] bagi [sasaran]."',
      buildFocusStatement: (strategy, problem, target) =>
        `Saya menerapkan ${strategy} untuk mengatasi ${problem} bagi ${target}.`,
    },
    sectionMeta: {
      latarBelakang: {
        number: '01',
        title: 'Latar Belakang & Tantangan Sekolah',
        subtitle: 'Memetakan kondisi awal sekolah, tantangan mutu/manajerial, dan dasar data perubahan.',
      },
      tujuan: {
        number: '02',
        title: 'Tujuan Program & Kepemimpinan',
        subtitle: 'Merumuskan target peningkatan kapasitas guru, tata kelola, dan layanan pembelajaran.',
      },
      prosesPelaksanaan: {
        number: '03',
        title: 'Strategi & Pelaksanaan Program',
        subtitle: 'Menguraikan perencanaan strategis, penggerakan tim, pendampingan guru, dan evaluasi.',
      },
      hasilDampak: {
        number: '04',
        title: 'Hasil, Dampak & Keberlanjutan',
        subtitle: 'Menyajikan perubahan kinerja pendidik, budaya sekolah, dan imbasnya bagi siswa.',
      },
      buktiPendukung: {
        number: '05',
        title: 'Bukti Kepemimpinan & Supervisi',
        subtitle: 'Menautkan artefak manajerial, notula, supervisi, dan dokumentasi kegiatan sekolah.',
      },
    },
    docFields: {
      lb1: '1. Bagaimana kondisi awal sekolah sebelum program dijalankan?',
      lb1Ph: 'Ceritakan profil sekolah, iklim kolaborasi guru, dan pola kepemimpinan/supervisi sebelumnya...',
      lb2: '2. Tantangan spesifik apa yang dihadapi dalam mutu pembelajaran atau tata kelola?',
      lb2Ph: 'Jelaskan kesenjangan yang tampak berdasarkan supervisi, evaluasi diri sekolah, atau Rapor Pendidikan...',
      lb3: '3. Mengapa inovasi kepemimpinan ini mendesak untuk dilakukan?',
      lb3Ph: 'Apa urgensi bagi pengembangan profesional guru dan kemajuan sekolah?',
      lb4: '4. Data atau bukti awal apa yang mendasari analisis masalah sekolah ini?',
      lb4Ph: 'Misalnya: rekap hasil supervisi semester lalu, catatan rapat dewan guru, atau data capaian literasi-numerasi...',
      lb5: 'Narasi Utuh Latar Belakang Sekolah (Opsional — untuk laporan)',
      lb5Ph: 'Gabungkan keempat poin di atas menjadi narasi konteks sekolah yang utuh...',
      tj1: '1. Apa tujuan utama program atau praktik kepemimpinan ini?',
      tj1Hint: 'Pastikan selaras dengan tantangan sekolah pada Latar Belakang.',
      tj1Ph: 'Contoh: Mengaktifkan komunitas belajar mingguan agar guru mampu merancang asesmen formatif yang efektif...',
      tj2: '2. Perubahan budaya kerja guru atau layanan sekolah apa yang ditargetkan?',
      tj2Ph: 'Contoh: Keterbukaan guru menerima umpan balik supervisi, kolaborasi lintas mapel, atau kedisiplinan program...',
      tj3: '3. Bagaimana ketercapaian tujuan kepemimpinan tersebut diukur atau dipantau?',
      tj3Ph: 'Contoh: Melalui lembar observasi kelas, kehadiran & tindak lanjut kombel, serta survei umpan balik guru...',
      tj4: 'Rumusan Tujuan Program Ringkas (Untuk bagian inti laporan)',
      tj4Ph: 'Tulis rumusan tujuan program sekolah yang padat dan jelas...',
      ppGroupA: 'A. Perencanaan Strategis & Pengorganisasian',
      pp1: 'Perencanaan program & pemetaan kebutuhan sekolah',
      pp1Ph: 'Bagaimana Anda memetakan kebutuhan guru, menyusun jadwal, atau menyelaraskan dengan RKAS/program sekolah?',
      pp2: 'Dukungan sumber daya, sarana & kebijakan',
      pp2Ph: 'SK tim, instrumen supervisi, alokasi waktu khusus, atau dukungan fasilitas sekolah...',
      pp3: 'Panduan / SOP / perangkat pendampingan',
      pp3Ph: 'Instrumen supervisi, alur coaching, atau panduan pelaksanaan yang disiapkan...',
      pp4: 'Pembagian peran tim & pengorganisasian guru',
      pp4Ph: 'Misalnya: pembentukan tim pengembang kurikulum, koordinator kombel, atau pendampingan sejawat...',
      ppGroupB: 'B. Tahap Implementasi & Penggerakan Sekolah',
      pp5: 'Sosialisasi & penyamaan visi bersama warga sekolah',
      pp5Ph: 'Bagaimana Anda mengomunikasikan tujuan program dan membangun komitmen guru/staf/komite?',
      pp6: 'Pelaksanaan inti program & pendampingan/supervisi',
      pp6Ph: 'Jelaskan langkah implementasi nyata mulai dari rapat awal, observasi/coaching, hingga refleksi bersama...',
      pp7: 'Peran kepala sekolah dan keterlibatan aktif guru/warga sekolah',
      pp7Ph: 'Bagaimana Anda memfasilitasi, memantau, serta memberi ruang inisiatif bagi guru dan tenaga kependidikan?',
      ppGroupC: 'C. Pemantauan, Evaluasi & Penyesuaian Kebijakan',
      pp8: 'Dinamika nyata yang terjadi selama program berjalan',
      pp8Ph: 'Ceritakan respons guru, kesesuaian jadwal sekolah, maupun kendala koordinasi di lapangan...',
      pp9: 'Penyesuaian strategis yang Anda lakukan',
      pp9Ph: 'Contoh: menyesuaikan jadwal kombel agar tidak berbenturan jam mengajar, atau menyederhanakan instrumen supervisi...',
      hd1: '1. Capaian keterlaksanaan program secara langsung',
      hd1Ph: 'Persentase keterlaksanaan supervisi/kombel, dokumen yang terbit, atau target program yang tercapai...',
      hd2: '2. Perubahan partisipasi & kolaborasi pendidik',
      hd2Ph: 'Bagaimana antusiasme guru berbagi praktik baik, berdiskusi, dan saling mengobservasi?',
      hd3: '3. Perubahan kualitas pembelajaran di kelas',
      hd3Ph: 'Perbaikan praktik mengajar guru yang mulai terlihat saat supervisi maupun dampaknya pada siswa...',
      hd4: '4. Produk kebijakan, inovasi sekolah, atau capaian kelembagaan',
      hd4Ph: 'Contoh: bank modul ajar sekolah, budaya refleksi rutin, atau peningkatan iklim keamanan/kebersihan...',
      hd5: '5. Catatan pemantauan & supervisi kepala sekolah',
      hd5Ph: 'Hasil pengamatan langsung Anda terhadap dinamika dewan guru dan ekosistem sekolah...',
      hd6: '6. Dampak ikutan tak terduga & rencana pengimbasan',
      hd6Ph: 'Dampak positif baru yang muncul, misalnya keterlibatan orang tua atau permintaan berbagi dari sekolah imbas...',
      bp1: 'Ringkasan Keterkaitan Bukti Manajerial & Supervisi',
      bp1Ph: 'Jelaskan bagaimana artefak supervisi, notula, dan dokumentasi kegiatan membuktikan perubahan di sekolah...',
      bp2: 'Catatan Etika Data Pendidik & Privasi Warga Sekolah',
      bp2Ph: 'Contoh: Catatan kelemahan individu guru pada instrumen supervisi dirahasiakan dan hanya digunakan untuk pembinaan...',
    },
    evidenceCategories: [
      {
        value: 'initial_conditions',
        label: 'Data Awal / EDS / Rapor Sekolah',
        description: 'Cuplikan Rapor Pendidikan, evaluasi diri sekolah, atau rekap supervisi awal.',
      },
      {
        value: 'implementation',
        label: 'Bukti Program & Supervisi',
        description: 'SK tim, jadwal, daftar hadir kombel, instrumen supervisi, dan foto pendampingan.',
      },
      {
        value: 'student_work',
        label: 'Produk Kebijakan / Inovasi',
        description: 'Panduan sekolah, SOP, bank praktik baik guru, atau produk inovasi program.',
      },
      {
        value: 'learning_outcomes',
        label: 'Rekap Kinerja & Mutu Sekolah',
        description: 'Perbandingan hasil supervisi, peningkatan partisipasi guru, atau capaian siswa.',
      },
      {
        value: 'reflection',
        label: 'Umpan Balik Guru & Refleksi',
        description: 'Notula refleksi dewan guru, angket kepuasan guru/orang tua, atau jurnal kepala sekolah.',
      },
    ],
    evidencePrivacyText:
      'Seluruh berkas disimpan lokal di perangkat ini. Jaga kerahasiaan data evaluasi personal guru, nilai individu siswa, atau dokumen internal sekolah yang sensitif sebelum membagikan laporan ke forum eksternal.',
    relatedComponents: [
      { value: 'latarBelakang', label: '1. Latar Belakang Sekolah' },
      { value: 'tujuan', label: '2. Tujuan Program' },
      { value: 'prosesPelaksanaan', label: '3. Strategi & Pelaksanaan' },
      { value: 'hasilDampak', label: '4. Hasil & Keberlanjutan' },
      { value: 'umum', label: 'Umum / Lintas Komponen' },
    ],
    reflection: {
      introDesc:
        'Refleksi kepemimpinan membantu kepala sekolah menimbang efektivitas strategi kolaborasi, membaca resistensi atau kendala tim, dan menyiapkan penguatan sistem sekolah.',
      a1: 'Strategi kepemimpinan atau kolaborasi apa yang paling berhasil?',
      a1Ph: 'Ceritakan pendekatan penggerakan tim atau supervisi yang disambut baik oleh guru...',
      a2: 'Mekanisme pendampingan mana yang paling berdampak bagi guru?',
      a3: 'Perubahan positif apa yang tampak pada iklim dan budaya sekolah?',
      b1: 'Kendala koordinasi atau sumber daya apa yang muncul selama pelaksanaan?',
      b1Ph: 'Misalnya keterbatasan waktu guru, perbedaan kesiapan tim, atau beban administrasi...',
      b2: 'Bagian program mana yang belum berjalan sesuai rencana awal?',
      b3: 'Faktor internal atau eksternal apa yang memicu kendala tersebut?',
      c1: 'Apa dampak paling nyata bagi kinerja guru dan pengalaman belajar siswa?',
      c2: 'Bukti pemantauan atau supervisi apa yang memperkuat pengamatan ini?',
      c3: 'Adakah respons atau dampak positif/tantangan yang tidak terduga?',
      d1: 'Pelajaran kepemimpinan terpenting apa yang Anda peroleh?',
      d2: 'Jika merancang program serupa di periode berikutnya, apa yang akan Anda ubah?',
      e1: 'Aspek program atau tata kelola apa yang perlu diperbaiki?',
      e2: 'Praktik baik manajemen/supervisi apa yang akan dibakukan dan dipertahankan?',
      e3: 'Bagaimana rencana keberlanjutan dan pengimbasan ke komunitas sekolah?',
    },
    exportLabels: {
      roleName: 'Kepala Sekolah',
      onepageProblemHeading: '1. Tantangan & Konteks Sekolah',
      onepageStrategyHeading: '2. Strategi Kepemimpinan & Program',
      onepageResultHeading: '3. Hasil, Dampak & Budaya Sekolah',
      slide1Title: 'Salindia 1 — Konteks & Tantangan Sekolah',
      slide2Title: 'Salindia 2 — Strategi Kepemimpinan & Tujuan Program',
      slide3Title: 'Salindia 3 — Pelaksanaan & Penggerakan Warga Sekolah',
      slide4Title: 'Salindia 4 — Dampak Nyata & Bukti Manajerial',
      slide5Title: 'Salindia 5 — Refleksi Kepemimpinan & Rencana Keberlanjutan',
      fullSecA: 'A. Latar Belakang & Tantangan Sekolah',
      fullSecB: 'B. Tujuan Program & Kepemimpinan',
      fullSecC: 'C. Strategi & Pelaksanaan Program',
      fullSecD: 'D. Hasil, Dampak & Keberlanjutan',
      fullSecE: 'E. Daftar Bukti Kepemimpinan & Supervisi',
      fullSecF: 'F. Refleksi Kepemimpinan & Tindak Lanjut (Apa? Lalu Apa? Selanjutnya?)',
      lb2ExportLabel: 'Tantangan Mutu / Manajerial Sekolah',
      lb3ExportLabel: 'Urgensi Perubahan Kepemimpinan',
      hd4ExportLabel: 'Produk Kebijakan atau Inovasi Sekolah',
      hd5ExportLabel: 'Pemantauan & Supervisi Kepala Sekolah',
      refLessonLabel: 'Pembelajaran Kepemimpinan (Lalu Apa?)',
    },
    example: {
      level: 'SMP (Kepala Sekolah)',
      subject: 'Supervisi Akademik & Komunitas Belajar',
      title: 'Supervisi Coaching 15 Menit & Klinik Belajar Mingguan Dewan Guru',
      latarBelakang:
        'Ilustrasi contoh: Supervisi kelas sebelumnya bersifat penilaian satu arah setahun sekali sehingga guru jarang memperoleh umpan balik praktis untuk perbaikan mengajar harian.',
      tujuan:
        'Ilustrasi contoh: Membangun budaya refleksi mengajar antar-guru melalui observasi singkat 15 menit dan dialog coaching berpasangan setiap bulan.',
      prosesRingkas:
        'Kepala sekolah bersama tim pengembang kurikulum menyusun panduan observasi sederhana 3 fokus, lalu menjadwalkan dialog reflektif non-evaluatif setelah jam mengajar.',
      hasilCatatan:
        'Mayoritas guru mulai terbuka saling mengunjungi kelas di kombel, meski penjadwalan guru lintas mata pelajaran masih perlu penyesuaian rutin.',
    },
  },

  mahasiswa: {
    id: 'mahasiswa',
    label: 'Mahasiswa Calon Guru',
    shortDesc: 'Praktik Pengalaman Lapangan (PPL) / Asistensi Mengajar',
    tagline: 'Susun portofolio praktik mengajar terbimbing, refleksi masukan guru pamong, dan inovasi kelas selama PPL.',
    theme: {
      sidebarBg: 'bg-[#14422D]',
      sidebarBorder: 'border-[#0E3121]',
      sidebarBadge: 'bg-[#247A53]/90 text-white',
      sidebarActiveNav: 'bg-[#1F6E4A] text-white',
      sidebarIcon: 'text-[#9FE2BF]',
      mobileOverlay: 'bg-[#14422D]/45',
      workspaceBg: 'bg-[#73A389]',
      heroBox: 'border-[#8FC7A9] bg-[#C4E6D3]',
      heroKicker: 'text-[#1B5A3D]',
      heroTitle: 'text-[#14422D]',
      heroBody: 'text-[#174630]',
      heroDivider: 'border-[#14422D]/15',
      heroButtonSecondary: 'border-[#8FC7A9] bg-white text-[#14422D] hover:bg-[#F4FAF7]',
      heroButtonSecondaryIcon: 'text-[#1F6E4A]',
      primaryBtn: 'bg-[#14422D] text-white hover:bg-[#1C5B3E]',
      accentBtn: 'bg-[#1F6E4A] text-white hover:bg-[#18583B]',
      accentOutlineBtn: 'border-[#1F6E4A] bg-white text-[#1F6E4A] hover:bg-[#1F6E4A]/5',
      accentText: 'text-[#1F6E4A]',
      headingText: 'text-[#14422D]',
      softBox: 'bg-[#C4E6D3]/60 border-[#8FC7A9]/70',
      dropzone: 'border-[#14422D]/40 bg-[#C4E6D3]/55 hover:bg-[#C4E6D3]/85',
      tabActive: 'bg-[#14422D] text-white',
      tabInactive: 'text-[#14422D] hover:bg-white/60',
      progressTone: 'forest',
      badgePill: 'bg-[#E3F5EB] text-[#14422D]',
      activeCardBorder: 'border-[#1F6E4A]',
      exampleHighlight: 'border-[#1F6E4A] bg-[#E3F5EB]/80',
      roleDot: 'bg-[#1F6E4A]',
    },
    profileLabels: {
      formTitle: 'Identitas Profil Mahasiswa Calon Guru',
      schoolLabel: 'Sekolah Mitra PPL / Lokasi Praktik',
      schoolPlaceholder: 'Contoh: SMAN 1 Depok / SDN Mekarjaya 2',
      subjectLabel: 'Program Studi / Bidang Studi',
      subjectPlaceholder: 'Contoh: PGSD / PPG Pendidikan Matematika',
      cohortLabel: 'LPTK / Universitas / Kelompok PPL (Opsional)',
      cohortPlaceholder: 'Contoh: PPG Gelombang 2 - UNJ',
      firstTitlePlaceholder: 'Contoh: Penerapan Media Puzzle Pecahan pada Praktik Mengajar Kelas IV',
      defaultProjectTitlePrefix: 'Praktik Baik PPL',
    },
    discover: {
      introTitle: 'Temukan Pengalaman Praktik Mengajar yang Bermakna',
      introDesc:
        'Sebagai calon guru di sekolah mitra, setiap pertemuan mengajar terbimbing dan diskusi bersama guru pamong adalah sumber belajar berharga untuk didokumentasikan menjadi portofolio profesional.',
      stepShortTitles: {
        A: 'Pengalaman PPL',
        B: 'Observasi Masalah',
        C: 'Rancangan Aksi',
        D: 'Respons & Masukan',
        E: 'Fokus & Judul PPL',
      },
      stepAHeading: 'Bagian A — Pengalaman Praktik Mengajar Terbimbing',
      stepAHint: 'Ceritakan momen mengajar di sekolah mitra yang paling memberi Anda pengalaman belajar sebagai calon guru.',
      qA1: '1. Sesi praktik mengajar atau pendampingan mana selama PPL yang paling berkesan bagi Anda?',
      qA1Placeholder: 'Ceritakan pengalaman mengajar mandiri/terbimbing yang berjalan bermakna di kelas mitra...',
      qA2: '2. Temuan apa dari observasi awal kelas atau diskusi dengan guru pamong yang memicu ide Anda?',
      qA2Placeholder: 'Misalnya: siswa cepat bosan dengan ceramah, atau kesulitan memahami konsep abstrak saat observasi awal...',
      qA3: '3. Media, metode, atau strategi pembelajaran apa yang Anda rancang dan coba terapkan?',
      qA3Placeholder: 'Jelaskan rancangan modul ajar, media sederhana, atau aktivitas belajar yang Anda bawa ke kelas...',
      qA4: '4. Perubahan respons siswa dan masukan apa yang muncul setelah pembelajaran diterapkan?',
      qA4Placeholder: 'Ceritakan reaksi siswa di kelas serta catatan apresiasi/saran dari guru pamong atau DPL...',
      stepBHeading: 'Bagian B — Hasil Observasi Awal & Identifikasi Masalah',
      stepBHint: 'Tuliskan kondisi kelas sekolah mitra sebelum Anda melaksanakan praktik pembelajaran.',
      qB1: 'Hasil observasi awal kondisi kelas sekolah mitra',
      qB1Placeholder: 'Gambarkan karakteristik peserta didik, suasana belajar, dan kebiasaan kelas saat Anda mengobservasi...',
      qB2: 'Masalah belajar spesifik yang ditemukan',
      qB2Placeholder: 'Kesulitan belajar apa yang paling jelas tampak saat observasi atau asesmen diagnostik awal?',
      qB3: 'Kebutuhan belajar peserta didik',
      qB3Placeholder: 'Pendekatan, media visual, atau bimbingan belajar seperti apa yang dibutuhkan siswa tersebut?',
      qB4: 'Mengapa masalah ini penting ditangani dalam praktik PPL Anda?',
      qB4Placeholder: 'Mengapa penting menjawab kebutuhan ini melalui rancangan pembelajaran terbimbing Anda?',
      stepCHeading: 'Bagian C — Rancangan & Strategi Pembelajaran Terbimbing',
      stepCHint: 'Jelaskan rancangan pedagogis Anda serta masukan dari guru pamong / dosen pembimbing lapangan.',
      qC1: 'Strategi atau inovasi pembelajaran apa yang Anda rancang?',
      qC1Placeholder: 'Tuliskan model, metode, atau media pembelajaran yang Anda terapkan...',
      qC2: 'Mengapa strategi ini dipilih (alasan pedagogis & konsultasi pamong)?',
      qC2Placeholder: 'Jelaskan keterkaitan strategi dengan teori belajar dan saran dari guru pamong/DPL...',
      qC3: 'Bagaimana garis besar rancangan langkah pembelajarannya?',
      qC3Placeholder: 'Tuliskan alur mulai dari persiapan perangkat ajar, kegiatan kelas, hingga asesmen...',
      qC4: 'Apa makna pengalaman ini bagi kesiapan Anda sebagai calon guru?',
      qC4Placeholder: 'Pelajaran profesional apa yang membentuk kepercayaan diri dan kompetensi mengajar Anda?',
      stepDHeading: 'Bagian D — Dampak Awal & Umpan Balik Pembimbing',
      stepDHint: 'Catat hasil pengamatan di kelas dan bukti awal dari proses PPL Anda.',
      qD1: 'Perubahan apa yang terlihat pada siswa selama praktik Anda?',
      qD1Placeholder: 'Keaktifan, antusiasme, atau pemahaman siswa yang meningkat dibanding sesi sebelumnya...',
      qD2: 'Kelompok siswa mana yang paling terbantu oleh rancangan Anda?',
      qD2Placeholder: 'Contoh: siswa kelas IV-B yang masih kesulitan berhitung dasar atau siswa yang pemalu...',
      qD3: 'Bukti awal PPL apa yang sudah Anda miliki?',
      qD3Hint: 'Misalnya modul ajar/RPP yang disetujui pamong, LKPD, foto kegiatan, atau lembar observasi.',
      qD3Placeholder: 'Sebutkan bukti yang sudah Anda kumpulkan di sekolah mitra...',
      targetLabel: 'Kelas / Peserta Didik Sasaran di Sekolah Mitra',
      targetHint: 'Contoh: siswa kelas V-A SDN Mitra, peserta didik kelas X IPS',
      targetPlaceholder: 'Sebutkan kelas sasaran praktik mengajar Anda...',
      titlePlaceholder: 'Contoh: Penggunaan Media Papan Pecahan untuk Mengatasi Kesulitan Berhitung Siswa Kelas IV',
      focusPattern: 'Pola: "Melalui praktik PPL, saya menerapkan [strategi] untuk mengatasi [masalah] pada [sasaran]."',
      buildFocusStatement: (strategy, problem, target) =>
        `Melalui praktik PPL, saya menerapkan ${strategy} untuk mengatasi ${problem} pada ${target}.`,
    },
    sectionMeta: {
      latarBelakang: {
        number: '01',
        title: 'Konteks Sekolah Mitra & Masalah',
        subtitle: 'Memaparkan hasil observasi kelas, karakteristik siswa, dan alasan rancangan aksi PPL.',
      },
      tujuan: {
        number: '02',
        title: 'Tujuan Pembelajaran & Praktik PPL',
        subtitle: 'Menetapkan capaian belajar siswa dan target peningkatan keterampilan mengajar.',
      },
      prosesPelaksanaan: {
        number: '03',
        title: 'Perancangan & Mengajar Terbimbing',
        subtitle: 'Mendokumentasikan konsultasi pamong, modul ajar, pelaksanaan kelas, dan perbaikan siklus.',
      },
      hasilDampak: {
        number: '04',
        title: 'Hasil Siswa & Masukan Pembimbing',
        subtitle: 'Menyajikan perkembangan belajar siswa serta evaluasi dari guru pamong dan DPL.',
      },
      buktiPendukung: {
        number: '05',
        title: 'Portofolio Bukti PPL & Etika',
        subtitle: 'Menghimpun perangkat ajar, foto pembelajaran, dan izin dokumentasi sekolah mitra.',
      },
    },
    docFields: {
      lb1: '1. Bagaimana kondisi kelas saat observasi awal PPL di sekolah mitra?',
      lb1Ph: 'Ceritakan profil kelas, rutinitas belajar bersama guru pamong, dan suasana kelas saat observasi...',
      lb2: '2. Masalah pembelajaran spesifik apa yang Anda temukan?',
      lb2Ph: 'Jelaskan hambatan belajar siswa yang teramati dari hasil observasi atau tes diagnostik awal...',
      lb3: '3. Mengapa Anda memilih merancang intervensi pembelajaran pada topik ini?',
      lb3Ph: 'Jelaskan relevansinya dengan kebutuhan siswa dan arahan guru pamong/dosen pembimbing...',
      lb4: '4. Bukti observasi atau data awal apa yang mendukung temuan tersebut?',
      lb4Ph: 'Misalnya: catatan lembar observasi kelas, wawancara singkat pamong, atau hasil latihan awal siswa...',
      lb5: 'Narasi Utuh Konteks & Masalah PPL (Opsional — untuk laporan)',
      lb5Ph: 'Rangkai hasil observasi awal menjadi narasi pengantar yang runtut...',
      tj1: '1. Apa tujuan pembelajaran yang ingin dicapai bersama peserta didik?',
      tj1Hint: 'Sesuaikan dengan capaian pembelajaran kurikulum dan masalah di Latar Belakang.',
      tj1Ph: 'Contoh: Siswa mampu membandingkan dua pecahan sederhana menggunakan alat peraga kertas lipat...',
      tj2: '2. Perubahan sikap belajar atau keterampilan mengajar apa yang ditargetkan?',
      tj2Ph: 'Contoh: Keaktifan siswa berdiskusi sekaligus ketepatan manajemen waktu mengajar mahasiswa...',
      tj3: '3. Bagaimana ketercapaiannya diamati atau diukur selama praktik PPL?',
      tj3Ph: 'Contoh: Melalui lembar observasi guru pamong, rubrik LKPD, dan hasil evaluasi akhir pertemuan...',
      tj4: 'Rumusan Tujuan Ringkas (Untuk bagian inti laporan PPL)',
      tj4Ph: 'Tulis rumusan tujuan yang jelas dan terukur...',
      ppGroupA: 'A. Persiapan Perangkat & Bimbingan Pamong/DPL',
      pp1: 'Penyusunan RPP / Modul Ajar & konsultasi pamong/DPL',
      pp1Ph: 'Bagaimana proses penyusunan perangkat ajar dan revisi berdasarkan arahan guru pamong/DPL?',
      pp2: 'Media pembelajaran & alat peraga yang dibuat',
      pp2Ph: 'Media visual, kartu aktivitas, slide, atau alat peraga konkret yang Anda siapkan...',
      pp3: 'LKPD, bahan ajar & instrumen asesmen',
      pp3Ph: 'Lembar kerja siswa dan soal evaluasi formatif yang digunakan...',
      pp4: 'Pengaturan kelas & skenario pengelompokan siswa',
      pp4Ph: 'Bagaimana Anda menata tempat duduk, kelompok belajar, atau aturan kelas saat praktik?',
      ppGroupB: 'B. Pelaksanaan Mengajar Terbimbing',
      pp5: 'Kegiatan pendahuluan & apersepsi kelas',
      pp5Ph: 'Bagaimana Anda membuka kelas, membangun kedekatan dengan siswa, dan menyampaikan tujuan?',
      pp6: 'Langkah kegiatan inti pembelajaran',
      pp6Ph: 'Ceritakan urutan aktivitas siswa dan penerapan metode/media dari awal hingga akhir inti...',
      pp7: 'Peran mahasiswa calon guru, siswa & pendampingan pamong',
      pp7Ph: 'Bagaimana Anda memandu diskusi kelas dan peran guru pamong saat mengamati jalannya sesi?',
      ppGroupC: 'C. Evaluasi Pertemuan & Perbaikan Siklus Berikutnya',
      pp8: 'Apa yang sebenarnya terjadi di kelas (termasuk catatan pamong)?',
      pp8Ph: 'Ceritakan kelancaran kelas, respons siswa di luar dugaan, serta umpan balik langsung dari pamong/DPL...',
      pp9: 'Penyesuaian apa yang Anda lakukan saat itu atau pada praktik berikutnya?',
      pp9Ph: 'Contoh: memperjelas instruksi LKPD, mengatur intonasi suara, atau menambah bimbingan kelompok pasif...',
      hd1: '1. Capaian hasil belajar siswa setelah pembelajaran',
      hd1Ph: 'Hasil kuis/evaluasi formatif atau ketuntasan LKPD yang dicapai siswa pada sesi praktik...',
      hd2: '2. Perubahan keaktifan & antusiasme siswa',
      hd2Ph: 'Bagaimana respons, keberanian bertanya, dan keterlibatan siswa saat diajar dengan strategi baru?',
      hd3: '3. Perkembangan pemahaman konsep siswa',
      hd3Ph: 'Bagian materi yang sudah dikuasai siswa dan bagian yang masih memerlukan penguatan...',
      hd4: '4. Hasil karya / LKPD peserta didik',
      hd4Ph: 'Jelaskan contoh hasil kerja, proyek mini, atau catatan refleksi siswa selama praktik Anda...',
      hd5: '5. Catatan observasi mahasiswa & evaluasi guru pamong/DPL',
      hd5Ph: 'Rangkuman evaluasi diri Anda dan poin penguatan/saran dari guru pamong atau dosen pembimbing...',
      hd6: '6. Temuan tak terduga & perkembangan kompetensi calon guru',
      hd6Ph: 'Hal baru yang Anda pelajari tentang dinamika kelas nyata yang belum ditemui di bangku kuliah...',
      bp1: 'Ringkasan Keterkaitan Bukti Portofolio PPL',
      bp1Ph: 'Jelaskan hubungan antara RPP/modul ajar, foto praktik, dan hasil kerja siswa dengan uraian laporan...',
      bp2: 'Catatan Izin Sekolah Mitra & Privasi Siswa',
      bp2Ph: 'Contoh: Dokumentasi foto kelas telah seizin guru pamong/sekolah mitra dan nama siswa disamarkan...',
    },
    evidenceCategories: [
      {
        value: 'initial_conditions',
        label: 'Bukti Observasi Awal',
        description: 'Lembar observasi awal kelas, catatan wawancara guru pamong, atau tes diagnostik.',
      },
      {
        value: 'implementation',
        label: 'Perangkat & Foto Praktik PPL',
        description: 'Modul ajar/RPP, media buatan mahasiswa, LKPD, dan foto saat mengajar.',
      },
      {
        value: 'student_work',
        label: 'Hasil Karya / LKPD Siswa',
        description: 'Contoh pengerjaan tugas atau proyek siswa yang dibimbing selama PPL.',
      },
      {
        value: 'learning_outcomes',
        label: 'Rekap Asesmen & Capaian',
        description: 'Daftar nilai formatif, rubrik capaian, atau perbandingan perkembangan siswa.',
      },
      {
        value: 'reflection',
        label: 'Catatan Pamong, DPL & Refleksi',
        description: 'Lembar masukan guru pamong/DPL, jurnal harian PPL, dan refleksi calon guru.',
      },
    ],
    evidencePrivacyText:
      'Seluruh berkas tersimpan lokal di peramban perangkat ini. Pastikan pengambilan foto kegiatan di sekolah mitra telah memperoleh izin dari guru pamong/kepala sekolah serta samarkan identitas pribadi siswa sebelum menyertakannya ke laporan PPL.',
    relatedComponents: [
      { value: 'latarBelakang', label: '1. Konteks & Masalah' },
      { value: 'tujuan', label: '2. Tujuan Pembelajaran' },
      { value: 'prosesPelaksanaan', label: '3. Mengajar Terbimbing' },
      { value: 'hasilDampak', label: '4. Hasil & Masukan' },
      { value: 'umum', label: 'Umum / Lintas Komponen' },
    ],
    reflection: {
      introDesc:
        'Refleksi pasca-mengajar adalah inti pembentukan guru profesional: menghubungkan teori pedagogi dari LPTK dengan realitas kelas bersama masukan guru pamong.',
      a1: 'Bagian mana dari praktik mengajar Anda yang berjalan paling baik?',
      a1Ph: 'Ceritakan tahapan ajar, penguasaan kelas, atau media yang berhasil memantik perhatian siswa...',
      a2: 'Aktivitas belajar mana yang paling disukai dan dipahami siswa?',
      a3: 'Kemajuan apa yang Anda rasakan dalam keterampilan mengajar Anda?',
      b1: 'Tantangan pengelolaan kelas atau materi apa yang Anda hadapi saat praktik?',
      b1Ph: 'Misalnya mengelola waktu mengajar, menjaga fokus siswa belakang, atau menjawab pertanyaan tak terduga...',
      b2: 'Bagian skenario RPP/modul ajar mana yang meleset dari perkiraan?',
      b3: 'Faktor apa yang menyebabkan tantangan tersebut muncul (termasuk catatan pamong/DPL)?',
      c1: 'Apa dampak nyata praktik Anda terhadap pemahaman dan antusiasme siswa?',
      c2: 'Bukti atau catatan observasi pamong apa yang mendukung pengamatan ini?',
      c3: 'Apakah ada respons siswa atau temuan kelas yang mengejutkan Anda?',
      d1: 'Pelajaran pedagogis terpenting apa yang Anda bawa sebagai calon guru?',
      d2: 'Pada praktik mengajar berikutnya, hal konkret apa yang akan Anda perbaiki?',
      e1: 'Keterampilan mengajar atau bagian perangkat ajar apa yang akan diperbaiki?',
      e2: 'Kebiasaan mengajar positif apa yang akan terus Anda pertahankan?',
      e3: 'Bagaimana rencana Anda menerapkan pengalaman PPL ini saat bertugas sebagai guru kelak?',
    },
    exportLabels: {
      roleName: 'Mahasiswa Calon Guru',
      onepageProblemHeading: '1. Hasil Observasi & Masalah Kelas Mitra',
      onepageStrategyHeading: '2. Rancangan & Strategi Praktik PPL',
      onepageResultHeading: '3. Hasil Belajar Siswa & Masukan Pembimbing',
      slide1Title: 'Salindia 1 — Konteks Sekolah Mitra & Masalah Kelas',
      slide2Title: 'Salindia 2 — Rancangan Inovasi & Tujuan Praktik PPL',
      slide3Title: 'Salindia 3 — Pelaksanaan Mengajar Terbimbing',
      slide4Title: 'Salindia 4 — Hasil Belajar Siswa & Bukti Portofolio',
      slide5Title: 'Salindia 5 — Refleksi Calon Guru & Masukan Pamong/DPL',
      fullSecA: 'A. Konteks Sekolah Mitra & Latar Belakang Masalah',
      fullSecB: 'B. Tujuan Pembelajaran & Praktik PPL',
      fullSecC: 'C. Perancangan & Pelaksanaan Mengajar Terbimbing',
      fullSecD: 'D. Hasil Belajar Siswa & Masukan Pembimbing',
      fullSecE: 'E. Portofolio Bukti Pendukung PPL',
      fullSecF: 'F. Refleksi Calon Guru & Rencana Perbaikan (Apa? Lalu Apa? Selanjutnya?)',
      lb2ExportLabel: 'Masalah Belajar yang Ditemukan saat Observasi',
      lb3ExportLabel: 'Alasan Pemilihan Strategi (Pedagogis & Arahan Pamong)',
      hd4ExportLabel: 'Hasil Karya / LKPD Siswa',
      hd5ExportLabel: 'Observasi Mahasiswa & Masukan Guru Pamong/DPL',
      refLessonLabel: 'Pembelajaran Calon Guru (Lalu Apa?)',
    },
    example: {
      level: 'Mahasiswa Calon Guru (PPG / PPL SD)',
      subject: 'PGSD — Matematika Kelas IV',
      title: 'Papan Lipat Pecahan pada Praktik Mengajar Terbimbing Kelas IV',
      latarBelakang:
        'Ilustrasi contoh: Saat observasi minggu pertama PPL, banyak siswa kelas IV masih keliru membandingkan pecahan 1/2 dan 1/3 karena hanya melihat angka penyebut tanpa visualisasi bagian utuh.',
      tujuan:
        'Ilustrasi contoh: Membantu siswa membandingkan pecahan sederhana menggunakan pita kertas warna sekaligus melatih manajemen diskusi kelompok oleh mahasiswa PPL.',
      prosesRingkas:
        'Setelah berkonsultasi dengan guru pamong, mahasiswa menyiapkan kartu pita kertas berpasangan, memandu eksplorasi 15 menit, lalu memperbaiki pembagian waktu kuis di pertemuan kedua.',
      hasilCatatan:
        'Siswa lebih antusias mempresentasikan hasil lipatan di papan tulis, sementara catatan guru pamong menyarankan penguatan instruksi sebelum membagi bahan.',
    },
  },
};

export function getRoleConfig(role?: UserRole): RoleMeta {
  if (role === 'kepala_sekolah') return ROLE_CONFIGS.kepala_sekolah;
  if (role === 'mahasiswa') return ROLE_CONFIGS.mahasiswa;
  return ROLE_CONFIGS.guru;
}
