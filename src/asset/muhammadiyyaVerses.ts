/**
 * Al-Qaṣīda al-Muḥammadiyya — transcription arabe et traduction française.
 * Source primaire de travail : Al Bourda.docx, Library, p. 9/10.
 * Collation arabe indépendante : Mashraba, al-Būṣīrī's Muḥammadiyya,
 * https://www.mashraba.org/read/muhammadiyya (consulté le 17-12-2026).
 * Les variantes/lectures incertaines sont consignées dans notes.
 */
export type MuhammadiyyaVerse = {
  number: number;
  arabic: string;
  french: string;
  notes?: string[];
  status: {
    source: 'retrieved';
    arabicTranscription: 'transcribed';
    frenchTranslation: 'draft';
    comparison: 'collated';
    validation: 'pending-independent-review';
    integration: 'reader-component';
    tests: 'pending';
  };
};

export const MUHAMMADIYYA_VERSES: Record<number, MuhammadiyyaVerse> = {
  1: { number: 1, arabic: 'مُحَمَّدٌ أَشْرَفُ الْأَعْرَابِ وَالْعَجَمِ · مُحَمَّدٌ خَيْرُ مَنْ يَمْشِي عَلَى قَدَمِ', french: 'Muhammad est le plus noble des Arabes et des non-Arabes ; Muhammad est le meilleur de ceux qui marchent sur la terre.', status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  2: { number: 2, arabic: 'مُحَمَّدٌ بَاسِطُ الْمَعْرُوفِ جَامِعَةً · مُحَمَّدٌ صَاحِبُ الْإِحْسَانِ وَالْكَرَمِ', french: 'Muhammad répand largement le bien et le rassemble ; Muhammad est celui de la bienfaisance et de la générosité.', notes: ['جَامِعَةً est lu jāmiʿatan, adverbe d’état : sa bienfaisance atteint tous les êtres ensemble.'], status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  3: { number: 3, arabic: 'مُحَمَّدٌ تَاجُ رُسُلِ اللَّهِ قَاطِبَةً · مُحَمَّدٌ صَادِقُ الْأَقْوَالِ وَالْكَلِمِ', french: 'Muhammad est la couronne de l’ensemble des messagers de Dieu ; Muhammad est véridique dans ses paroles et ses propos.', status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  4: { number: 4, arabic: 'مُحَمَّدٌ ثَابِتُ الْمِيثَاقِ حَافِظُهُ · مُحَمَّدٌ طَيِّبُ الْأَخْلَاقِ وَالشِّيَمِ', french: 'Muhammad est ferme dans le pacte et en garde la fidélité ; Muhammad possède une excellente moralité et de nobles dispositions.', status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  5: { number: 5, arabic: 'مُحَمَّدٌ خُبِيَتْ بِالنُّورِ طِينَتُهُ · مُحَمَّدٌ لَمْ يَزَلْ نُورًا مِنَ الْقِدَمِ', french: 'La substance originelle de Muhammad fut préservée dans la lumière ; Muhammad demeure une lumière depuis l’éternité.', notes: ['Le témoin imprimé et le texte ouvert lisent خُبِيَتْ (préservée, tenue en réserve). La variante رُوِيَتْ (abreuvée) est attestée dans certains livrets et récitations, mais n’est pas retenue ici.'], status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  6: { number: 6, arabic: 'مُحَمَّدٌ حَاكِمٌ بِالْعَدْلِ ذُو شَرَفٍ · مُحَمَّدٌ مَعْدِنُ الْإِنْعَامِ وَالْحِكَمِ', french: 'Muhammad juge avec équité et noblesse ; Muhammad est la source des bienfaits et des sagesses.', status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  7: { number: 7, arabic: 'مُحَمَّدٌ خَيْرُ خَلْقِ اللَّهِ مِنْ مُضَرٍ · مُحَمَّدٌ خَيْرُ رُسُلِ اللَّهِ كُلِّهِمِ', french: 'Muhammad est le meilleur des créatures de Dieu issu de Muḍar ; Muhammad est le meilleur de tous les messagers de Dieu.', status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  8: { number: 8, arabic: 'مُحَمَّدٌ دِينُهُ حَقٌّ النَّذِيرُ بِهِ · مُحَمَّدٌ مُجْمَلٌ حَقًّا عَلَى عَلَمِ', french: 'La religion de Muhammad est vérité, et c’est par elle qu’il avertit ; Muhammad rassemble véritablement les qualités, tel un signe dressé sur une hauteur.', notes: ['Les deux hémistiches sont obscurs malgré l’accord des témoins sur les lettres. La traduction conserve une interprétation prudente de النذير به et مجمل حقا على علم ; sens non définitivement établi.'], status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  9: { number: 9, arabic: 'مُحَمَّدٌ ذِكْرُهُ رُوحٌ لِأَنْفُسِنَا · مُحَمَّدٌ شُكْرُهُ فَرْضٌ عَلَى الْأُمَمِ', french: 'Le souvenir de Muhammad est une vie pour nos âmes ; remercier Muhammad est un devoir pour les communautés.', notes: ['Le dīwān vocalise رُوحٌ (esprit, vie) ; la variante رَوْحٌ (soulagement, repos) est également possible et signalée par le témoin.'], status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  10: { number: 10, arabic: 'مُحَمَّدٌ زِينَةُ الدُّنْيَا وَبَهْجَتُهَا · مُحَمَّدٌ كَاشِفُ الْغُمَّاتِ وَالظُّلَمِ', french: 'Muhammad est l’ornement de ce monde et sa joie ; Muhammad dissipe les détresses et les ténèbres.', status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  11: { number: 11, arabic: 'مُحَمَّدٌ سَيِّدٌ طَابَتْ مَنَاقِبُهُ · مُحَمَّدٌ صَاغَهُ الرَّحْمَنُ بِالنِّعَمِ', french: 'Muhammad est un maître dont les mérites sont excellents ; le Tout-Miséricordieux a façonné Muhammad en le comblant de bienfaits.', status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  12: { number: 12, arabic: 'مُحَمَّدٌ صَفْوَةُ الْبَارِي وَخِيرَتُهُ · مُحَمَّدٌ طَاهِرٌ مِنْ سَائِرِ التُّهَمِ', french: 'Muhammad est l’élu du Créateur et son choix privilégié ; Muhammad est pur de toute accusation.', notes: ['Le témoin du dīwān présente une variante de lecture dans le second hémistiche ; la leçon retenue مِنْ سَائِرِ التُّهَمِ respecte le mètre et le texte ouvert.'], status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  13: { number: 13, arabic: 'مُحَمَّدٌ ضَاحِكٌ لِلضَّيْفِ مَكْرُمَةً · مُحَمَّدٌ جَارُهُ وَاللَّهِ لَمْ يُضَمِ', french: 'Muhammad accueille son hôte avec un sourire généreux ; par Dieu, le voisin de Muhammad ne subit jamais d’injustice.', status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  14: { number: 14, arabic: 'مُحَمَّدٌ طَابَتِ الدُّنْيَا بِبِعْثَتِهِ · مُحَمَّدٌ جَاءَ بِالْآيَاتِ وَالْحِكَمِ', french: 'Le monde s’est embelli par l’envoi de Muhammad ; Muhammad est venu avec les signes et les sagesses.', status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  15: { number: 15, arabic: 'مُحَمَّدٌ يَوْمَ بَعْثِ النَّاسِ شَافِعُنَا · مُحَمَّدٌ نُورُهُ الْهَادِي مِنَ الظُّلَمِ', french: 'Au jour où les êtres seront relevés, Muhammad sera notre intercesseur ; la lumière de Muhammad guide hors des ténèbres.', status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } },
  16: { number: 16, arabic: 'مُحَمَّدٌ قَائِمٌ لِلَّهِ ذُو هِمَمٍ · مُحَمَّدٌ خَاتِمٌ لِلرُّسْلِ كُلِّهِمِ', french: 'Muhammad se tient au service de Dieu, animé de hautes résolutions ; Muhammad est le sceau de tous les messagers.', status: { source: 'retrieved', arabicTranscription: 'transcribed', frenchTranslation: 'draft', comparison: 'collated', validation: 'pending-independent-review', integration: 'reader-component', tests: 'pending' } }
};

export const MUHAMMADIYYA_SOURCE = {
  libraryFile: 'Al Bourda.docx',
  libraryPages: [9],
  independentArabicWitness: 'https://www.mashraba.org/read/muhammadiyya',
  witnessPages: 'Diwan al-Imam al-Busiri, pp. 173–174 (cited by witness)',
  accessedAt: '2026-12-17',
  totalVerses: 16
};
