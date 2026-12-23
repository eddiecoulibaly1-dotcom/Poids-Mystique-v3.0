export type CorpusBook = {
  id: 'barhout' | 'idrisiyya' | 'burda' | 'mudariyya' | 'muhammadiyya' | 'ajnas' | 'jawshan' | 'toukhi' | 'solution18572';
  title: string;
  subtitle: string;
  pages: number | null;
  source: string;
  file?: string;
  available: boolean;
};

/**
 * Corpus de référence convenu pour Poids Mystique.
 * available indique que les pages sont déjà embarquées dans cette application,
 * et non que l'ouvrage est simplement répertorié.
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
    title: 'Al-Burda — Muḥammad ibn Saʿīd al-Būṣīrī',
    subtitle: 'الكواكب الدرية في مدح خير البرية',
    pages: 87,
    source: 'Témoin arabe Al-Burda identifié ; poème, vers additionnels et commentaire à collationner et intégrer.',
    available: false
  },
  {
    id: 'mudariyya',
    title: 'Al-Mudariyya',
    subtitle: 'القصيدة المضَرية',
    pages: null,
    source: '41 vers dans le témoin Library ; recensions additionnelles et variantes à collationner.',
    available: false
  },
  {
    id: 'muhammadiyya',
    title: 'Al-Muhammadiyya',
    subtitle: 'القصيدة المحمدية',
    pages: null,
    source: '16 vers dans le témoin Library ; variantes à collationner.',
    available: false
  },
  {
    id: 'ajnas',
    title: 'Kitāb al-Ajnās',
    subtitle: 'كتاب الأجناس',
    pages: 150,
    source: 'Fichier de référence demandé : کتاب_الاجناس__arbic.pdf. Source originale à récupérer avant validation et intégration.',
    file: 'کتاب_الاجناس__arbic.pdf',
    available: false
  },
  {
    id: 'jawshan',
    title: 'Jawshan al-Kabīr',
    subtitle: 'دعاء الجوشن الكبير',
    pages: 566,
    source: 'Fichier arabe de référence identifié ; traduction française à établir depuis l’arabe, sans reprendre l’anglais.',
    file: 'Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf',
    available: false
  },
  {
    id: 'toukhi',
    title: 'Toukhi',
    subtitle: 'Document arabe scanné',
    pages: 36,
    source: 'PDF arabe scanné demandé ; source originale à récupérer et collationner.',
    available: false
  },
  {
    id: 'solution18572',
    title: 'Livre Solution 18572',
    subtitle: 'Auteur : Inconnu',
    pages: 150,
    source: 'PDF arabe scanné demandé ; conserver le titre exact et l’auteur « Inconnu ».',
    available: false
  }
];
