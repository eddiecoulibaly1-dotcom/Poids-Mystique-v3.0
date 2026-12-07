/**
 * Transcriptions arabes issues des images originales et comparées aux
 * translittérations imprimées. Les entrées ne sont publiées que pour les
 * pages effectivement examinées.
 */
export const ARABIC_TRANSCRIPTIONS: Record<string, Record<number, string>> = {
  jawshan: {
    21: "سُبْحَانَكَ يَا لَا إِلَهَ إِلَّا أَنْتَ الْغَوْثُ الْغَوْثَ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ",
    22: "يَا مَنْ لَهُ الْعِزَّةُ وَالْجَمَالُ يَا مَنْ لَهُ الْقُدْرَةُ وَالْكَمَالُ",
    23: "يَا مَنْ لَهُ الْمُلْكُ وَالْجَلَالُ يَا مَنْ هُوَ الْكَبِيرُ الْمُتَعَالِ",
    24: "يَا مُنْشِئَ السَّحَابِ الثِّقَالِ يَا مَنْ هُوَ شَدِيدُ الْمِحَالِ",
    25: "يَا مَنْ هُوَ سَرِيعُ الْحِسَابِ يَا مَنْ هُوَ شَدِيدُ الْعِقَابِ",
    26: "يَا مَنْ عِنْدَهُ حُسْنُ الثَّوَابِ يَا مَنْ عِنْدَهُ أُمُّ الْكِتَابِ",
    27: "سُبْحَانَكَ لَا إِلَهَ إِلَّا أَنْتَ الْغَوْثُ الْغَوْثُ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ",
    28: "اللَّهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ يَا حَنَّانُ يَا مَنَّانُ"
  }
};

export function getArabicTranscription(bookId: string, page: number): string | undefined {
  return ARABIC_TRANSCRIPTIONS[bookId]?.[page];
}
