export type CorpusBook = {
  id: 'barhout' | 'idrisiyya' | 'burda' | 'mudariyya' | 'muhammadiyya' | 'ajnas' | 'jawshan' | 'toukhi' | 'solution-18572';
  title: string;
  subtitle: string;
  pages: number | null;
  source: string;
  file?: string;
  available: boolean;
};

/**
 * Catalogue documentaire de référence.
 * available signifie que les pages sont embarquées dans l'application,
 * et non que la source a simplement été reçue ou identifiée.
 */
export const CORPUS: CorpusBook[] = [
  {
    id: 'barhout',
    title: 'Livre Barhout',
    subtitle: 'Celcelûtiye Kasidesi',
    pages: 34,
    source: '34 pages déjà intégrées depuis le document fourni.',
    file: 'Livre Barhout.pdf',
    available: true
  },
  {
    id: 'idrisiyya',
    title: 'Sirr Idrissiya',
    subtitle: 'الروضة السندسية في الأسماء الإدريسية السهرورية',
    pages: 66,
    source: '66 pages déjà intégrées depuis le document fourni.',
    file: 'Les Noms Idrīsiyya.pdf',
    available: true
  },
  {
    id: 'burda',
    title: 'Al-Burda',
    subtitle: 'الكواكب الدرية في مدح خير البرية — القصيدة البردة',
    pages: 73,
    source: 'Al Bourda.docx — Al-Burda, 161 vers principaux et 7 vers additionnels (168 clés dictionnaire). Commentaire abrégé d’al-Bājūrī : notes 11–40 documentées en modules de développement; notes 33–40 transcrites depuis l’extraction arabe de la page PDF 42 et traduites en français, intégrées au lecteur Original/Français sur branche de développement. Notes 35–42 : premiers jets traduits directement depuis l’arabe; renvois des notes 24–42 corrigés pour correspondre aux numéros de vers indiqués dans la source; page imprimée 40, fac-similé et validation indépendante restent à confirmer. Poème intégral et commentaire complet restent à intégrer et valider.',
    file: 'Al Bourda.docx',
    available: false
  },
  {
    id: 'mudariyya',
    title: 'Al-Mudariyya',
    subtitle: 'القصيدة المضرية في الصلاة على خير البرية',
    pages: 41,
    source: 'Al Bourda.docx, paragraphes Word 186–227. 41 vers arabes et français intégrés aux dictionnaires ; comparaison indépendante et validation éditoriale en attente.',
    file: 'Al Bourda.docx',
    available: true
  },
  {
    id: 'muhammadiyya',
    title: 'Al-Muhammadiyya',
    subtitle: 'القصيدة المحمدية للإمام البوصيري',
    pages: 16,
    source: 'Al Bourda.docx, paragraphes Word 229–244. 16 vers arabes et français intégrés aux dictionnaires ; comparaison indépendante et validation éditoriale en attente.',
    file: 'Al Bourda.docx',
    available: true
  },
  {
    id: 'ajnas',
    title: 'Kitāb al-Ajnās',
    subtitle: 'كتاب الأجناس — attribution de couverture à confirmer',
    pages: 200,
    source: 'Les deux copies Library کتاب_الاجناس__arbic.pdf et کتاب_الاجناس__arbic(1).pdf sont byte-identiques (SHA-256 932c928586e8032ec4dd8c25e9089c935dc82a4fa7d2954219c6993aee59fb2e) et comptent chacune 200 pages physiques, non 150. Page 35 rendue et inspectée, mais non encore transcrite/traduite. Ne pas tronquer; vérifier une édition distincte si 150 pages sont impératives.',
    file: 'کتاب_الاجناس__arbic.pdf',
    available: false
  },
  {
    id: 'jawshan',
    title: 'Duʿāʾ al-Jawshan al-Kabīr',
    subtitle: 'دعاء الجوشن الكبير',
    pages: 566,
    source: 'PDF Library retrouvé : Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf. 81 clés arabes/françaises communes présentes (21–30, 33–78 et 121–145) ; les pages PDF 142–145 viennent d’être transcrites depuis les images et traduites depuis l’arabe. Couverture discontinue, sans corpus d’images de pages Jawshan embarqué ni validation intégrale des 566 pages.' ,
    file: 'Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf',
    available: false
  },
  {
    id: 'toukhi',
    title: 'Toukhi — Utilisation des lettres et guérisons',
    subtitle: 'السر المكشوف في طب الحروف — titre visible sur la couverture, lecture à confirmer',
    pages: 36,
    source: 'Source Library retrouvée: Toukhi utilisation des lettres et guerisons .(1).pdf (36 pages). Couverture p.1: السر المكشوف (في) طب الحروف; transcription/traduction à poursuivre.',
    file: 'Toukhi utilisation des lettres et guerisons .(1).pdf',
    available: false
  },
  {
    id: 'solution-18572',
    title: 'Livre Solution 18572',
    subtitle: 'Auteur : Inconnu',
    pages: 150,
    source: 'Source Library reçue : Livre solution 18572.pdf (150 pages). Titre officiel conservé : Livre Solution 18572. Auteur : Inconnu, conformément à la désignation fournie par l’utilisateur.',
    file: 'Livre solution 18572.pdf',
    available: false
  }
];
