import {
  ASPEK_LIST,
  GRADE_WEIGHTS,
  PILIHAN_PREDIKAT,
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
    .filter((value): value is string => Boolean(value && Object.prototype.hasOwnProperty.call(GRADE_WEIGHTS, value)));
  if (values.length === 0) return '-';
  const average = values.reduce((total, value) => total + GRADE_WEIGHTS[value], 0) / values.length;
  if (average >= 4.5) return 'Exceptional';
  if (average >= 3.5) return 'A';
  if (average >= 2.5) return 'B';
  if (average >= 1.5) return 'C';
  return 'Defisit';
};

const scoreOf = (grade: string) => (GRADE_WEIGHTS[grade] ?? 0);

/** Gabungkan daftar kata dengan koma dan "serta" di akhir. */
const joinNames = (items: string[]) => {
  const clean = items.filter(Boolean);
  if (clean.length === 0) return '';
  if (clean.length === 1) return clean[0];
  return `${clean.slice(0, -1).join(', ')} serta ${clean[clean.length - 1]}`;
};

/** Kalimat pujian yang hangat untuk setiap aspek. */
const PUJIAN_ASPEK: Record<string, string> = {
  kognitif: 'Ia mampu memahami pelajaran dengan baik, mengingat informasi, dan menyampaikan gagasannya dengan runtut.',
  afektif: 'Ia menunjukkan empati, kesabaran, dan semangat belajar yang semakin stabil dari hari ke hari.',
  psikomotor: 'Gerak dan koordinasinya semakin lincah, serta semakin terampil menggunakan alat-alat belajarnya.',
  sosial: 'Ia mudah bekerja sama, mau mendengarkan teman, dan mulai berani mengambil peran dalam kelompok.',
  islamicLiteracy: 'Kecintaannya pada Al-Qur\u2019an dan semangat beribadahnya terlihat tumbuh setiap hari.',
  bilingual: 'Ia semakin berani menggunakan dua bahasa dalam percakapan sehari-hari.',
  talents: 'Ia mengenali keunikan dirinya dan menekuni minatnya dengan penuh antusias.',
  experience: 'Ia senang mencoba pengalaman baru dan jeli mengamati hal-hal di sekitarnya.',
  inklusivitas: 'Ia mau berteman dengan siapa saja, senang berbagi, dan menghargai perbedaan.'
};

/** Kalimat lembut untuk hal yang masih perlu ditumbuhkan. */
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

/** Saran praktis yang bisa dilakukan orang tua di rumah. */
const SARAN_ASPEK: Record<string, string> = {
  kognitif: 'Ajak Ananda memainkan permainan yang melatih daya ingat dan fokus. Misalnya, bercerita lalu memintanya menuturkan kembali isi cerita, atau menyusun puzzle bersama.',
  afektif: 'Luangkan waktu untuk berbincang santai tentang perasaannya hari ini. Mendengarkan tanpa menghakimi akan membantunya belajar mengenali dan mengelola emosi.',
  psikomotor: 'Berikan kegiatan sederhana yang melatih ketelitian tangan, seperti mewarnai, meronce, atau menulis jurnal singkat setiap hari.',
  sosial: 'Ajak Ananda bermain bersama teman atau saudara, dan beri kesempatan memimpin permainan kecil agar rasa percaya dirinya tumbuh.',
  islamicLiteracy: 'Luangkan waktu untuk murojaah atau membaca Al-Qur\u2019an bersama sebelum tidur. Lakukan dengan santai agar menjadi kebiasaan yang menyenangkan.',
  bilingual: 'Ajak Ananda menyebutkan kosakata baru dalam bahasa Inggris saat bermain atau berbelanja, lalu beri apresiasi untuk setiap usahanya.',
  talents: 'Kenali minat yang paling ia sukai, lalu beri ruang dan waktu untuk menekuninya, misalnya melalui kegiatan ekstrakurikuler atau proyek kecil di rumah.',
  experience: 'Ajak Ananda mengamati alam sekitar atau mencoba kegiatan baru, lalu minta ia menceritakan apa yang ia lihat dan rasakan.',
  inklusivitas: 'Beri contoh nyata dalam berbagi dan menghargai perbedaan di rumah, misalnya bergantian membantu teman atau tetangga yang membutuhkan.'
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
  section: Record<string, string>
): string => {
  const aspect = ASPEK_LIST.find((item) => item.id === aspectId);
  if (!aspect) return '';

  const rated = aspect.indikatorList
    .map((indicator) => ({ ...indicator, grade: section[indicator.key] }))
    .filter((indicator) => (PILIHAN_PREDIKAT as readonly string[]).includes(indicator.grade));
  if (rated.length === 0) return '';

  const name = formatStudentName(studentName);
  const strong = rated.filter(({ grade }) => grade === 'Exceptional' || grade === 'A').map(({ nama }) => nama);
  const growing = rated.filter(({ grade }) => grade === 'B').map(({ nama }) => nama);
  const support = rated.filter(({ grade }) => grade === 'C' || grade === 'Defisit').map(({ nama }) => nama);

  const sentences: string[] = [];

  if (strong.length > 0) {
    sentences.push(`Ananda ${name} menunjukkan capaian yang membanggakan dalam ${joinNames(strong)}.`);
  }
  if (growing.length > 0) {
    sentences.push(`Pada ${joinNames(growing)}, Ananda terus menunjukkan perkembangan.`);
  }
  if (support.length > 0) {
    sentences.push(
      `Ananda masih memerlukan pendampingan bertahap pada ${joinNames(support)}. Kegiatan yang menyenangkan dapat membantu proses tersebut.`
    );
  }

  return `Pada aspek ${aspect.nama}, ${sentences.join(' ')}`;
};

export interface ReportAspectDescription {
  aspectName: string;
  description: string;
}

const getAspectDescriptions = (siswa: SiswaData): ReportAspectDescription[] =>
  ASPEK_LIST.map((aspect) => {
    const section = (siswa[aspect.id as keyof SiswaData] as Record<string, string> | undefined) || {};
    const description = section.deskripsi?.trim() || generateAspectDescription(siswa.nama, aspect.id, section);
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

  const strongest = ranked.slice(0, 2);
  const growthAspects = selectGrowthAspects(
    ranked,
    strongest.map((item) => item.id)
  );
  const trait = SIFAT_ASPEK[ranked[0].id] || 'penuh semangat';

  const paragraphs: string[] = [];

  paragraphs.push(
    `${periodIntro(periode)} Ananda ${name} menunjukkan perkembangan yang baik. ` +
      `Ananda tampak ${trait}. Kepercayaan dirinya pun semakin terlihat saat mengikuti kegiatan belajar di sekolah.`
  );

  const strengthSentences = strongest
    .map((item) => PUJIAN_ASPEK[item.id])
    .filter(Boolean)
    .join(' ');
  paragraphs.push(
    `Hal yang paling menonjol terlihat pada ${joinNames(strongest.map((item) => aspectLabel(item.id)))}. ` +
      (strengthSentences || 'Ananda terus menunjukkan kemajuan pada aspek-aspek tersebut.')
  );

  if (growthAspects.length > 0) {
    const growth = growthAspects.map((item) => PENGUATAN_ASPEK[item.id]).filter(Boolean);
    if (growth.length > 0) {
      paragraphs.push(
        `Ananda masih berlatih untuk ${joinNames(growth)}. Kami akan mendampingi proses ini secara bertahap melalui kegiatan sehari-hari di sekolah.`
      );
    }
  }

  paragraphs.push(
    `Dengan dukungan yang selaras dari sekolah dan rumah, kami berharap Ananda terus tumbuh dengan percaya diri. ` +
      `Terima kasih, Bapak/Ibu, telah mendampingi proses belajarnya.`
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

  const strongest = ranked.slice(0, 2);
  const growthAspects = selectGrowthAspects(
    ranked,
    strongest.map((item) => item.id)
  );
  const suggestions = growthAspects
    .map((item) => SARAN_ASPEK[item.id])
    .filter(Boolean)
    .map((text, index) => `${index + 1}. ${text}`);

  const strengthNames = strongest.map((item) => aspectLabel(item.id));
  const opening =
    `Terima kasih, Bapak/Ibu, telah mendampingi Ananda ${name}. ` +
    `${periodIntro(periode)} Ananda menunjukkan perkembangan yang baik pada ${joinNames(strengthNames)}. ` +
    `Beberapa kegiatan sederhana berikut dapat dicoba bersama di rumah:`;

  const closing =
    `Tidak perlu dilakukan sekaligus; Bapak/Ibu dapat memilih kegiatan yang paling sesuai dan menyenangkan bagi Ananda. ` +
    `Setiap anak memiliki ritme belajar yang berbeda. Mari terus berbagi kabar agar pendampingan di rumah dan di sekolah berjalan searah.`;

  if (suggestions.length === 0) {
    return `${opening}\n\n` +
      `1. Pertahankan kebiasaan belajar yang sudah baik dan terus beri apresiasi atas setiap usaha Ananda.\n\n` +
      `2. Ajak Ananda mengeksplorasi minat baru agar rasa ingin tahunya tetap terjaga.\n\n${closing}`;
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
