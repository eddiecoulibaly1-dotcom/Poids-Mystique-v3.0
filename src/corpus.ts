export type CorpusBook = {
  id: 'barhout' | 'idrisiyya' | 'burda' | 'ajnas' | 'jawshan' | 'toukhi' | 'solution-18572';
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
    title: 'Al-Burda, Al-Mudariyya et Al-Muhammadiyya',
    subtitle: 'الكواكب الدرية في مدح خير البرية المعروفة بـ : البردة',
    pages: 73,
    source: 'Source Library reçue : Al Bourda.docx. Elle contient Al-Burda (161 vers et vers additionnels), Al-Mudariyya (41 vers), Al-Muhammadiyya (16 vers), introduction et commentaire. Transcription arabe disponible dans le document ; comparaison et intégration au lecteur à effectuer.',
    file: 'Al Bourda.docx',
    available: false
  },
  {
    id: 'ajnas',
    title: 'Kitāb al-Ajnās',
    subtitle: 'كتاب الأجناس — attribution de couverture à confirmer',
    pages: 150,
    source: 'Source Library retrouvée (150 pages). Couverture PDF p.2 examinée: كتاب الأجناس; nom imprimé لاصف بن برخيا; sous-titre يشتمل على استخدامات وعزائم وخواتم وغيرها. Attribution de couverture, authenticité non établie.',
    file: 'کتاب_الاجناس__arbic.pdf',
    available: false
  },
  {
    id: 'jawshan',
    title: 'Duʿāʾ al-Jawshan al-Kabīr',
    subtitle: 'دعاء الجوشن الكبير',
    pages: 566,
    source: 'PDF Library retrouvé : Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf. Entrées arabes/françaises partielles pour les pages PDF 21–30, 33–56 dans les dictionnaires du lecteur ; corpus complet de 566 pages non intégré.',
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
    subtitle: 'Titre et auteur à identifier sur les pages originales',
    pages: 150,
    source: 'Source Library retrouvée: Livre solution 18572.pdf (150 pages). Couverture p.1 examinée; titre et auteur restent à confirmer par lecture rapprochée.',
    file: 'Livre solution 18572.pdf',
    available: false
  }
];
