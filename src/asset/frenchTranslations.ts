/**
 * Traductions françaises vérifiées uniquement.
 * Les entrées des quatre ouvrages sont volontairement vides tant que la
 * transcription arabe n'a pas été contrôlée sur la source originale.
 */
export const FRENCH_TRANSLATIONS: Record<string, Record<number, string>> = {
  burda: {},
  ajnass: {},
  jawshan: { 6: 'Ô Allah, je T’implore par Ton nom : Allah.' },
  toukhi: {},
  barhout: {},
  idrisiyya: {}
};

export function getFrenchTranslation(bookId: string, page: number): string | undefined {
  return FRENCH_TRANSLATIONS[bookId]?.[page];
}
