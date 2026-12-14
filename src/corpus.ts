export type CorpusBook = {
  id: 'barhout' | 'idrisiyya' | 'burda' | 'mudariyya' | 'muhammadiyya' | 'ajnas' | 'jawshan' | 'toukhi' | 'solution-18572';
  title: string;
  subtitle: string;
  pages: number | null;
  entries?: number;
  unit?: 'page' | 'verse';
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
    entries: 168,
    unit: 'verse',
    source: 'Al Bourda.docx — Al-Burda, 161 vers principaux et 7 vers additionnels. Dictionnaires arabe/français présents; glose abrégée attribuée à al-Bājūrī transcrite/traduite pour les clés 61–70. Vers 71–80 collationnés depuis les paragraphes natifs; 8 traductions françaises affinées. Glose 71–80 non récupérée; corpus complet, variantes et Ḥāshiya originale encore à valider.',
    file: 'Al Bourda.docx',
    available: false
  },
  {
    id: 'mudariyya',
    title: 'Al-Mudariyya',
    subtitle: 'القصيدة المضرية في الصلاة على خير البرية',
    pages: null,
    entries: 41,
    unit: 'verse',
    source: 'Al Bourda.docx, paragraphes Word 186–227. 41 vers arabes et français intégrés aux dictionnaires ; comparaison indépendante et validation éditoriale en attente.',
    file: 'Al Bourda.docx',
    available: true
  },
  {
    id: 'muhammadiyya',
    title: 'Al-Muhammadiyya',
    subtitle: 'القصيدة المحمدية للإمام البوصيري',
    pages: null,
    entries: 16,
    unit: 'verse',
    source: 'Al Bourda.docx, paragraphes Word 229–244. 16 vers arabes et français intégrés aux dictionnaires ; comparaison indépendante et validation éditoriale en attente.',
    file: 'Al Bourda.docx',
    available: true
  },
  {
    id: 'ajnas',
    title: 'Kitāb al-Ajnās',
    subtitle: 'كتاب الأجناس — attribution de couverture à confirmer',
    pages: 200,
    source: 'Source Library retrouvée: کتاب_الاجناس__arbic.pdf. Le lecteur Files confirme 200 pages (et non 150). Couverture PDF p.2 transcrite/traduite. Pages PDF 5–16 transcrites depuis les scans haute définition et traduites en français; incertitudes عاردا, المنوية, premier mot p.7, المذهب, noms propres p.7, البلاطة et une séquence grammaticale p.8 conservées. Pages 3–4 examinées (marques graphiques sans texte arabe continu lisible); pages 17–200 encore à traiter.',
    file: 'کتاب_الاجناس__arbic.pdf',
    available: false
  },
  {
    id: 'jawshan',
    title: 'Duʿāʾ al-Jawshan al-Kabīr',
    subtitle: 'دعاء الجوشن الكبير',
    pages: 566,
    source: "PDF Library retrouvé : Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf. 89 clés arabes/françaises communes présentes (21–30, 33–78 et 121–153, avec les lacunes 79–120 conservées) ; les pages PDF 142–153 sont transcrites depuis les images et traduites depuis l’arabe (lots 142–145 et 146–153). Couverture discontinue, sans corpus d’images de pages Jawshan embarqué ni validation intégrale des 566 pages.",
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
