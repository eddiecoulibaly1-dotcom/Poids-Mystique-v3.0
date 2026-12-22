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
    title: 'Al-Burda — Imam al-Būṣīrī',
    subtitle: 'الكواكب الدرية في مدح خير البرية',
    pages: 87,
    source: 'Le témoin Library Al Bourda.docx attribue le poème à l’imam al-Būṣīrī. Les 87 images repérées dans Miftah-al-huruf restent à transférer ; les 73 pages du témoin éditorial ne sont pas encore embarquées ici.',
    available: false
  },
  {
    id: 'ajnas',
    title: 'Kitāb al-Ajnās',
    subtitle: 'كتاب الأجناس',
    pages: 150,
    source: 'Fichier source déclaré : کتاب_الاجناس__arbic.pdf. Original à intégrer ; aucune page n’est encore embarquée.',
    file: 'کتاب_الاجناس__arbic.pdf',
    available: false
  },
  {
    id: 'jawshan',
    title: 'Duʿāʾ al-Jawshan al-Kabīr',
    subtitle: 'الجوشن الكبير',
    pages: 566,
    source: 'Fichier source Library retrouvé : Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf. La transcription et la traduction doivent être établies depuis l’arabe ; aucune page n’est encore embarquée.',
    file: 'Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf',
    available: false
  },
  {
    id: 'toukhi',
    title: 'Toukhi',
    subtitle: 'Document arabe scanné',
    pages: 36,
    source: 'PDF arabe scanné de 36 pages déclaré dans le corpus ; fichier original à récupérer et à intégrer.',
    available: false
  },
  {
    id: 'solution18572',
    title: 'Livre Solution 18572',
    subtitle: 'Auteur : Inconnu',
    pages: 150,
    source: 'PDF arabe scanné de 150 pages déclaré dans le corpus ; auteur conservé comme Inconnu. Fichier original à récupérer et à intégrer.',
    available: false
  }
];
