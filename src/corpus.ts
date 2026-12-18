export type CorpusBook = {
  id: 'barhout' | 'idrisiyya' | 'burda' | 'mudariyya' | 'mudariyya-witness-44' | 'muhammadiyya' | 'ajnas' | 'jawshan' | 'toukhi' | 'solution-18572';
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
    source: 'Al Bourda.docx — Al-Burda, 161 vers principaux et 7 vers additionnels (168 clés dictionnaire). Commentaire d’al-Bājūrī : notes 11–52 documentées; note 52 étendue aux vers 53–54 à partir de deux témoins secondaires attribuant la glose à al-Bājūrī; pagination du PDF primaire non établie, validation fac-similé en attente. Notes 33–42 intégrées depuis l’extraction arabe PDF p.42; notes 43–45 intégrées depuis PDF p.44; notes 47–51 transcrites/traduites depuis extraction arabe PDF p.45 et intégrées au lecteur Original/Français. Fac-similés et validation indépendante restent à confirmer; note 46 à reprendre car sa glose commence sur la page précédente; le commentaire complet demeure à intégrer et valider. Poème intégral et commentaire complet restent à intégrer et valider.',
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
    id: 'mudariyya-witness-44',
    title: 'Al-Mudariyya — recension à 44 distiques',
    subtitle: 'Témoin Salawat — variante distincte de la recension principale à 41 vers',
    pages: 44,
    source: 'Salawat.com, Qasida Mudariyya (44 distiques), confronté au témoin arabe Qasida Collection et au PDF imprimé Salawat Hub. Les positions 39–40 sont additionnelles; 41–43 correspondent aux vers canoniques 39–41; 44 est une clôture propre à ce témoin. Traduction française des positions 39, 40 et 44 établie depuis l’arabe. Ne pas fusionner avec les clés de la recension à 41 vers.',
    file: 'Salawat.com — Qasida Mudariyya (témoin web et PDF)',
    available: true
  },
  {
    id: 'muhammadiyya',
    title: 'Al-Muhammadiyya',
    subtitle: 'القصيدة المحمدية للإمام البوصيري',
    pages: 16,
    source: 'Al Bourda.docx, paragraphes Word 229–244, recollation du vers 8 au témoin imprimé Al-Kawākib al-Durriyya, PDF physique p.33 / pagination imprimée p.22. Le texte imprimé confirme تَدِينُ بِهِ et مُجْمَلًا حَقًّا عَلَى عِلْمِ ; le vers 13 confirme لَمْ يُضَمْ. Traduction du vers 8 révisée avec réserves lexicales explicites ; validation indépendante française encore en attente.',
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
