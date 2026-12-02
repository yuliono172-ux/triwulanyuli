import {
  ASPEK_LIST,
  GRADE_WEIGHTS,
  type SiswaData
} from '../types/rapor';

/** Nama aspek yang lebih ramah dibaca orang tua. */
const ASPEK_HANGAT: Record<string, string> = {
  kognitif: 'Kognitif',
  afektif: 'Afektif',
  psikomotor: 'Psikomotorik',
  sosial: 'Sosial',
  islamicLiteracy: 'Literasi Keislaman',
  bilingual: 'Kemampuan Bilingual',
  talents: 'Talenta',
  experience: 'Pengalaman',
  inklusivitas: 'Inklusivitas'
};

/** Ubah NAMA KAPITAL menjadi Kapital Di Awal Kata agar enak dibaca orang tua. */
export const formatStudentName = (name: string) =>
  name
    .trim()
    .toLocaleLowerCase('id-ID')
    .replace(/(^|[\s'-])\p{L}/gu, (letter) => letter.toLocaleUpperCase('id-ID'));

const gradeFromValues = (values: string[]): string => {
  const ratedValues = values.filter((value) => Object.prototype.hasOwnProperty.call(GRADE_WEIGHTS, value));
  if (ratedValues.length === 0) return '-';
  const average = ratedValues.reduce((total, value) => total + GRADE_WEIGHTS[value], 0) / ratedValues.length;
  if (average >= 4.5) return 'Exceptional';
  if (average >= 3.5) return 'A';
  if (average >= 2.5) return 'B';
  if (average >= 1.5) return 'C';
  return 'Defisit';
};

/** Predikat sebuah aspek berdasarkan rata-rata indikatornya. */
export const getAspectGrade = (siswa: SiswaData, aspectId: string): string => {
  if (siswa.overallGrades && Object.prototype.hasOwnProperty.call(GRADE_WEIGHTS, siswa.overallGrades[aspectId])) {
    return siswa.overallGrades[aspectId];
  }
  const aspekMeta = ASPEK_LIST.find((a) => a.id === aspectId);
  if (!aspekMeta) return '-';
  const section = (siswa?.[aspectId as keyof SiswaData] as Record<string, string> | undefined) || {};
  const values = aspekMeta.indikatorList
    .map((ind) => section[ind.key])
    .filter((value): value is string => Boolean(value));
  return gradeFromValues(values);
};

const scoreOf = (grade: string) => (GRADE_WEIGHTS[grade] ?? 0);

/** Gabungkan daftar kata dengan koma dan "serta" di akhir. */
const joinNames = (items: string[]) => {
  const clean = items.filter(Boolean);
  if (clean.length === 0) return '';
  if (clean.length === 1) return clean[0];
  return `${clean.slice(0, -1).join(', ')} serta ${clean[clean.length - 1]}`;
};

interface AspectNarrativeProfile {
  subject: (name: string) => string;
  strength: string;
  growth: string;
  suggestionTitle: string;
  suggestion: string;
}

/** Bahasa capaian dan ide pendampingan yang diselaraskan dengan tiap aspek. */
const ASPECT_NARRATIVES: Record<string, AspectNarrativeProfile> = {
  kognitif: {
    subject: (name) => `kemampuan kognitif ${name}`,
    strength: 'daya ingatnya dalam menyerap informasi baru',
    growth: 'ketahanan fokus saat belajar dan kemandiriannya dalam memahami instruksi',
    suggestionTitle: 'Menguatkan Fokus dan Daya Ingat',
    suggestion: 'Ajak Ananda menyusun puzzle, bermain tebak cerita, atau menuturkan kembali cerita yang baru dibacakan. Kegiatan singkat dan menyenangkan dapat melatih fokus sekaligus daya ingatnya.'
  },
  afektif: {
    subject: (name) => `sikap dan pengelolaan emosi ${name}`,
    strength: 'semangat belajarnya serta kepekaannya terhadap perasaan orang lain',
    growth: 'kemampuannya mengenali dan mengelola emosi, terutama saat menghadapi situasi yang menantang',
    suggestionTitle: 'Menguatkan Fokus dan Manajemen Emosi',
    suggestion: 'Luangkan waktu untuk berbincang tentang perasaannya setelah bermain atau belajar. Permainan bersama yang melatih konsentrasi dan sportivitas juga dapat membantu Ananda belajar mengelola emosi.'
  },
  psikomotor: {
    subject: (name) => `kemampuan motorik ${name}`,
    strength: 'keaktifan dan koordinasi motorik kasarnya',
    growth: 'ketelitian serta kerapian koordinasi tangan saat menulis dan menggambar',
    suggestionTitle: 'Mengasah Ketelitian Motorik Halus',
    suggestion: 'Sediakan kegiatan santai yang melatih koordinasi mata dan tangan, seperti mewarnai gambar detail, meronce, melipat kertas, atau membuat jurnal gambar singkat.'
  },
  sosial: {
    subject: (name) => `kemampuan sosial ${name}`,
    strength: 'kepeduliannya dan kesediaannya bekerja sama dengan teman',
    growth: 'keberaniannya menyampaikan pendapat, mengambil peran, dan memikul tanggung jawab dalam kelompok',
    suggestionTitle: 'Melatih Keberanian dan Kepemimpinan',
    suggestion: 'Ajak Ananda bermain bersama saudara atau teman sebaya, lalu beri kesempatan bergiliran menjadi pemimpin permainan atau menentukan aturan main.'
  },
  islamicLiteracy: {
    subject: (name) => `kecintaan ${name} pada nilai-nilai keislaman`,
    strength: 'semangatnya mengikuti tilawah, hafalan, dan kegiatan ibadah',
    growth: 'pembiasaan adab sehari-hari serta konsistensinya dalam beribadah',
    suggestionTitle: 'Menjaga Kebiasaan Ibadah dan Adab',
    suggestion: 'Dampingi Ananda membaca atau mengulang hafalan Al-Qur’an dalam suasana yang hangat. Bapak/Ibu juga dapat mengajak Ananda membiasakan doa dan adab baik melalui contoh sehari-hari.'
  },
  bilingual: {
    subject: (name) => `kemampuan bilingual ${name}`,
    strength: 'keberaniannya menggunakan dua bahasa dan ketertarikannya pada kosakata baru',
    growth: 'kepercayaan dirinya untuk terus mencoba berbicara dan bereksplorasi dengan kosakata baru',
    suggestionTitle: 'Menumbuhkan Keberanian Berbahasa',
    suggestion: 'Ajak Ananda menyebutkan benda atau menceritakan kegiatan sehari-hari dengan kosakata baru dalam bahasa Inggris. Berikan apresiasi pada keberaniannya mencoba, tanpa menuntut harus selalu benar.'
  },
  talents: {
    subject: (name) => `minat dan bakat ${name}`,
    strength: 'inisiatifnya mengenali keunikan diri serta menekuni hal-hal yang ia minati',
    growth: 'konsistensinya mengembangkan minat dan menuntaskan kegiatan yang dipilih',
    suggestionTitle: 'Memberi Ruang untuk Minat dan Bakat',
    suggestion: 'Kenali kegiatan yang paling menarik bagi Ananda, lalu sediakan waktu dan bahan sederhana untuk bereksplorasi. Apresiasi proses dan rasa ingin tahunya, bukan hanya hasil akhirnya.'
  },
  experience: {
    subject: (name) => `keterbukaan ${name} terhadap pengalaman belajar`,
    strength: 'antusiasmenya mencoba kegiatan baru dan mengamati lingkungan sekitar',
    growth: 'ketelitian saat mengamati detail serta keberaniannya menceritakan kembali hasil pengamatan',
    suggestionTitle: 'Mengembangkan Pengamatan dan Bercerita',
    suggestion: 'Ajak Ananda mengamati tanaman, benda, atau kegiatan di sekitar rumah. Setelah itu, beri kesempatan untuk menceritakan hal yang ia lihat dan pelajaran yang ia dapatkan.'
  },
  inklusivitas: {
    subject: (name) => `sikap inklusif ${name}`,
    strength: 'keterbukaannya dalam berteman dan menghargai perbedaan',
    growth: 'konsistensinya menunjukkan sikap adil, berbagi, dan merangkul semua teman',
    suggestionTitle: 'Merawat Sikap Peduli dan Inklusif',
    suggestion: 'Biasakan kegiatan berbagi dan bekerja sama di rumah. Ajak Ananda membicarakan cara menghargai perbedaan serta menunjukkan kepedulian kepada orang lain.'
  }
};

/** Sifat hangat yang menonjol, mengikuti aspek terkuat. */
const SIFAT_ASPEK: Record<string, string> = {
  kognitif: 'penuh rasa ingin tahu',
  afektif: 'hangat dan peka terhadap perasaan orang lain',
  psikomotor: 'ceria dan aktif bergerak',
  sosial: 'mudah bergaul dan peduli pada teman',
  islamicLiteracy: 'santun dan tumbuh cinta pada Al-Qur\u2019an',
  bilingual: 'terbuka pada hal baru dan mudah beradaptasi',
  talents: 'unik, kreatif, dan bersemangat',
  experience: 'antusias mencoba hal baru',
  inklusivitas: 'hangat dan mau merangkul siapa saja'
};

const ASPEK_PUJIAN: Record<string, string> = {
  kognitif: 'Ia mampu menyerap informasi baru dan menunjukkan rasa ingin tahu saat belajar.',
  afektif: 'Ia menunjukkan semangat belajar dan kepekaan terhadap orang-orang di sekitarnya.',
  psikomotor: 'Ia aktif bergerak dan terus mengembangkan keterampilan motoriknya.',
  sosial: 'Ia peduli terhadap teman dan bersedia bekerja sama dalam kegiatan kelompok.',
  islamicLiteracy: 'Ia menunjukkan kecintaan pada Al-Qur’an dan semangat dalam kegiatan keagamaan.',
  bilingual: 'Ia mulai percaya diri menggunakan dua bahasa dan mencoba kosakata baru.',
  talents: 'Ia mengenali keunikan dirinya dan menekuni minatnya dengan penuh antusias.',
  experience: 'Ia terbuka mencoba pengalaman baru dan jeli mengamati lingkungan sekitarnya.',
  inklusivitas: 'Ia menghargai perbedaan dan ikut menciptakan suasana pertemanan yang hangat.'
};

const PENGUATAN_ASPEK: Record<string, string> = {
  kognitif: 'memusatkan perhatian lebih lama dan memahami arahan secara mandiri',
  afektif: 'mengelola emosi dan menjaga semangat saat menghadapi kesulitan',
  psikomotor: 'meningkatkan ketelitian saat menulis dan menggambar',
  sosial: 'menjadi lebih berani menyampaikan pendapat di depan teman-temannya',
  islamicLiteracy: 'membiasakan diri berdoa dan membaca Al-Qur\u2019an setiap hari',
  bilingual: 'menjadi lebih percaya diri saat berbicara dalam bahasa Inggris',
  talents: 'menekuni minat secara lebih terarah dan konsisten',
  experience: 'menceritakan kembali pengalaman dan pelajaran yang ia dapatkan',
  inklusivitas: 'berbagi dan merangkul teman yang membutuhkan dukungan'
};

interface AspectRank {
  id: string;
  nama: string;
  grade: string;
  score: number;
}

/** Urutkan aspek yang sudah dinilai dari capaian tertinggi ke terendah. */
const rankAspects = (siswa: SiswaData): AspectRank[] =>
  ASPEK_LIST.map((aspect) => {
    const grade = getAspectGrade(siswa, aspect.id);
    return { id: aspect.id, nama: aspect.nama, grade, score: scoreOf(grade) };
  })
    .filter((item) => item.grade !== '-')
    .sort((a, b) => b.score - a.score || a.nama.localeCompare(b.nama));

const aspectLabel = (id: string) =>
  ASPEK_HANGAT[id] || ASPEK_LIST.find((item) => item.id === id)?.nama || id;

const aspectOrder = (id: string) => ASPEK_LIST.findIndex((aspect) => aspect.id === id);

/**
 * Pilih aspek yang masih perlu ditumbuhkan (maksimal 3), tanpa mengulang aspek
 * yang sudah disebut sebagai kekuatan.
 * Prioritas: aspek dengan capaian C/Defisit; jika tidak ada, ambil capaian terendah.
 * Dipakai bersama oleh Refleksi dan Saran agar isi keduanya selaras.
 */
const selectGrowthAspects = (ranked: AspectRank[], exclude: string[] = []): AspectRank[] => {
  if (ranked.length === 0) return [];
  const support = ranked.filter((item) => item.score <= 2 && !exclude.includes(item.id));
  const pool = support.length > 0 ? support : [...ranked].reverse().filter((item) => !exclude.includes(item.id));
  return pool.slice(0, 3);
};

/** Deskripsi per aspek (dipakai tombol "Buat otomatis" dan rincian capaian). */
export const generateAspectDescription = (
  studentName: string,
  aspectId: string,
  section: Record<string, string>,
  periode?: string
): string => {
  const aspect = ASPEK_LIST.find((item) => item.id === aspectId);
  const profile = ASPECT_NARRATIVES[aspectId];
  if (!aspect || !profile) return '';

  const grade = gradeFromValues(aspect.indikatorList.map((indicator) => section[indicator.key] || ''));
  if (grade === '-') return '';

  const gradePhrase: Record<string, string> = {
    Exceptional: 'berkembang dengan sangat menonjol',
    A: 'berkembang dengan sangat baik',
    B: 'berkembang dengan baik',
    C: 'terus menunjukkan perkembangan dan membutuhkan penguatan',
    Defisit: 'masih memerlukan pendampingan secara bertahap'
  };
  const timePhrase = periode ? `Pada ${periode},` : 'Pada periode ini,';
  return `${timePhrase} ${profile.subject(formatStudentName(studentName))} ${gradePhrase[grade]}, terutama pada ${profile.strength} (Predikat ${grade}). ` +
    `Ke depannya, ${profile.growth} masih perlu terus dilatih agar potensinya semakin optimal.`;
};

export interface ReportAspectDescription {
  aspectName: string;
  description: string;
}

const getAspectDescriptions = (siswa: SiswaData, periode?: string): ReportAspectDescription[] =>
  ASPEK_LIST.map((aspect) => {
    const section = (siswa[aspect.id as keyof SiswaData] as Record<string, string> | undefined) || {};
    const description = section.deskripsi?.trim() || generateAspectDescription(siswa.nama, aspect.id, section, periode);
    return { aspectName: aspect.nama, description };
  }).filter((item) => Boolean(item.description));

const periodPhrase = (periode?: string) => (periode ? `pada ${periode}` : 'pada periode ini');
const periodIntro = (periode?: string) => (periode ? `Pada ${periode},` : 'Pada periode ini,');

/**
 * Narasi refleksi perkembangan: mengalir, hangat, dan siap dibaca orang tua.
 */
export const generateDefaultDeskripsi = (siswa: SiswaData, periode?: string): string => {
  const name = formatStudentName(siswa.nama);
  const ranked = rankAspects(siswa);

  if (ranked.length === 0) {
    return `Catatan perkembangan Ananda ${name} belum dapat kami susun karena penilaian ${periodPhrase(periode)} belum diisi. Mohon Bapak/Ibu menunggu informasi berikutnya dari wali kelas.`;
  }

  const strongest = ranked
    .slice(0, 2)
    .sort((a, b) => aspectOrder(a.id) - aspectOrder(b.id));
  const growthAspects = selectGrowthAspects(
    ranked,
    strongest.map((item) => item.id)
  );
  const trait = SIFAT_ASPEK[ranked[0].id] || 'penuh semangat';

  const paragraphs: string[] = [];

  const overallProgress = ranked[0].score >= 4
    ? 'menunjukkan perkembangan yang sangat positif'
    : ranked[0].score >= 3
      ? 'menunjukkan perkembangan yang baik'
      : 'terus menunjukkan proses perkembangan';
  const strongestNames = strongest.map((item) => aspectLabel(item.id));
  const opening =
    `${periodIntro(periode)} Ananda ${name} ${overallProgress}. ` +
      `Ia hadir di sekolah sebagai pribadi yang ${trait} dan bersemangat mengikuti kegiatan. ` +
      `Kepercayaan dirinya pun terus bertumbuh, terutama pada aspek ${joinNames(strongestNames)}.`;

  const strengthSentences = strongest
    .map((item) => ASPEK_PUJIAN[item.id])
    .filter(Boolean)
    .join(' ');
  paragraphs.push(
    `${opening} ${strengthSentences || 'Ananda terus menunjukkan kemajuan pada aspek-aspek tersebut.'}`
  );

  let supportText = '';
  if (growthAspects.length > 0) {
    const growth = growthAspects.map((item) => PENGUATAN_ASPEK[item.id]).filter(Boolean);
    if (growth.length > 0) {
      supportText =
        `Di sisi lain, Ananda masih terus berlatih untuk ${joinNames(growth)}. ` +
          `Guru akan mendampingi proses ini secara bertahap melalui aktivitas harian di kelas.`;
    }
  }

  paragraphs.push(
    `${supportText ? `${supportText} ` : ''}` +
      `Dengan sinergi antara sekolah dan rumah, kami yakin Ananda akan terus berkembang dengan penuh percaya diri. ` +
      `Terima kasih, Bapak/Ibu, atas dukungan dan pendampingan hangatnya selama ini.`
  );

  return paragraphs.join('\n\n');
};

/**
 * Saran pembimbingan: sapaan hangat + langkah praktis untuk orang tua.
 */
export const generateDefaultSaran = (siswa: SiswaData, periode?: string): string => {
  const name = formatStudentName(siswa.nama);
  const ranked = rankAspects(siswa);

  if (ranked.length === 0) {
    return `Saran untuk Ananda ${name} belum dapat disusun karena penilaian ${periodPhrase(periode)} belum tersedia. ` +
      `Setelah penilaian dilengkapi, kami akan membagikan langkah pendampingan yang sesuai.`;
  }

  const strongest = ranked
    .slice(0, 2)
    .sort((a, b) => aspectOrder(a.id) - aspectOrder(b.id));
  const growthAspects = selectGrowthAspects(
    ranked,
    strongest.map((item) => item.id)
  );
  const suggestions = growthAspects
    .map((item) => ASPECT_NARRATIVES[item.id])
    .filter((profile): profile is AspectNarrativeProfile => Boolean(profile))
    .map((profile, index) => `${index + 1}. ${profile.suggestionTitle}: ${profile.suggestion}`);

  const strengthNames = strongest.map((item) => aspectLabel(item.id));
  const opening =
    `Terima kasih, Bapak/Ibu, telah menjadi mitra terbaik dalam mendampingi tumbuh kembang Ananda ${name}. ` +
    `Melihat antusiasme dan perkembangannya pada aspek ${joinNames(strengthNames)}, ` +
    `beberapa kegiatan ringan berikut dapat dilakukan bersama di rumah untuk menguatkan area yang masih berkembang:`;

  const closing =
    `Bapak/Ibu tidak perlu melakukan semuanya sekaligus; pilihlah kegiatan yang paling sesuai dengan suasana hati Ananda. ` +
    `Setiap anak memiliki ritme bertumbuh yang unik. Mari terus menjalin komunikasi agar pendampingan di rumah dan di sekolah senantiasa selaras.`;

  if (suggestions.length === 0) {
    return `${opening}\n\n` +
      `1. Menjaga kebiasaan baik: Pertahankan rutinitas belajar dan berikan apresiasi atas setiap usaha Ananda.\n\n` +
      `2. Mengeksplorasi minat: Ajak Ananda mencoba kegiatan baru yang menyenangkan untuk menjaga rasa ingin tahunya.\n\n${closing}`;
  }

  return `${opening}\n\n${suggestions.join('\n\n')}\n\n${closing}`;
};

/** Deskripsi yang tampil di rapor: pakai teks tersimpan bila ada, atau susun otomatis. */
export const getReportDescription = (siswa: SiswaData, periode?: string): string => {
  const saved = siswa.deskripsiRapor?.trim();
  return saved || generateDefaultDeskripsi(siswa, periode);
};

/** Teks saran yang tampil di rapor: pakai teks tersimpan bila ada, atau susun otomatis. */
export const getReportSaran = (siswa: SiswaData, periode?: string): string => {
  const saved = siswa.saranRapor?.trim();
  return saved || generateDefaultSaran(siswa, periode);
};

/** Pecah narasi menjadi paragraf untuk tampilan cetak. */
export const splitReportText = (text: string) =>
  text.split(/\r?\n\s*\r?\n/).map((paragraph) => paragraph.trim()).filter(Boolean);

export { getAspectDescriptions, aspectLabel };
