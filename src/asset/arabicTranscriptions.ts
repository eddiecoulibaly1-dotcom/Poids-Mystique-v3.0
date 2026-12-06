/**
 * Transcriptions arabes candidates issues du PDF source ; contrôle visuel mot à mot encore requis.
 * Clés = numéros physiques des pages PDF, sans renumérotation éditoriale.
 */
export const ARABIC_TRANSCRIPTIONS: Record<string, Record<number, string>> = {
  jawshan: {
    6: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ يَا اللَّهُ',
    7: 'يَا رَحْمَٰنُ يَا رَحِيمُ يَا كَرِيمُ يَا مُقِيمُ',
    8: 'يَا عَظِيمُ يَا قَدِيمُ يَا عَلِيمُ يَا حَلِيمُ يَا حَكِيمُ',
    9: 'سُبْحَانَكَ يَا لَا إِلَٰهَ إِلَّا أَنْتَ الْغَوْثَ الْغَوْثَ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ',
    10: 'يَا سَيِّدَ السَّادَاتِ يَا مُجِيبَ الدَّعَوَاتِ',
    11: 'يَا رَافِعَ الدَّرَجَاتِ يَا وَلِيَّ الْحَسَنَاتِ',
    12: 'يَا غَافِرَ الْخَطِيئَاتِ يَا مُعْطِيَ الْمَسْأَلَاتِ',
    13: 'يَا قَابِلَ التَّوْبَاتِ يَا سَامِعَ الْأَصْوَاتِ',
    14: 'يَا عَالِمَ الْخَفِيَّاتِ يَا دَافِعَ الْبَلِيَّاتِ',
    15: 'سُبْحَانَكَ يَا لَا إِلَٰهَ إِلَّا أَنْتَ الْغَوْثَ الْغَوْثَ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ',
    16: 'يَا خَيْرَ الْغَافِرِينَ يَا خَيْرَ الْفَاتِحِينَ'
  }
};

export function getArabicTranscription(bookId: string, page: number): string | undefined {
  return ARABIC_TRANSCRIPTIONS[bookId]?.[page];
}
