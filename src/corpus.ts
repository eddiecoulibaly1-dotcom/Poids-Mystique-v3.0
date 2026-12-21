export type CorpusBook = {
  id: 'barhout' | 'idrisiyya' | 'burda' | 'ajnas' | 'jawshan' | 'toukhi' | 'solution18572';
  title: string;
  subtitle: string;
  pages: number | null;
  source: string;
  file?: string;
  available: boolean;
};

/**
 * Corpus de référence convenu pour Poids Mystique.
 * available indique que les pages et leurs contenus bilingues sont embarqués
 * dans cette application, et non que l'ouvrage est simplement répertorié.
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
    title: 'Al-Bourda — Cheikh Samba Diagne',
    subtitle: 'La Bourdah',
    pages: 87,
    source: '87 pages déclarées dans le corpus documentaire. Les poèmes et plusieurs lots de commentaire sont documentés dans des branches de développement ; consolidation et intégration applicative encore nécessaires.',
    file: 'Al Bourda.docx',
    available: false
  },
  {
    id: 'ajnas',
    title: 'Kitāb al-Ajnās',
    subtitle: 'كتاب الأجناس',
    pages: 150,
    source: 'Nombre de pages et nom de fichier fournis pour le corpus attendu. Le PDF original کتاب_الاجناس__arbic.pdf doit être récupéré et contrôlé avant intégration.',
    file: 'کتاب_الاجناس__arbic.pdf',
    available: false
  },
  {
    id: 'jawshan',
    title: 'Duʿāʾ al-Jawshan al-Kabīr',
    subtitle: 'الجوشن الكبير',
    pages: 566,
    source: 'PDF original présent dans la Library. La traduction doit être établie depuis l’arabe ; la version anglaise du fichier ne constitue pas la source de traduction.',
    file: 'Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf',
    available: false
  },
  {
    id: 'toukhi',
    title: 'Toukhi — Utilisation des lettres et guérisons',
    subtitle: 'Document arabe scanné',
    pages: 36,
    source: 'Nombre de pages fourni. PDF arabe scanné à récupérer ; transcription OCR et contrôle visuel requis.',
    available: false
  },
  {
    id: 'solution18572',
    title: 'Livre Solution 18572',
    subtitle: 'كتاب الحلول 18572 — titre de catalogue à conserver sans substitution',
    pages: 150,
    source: 'Titre exact conservé conformément au corpus convenu. Auteur : Inconnu. PDF arabe scanné à récupérer ; aucune attribution ne doit être inventée.',
    available: false
  }
];
