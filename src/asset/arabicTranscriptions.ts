/**
 * Transcriptions arabes confrontées à une image de source.
 * Les entrées sont indexées par numéro physique du PDF source.
 */
export const ARABIC_TRANSCRIPTIONS: Record<string, Record<number, string>> = {
  jawshan: {
    6: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ يَا اللَّهُ'
  }
};

export function getArabicTranscription(bookId: string, page: number): string | undefined {
  return ARABIC_TRANSCRIPTIONS[bookId]?.[page];
}
