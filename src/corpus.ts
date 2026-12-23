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
 * Catalogue bibliographique du corpus de référence.
 * available signifie que le contenu est embarqué dans le lecteur,
 * et non que le document est simplement répertorié.
 * Les métadonnées de pagination ci-dessous sont des références documentaires,
 * pas une preuve de transcription, de traduction ou de validation.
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
    subtitle: 'الكواكب الدرية في مدح خير البرية — Muḥammad ibn Saʿīd al-Būṣīrī',
    pages: 87,
    source: 'Poème d’al-Būṣīrī et commentaire attribué à Ibrāhīm al-Bājūrī. La pagination de 87 pages provient du repérage documentaire du dépôt ; le commentaire complet et ses témoins restent à collationner.',
    available: false
  },
  {
    id: 'mudariyya',
    title: 'Al-Mudariyya',
    subtitle: 'القصيدة المضرية في الصلاة على خير البرية — al-Būṣīrī',
    pages: null,
    source: '41 vers transcrits dans le document Library Al Bourda.docx ; variantes et validation à poursuivre.',
    available: false
  },
  {
    id: 'muhammadiyya',
    title: 'Al-Muhammadiyya',
    subtitle: 'القصيدة المحمدية — al-Būṣīrī',
    pages: null,
    source: '16 vers transcrits dans le document Library Al Bourda.docx ; variantes et validation à poursuivre.',
    available: false
  },
  {
    id: 'ajnas',
    title: 'Kitāb al-Ajnās',
    subtitle: 'كتاب الأجناس',
    pages: 150,
    source: 'Fichier de référence demandé : کتاب_الاجناس__arbic.pdf. Les segments documentés doivent encore être collationnés et intégrés au lecteur.',
    file: 'کتاب_الاجناس__arbic.pdf',
    available: false
  },
  {
    id: 'jawshan',
    title: 'Duʿāʾ al-Jawshan al-Kabīr',
    subtitle: 'دعاء الجوشن الكبير',
    pages: 566,
    source: 'Fichier de référence : Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf. La transcription et la traduction françaises doivent être établies depuis l’arabe.',
    file: 'Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf',
    available: false
  },
  {
    id: 'toukhi',
    title: 'Toukhi',
    subtitle: 'Document arabe scanné',
    pages: 36,
    source: 'PDF arabe scanné de 36 pages demandé ; source originale à localiser et à transcrire.',
    available: false
  },
  {
    id: 'solution18572',
    title: 'Livre Solution 18572',
    subtitle: 'Auteur : Inconnu',
    pages: 150,
    source: 'PDF arabe scanné de 150 pages demandé. Titre conservé exactement ; auteur maintenu à « Inconnu » faute de preuve documentaire.',
    available: false
  }
];
