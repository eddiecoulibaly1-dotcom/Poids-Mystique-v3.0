export type CorpusBook = {
  id: 'barhout' | 'idrisiyya' | 'burda' | 'mudariyya' | 'ajnas' | 'jawshan' | 'toukhi';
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
    title: 'Al-Bourda — Cheikh Samba Diagne',
    subtitle: 'La Bourdah',
    pages: 87,
    source: 'Poème complet à intégrer (161 vers et vers additionnels). Un premier lot distinct du commentaire d’al-Bājūrī est transcrit et traduit : notes 17–20, pages imprimées 36–37 du PDF Bajuri_Sharh-alBurda_2.pdf. Le corpus complet reste incomplet.',
    available: false
  },
  {
    id: 'mudariyya',
    title: 'Al-Mudariyya — deux recensions : 41 et 44 vers',
    subtitle: 'القصيدة المضريّة · continuation documentée',
    pages: 44,
    source: 'Deux recensions distinctes sont proposées dans le lecteur. Recension Library à 41 vers : Al Bourda.docx et témoin arabe Mashraba. Recension étendue à 44 vers : témoin arabe Salawat.com ; elle ajoute les couplets 39–40 (Khadīja et les épouses/enfants du Prophète), puis renumérote les trois couplets finaux 41–43 et ajoute le couplet 44 de clôture. Les deux séquences ne sont jamais concaténées. Les vers 1–38 sont réutilisés comme tronc commun provisoire ; leur collation exhaustive entre les témoins Library/Mashraba et Salawat reste à achever. Traductions françaises établies depuis l’arabe ; validation philologique indépendante en attente.',
    file: 'Bajuri_Sharh-alBurda_2.pdf',
    available: true
  },
  {
    id: 'ajnas',
    title: 'Kitāb al-Ajnās',
    subtitle: 'كتاب الأجناس',
    pages: null,
    source: 'Ouvrage répertorié dans le corpus convenu. Le document original reste à intégrer.',
    available: false
  },
  {
    id: 'jawshan',
    title: 'Duʿāʾ al-Jawshan al-Kabīr',
    subtitle: 'الجوشن الكبير',
    pages: null,
    source: 'Ouvrage répertorié dans le corpus convenu. Le document original reste à intégrer.',
    available: false
  },
  {
    id: 'toukhi',
    title: 'Toukhi — Utilisation des lettres et guérisons',
    subtitle: 'Document de référence',
    pages: null,
    source: 'Ouvrage répertorié dans le corpus convenu. Le document original reste à intégrer.',
    available: false
  }
];
