export type CorpusBook = {
  id: 'barhout' | 'idrisiyya' | 'burda' | 'muhammadiyya' | 'ajnas' | 'jawshan' | 'toukhi' | 'solution-18572';
  title: string;
  subtitle: string;
  pages: number | null;
  source: string;
  file?: string;
  available: boolean;
};

/**
 * Catalogue documentaire de référence.
 * available signifie que le contenu est effectivement embarqué dans le lecteur,
 * et non que le fichier est simplement référencé.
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
    source: 'Notice d’auteur corrigée. Les 87 images signalées dans le dépôt Miftah-al-huruf restent à transférer et à collationner dans Poids Mystique.',
    available: false
  },
  {
    id: 'muhammadiyya',
    title: 'Al-Muhammadiyya — al-Būṣīrī',
    subtitle: 'القصيدة المحمدية',
    pages: null,
    source: '16 vers arabes repérés dans Al Bourda.docx. Transcription et traduction existent sur des branches de travail ; validation et intégration au lecteur restent à effectuer.',
    file: 'Al Bourda.docx',
    available: false
  },
  {
    id: 'ajnas',
    title: 'Kitāb al-Ajnās',
    subtitle: 'كتاب الأجناس',
    pages: 150,
    source: 'Pagination de référence demandée : 150 pages. Le PDF exact et sa pagination physique doivent être réconciliés avant intégration.',
    file: 'کتاب_الاجناس__arbic.pdf',
    available: false
  },
  {
    id: 'jawshan',
    title: 'Duʿāʾ al-Jawshan al-Kabīr',
    subtitle: 'دعاء الجوشن الكبير',
    pages: 566,
    source: 'PDF arabe avec anglais et translittération. La traduction française doit être établie depuis l’arabe.',
    file: 'Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf',
    available: false
  },
  {
    id: 'toukhi',
    title: 'Toukhi',
    subtitle: 'Document arabe scanné',
    pages: 36,
    source: 'Pagination de référence : 36 pages. Fichier original scanné à récupérer et collationner.',
    available: false
  },
  {
    id: 'solution-18572',
    title: 'Livre Solution 18572',
    subtitle: 'Document arabe scanné — auteur Inconnu',
    pages: 150,
    source: 'Titre conservé exactement. Auteur indiqué « Inconnu » faute de preuve documentaire. Fichier original scanné à récupérer et collationner.',
    available: false
  }
];
