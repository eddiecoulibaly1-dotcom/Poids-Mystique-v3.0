/**
 * Traductions françaises de travail ; à réviser après vérification visuelle du texte arabe.
 * Les entrées absentes restent volontairement non traduites.
 */
export const FRENCH_TRANSLATIONS: Record<string, Record<number, string>> = {
  burda: {
    // Traduction de travail vers par vers, alignée sur les vers 1–5 du DOCX.
    1: 'Est-ce le souvenir des voisins de Dhū Salam qui a mêlé au sang les larmes coulant de tes yeux ?',
    2: 'Ou bien le vent a-t-il soufflé du côté de Kāẓima, et l’éclair a-t-il brillé dans l’obscurité depuis Iḍam ?',
    3: 'Qu’ont donc tes deux yeux : lorsque tu leur dis « retenez-vous », ils débordent ? Et qu’a donc ton cœur : lorsque tu lui dis « reprends-toi », il s’égare ?',
    4: 'L’amoureux pense-t-il que son amour peut rester caché, alors que ses larmes ruissellent et que son cœur brûle ?',
    5: 'Sans l’amour, tu n’aurais pas versé de larmes sur des vestiges, ni perdu le sommeil au souvenir des arbres ban et des montagnes.'
  },
  ajnass: {},
  jawshan: {
    6: 'Ô Allah, je T’implore par Ton nom : Allah.',
    7: 'Ô Tout-Miséricordieux, ô Très-Miséricordieux, ô Très-Généreux, ô Celui qui fait subsister.',
    8: 'Ô Très-Grand, ô Éternel, ô Omniscient, ô Longanime, ô Sage.',
    9: 'Gloire à Toi ! Il n’est de divinité que Toi. Secours ! Secours ! Délivre-nous du Feu, Seigneur.',
    10: 'Ô Maître des maîtres, ô Celui qui exauce les invocations.',
    11: 'Ô Celui qui élève les degrés, ô Protecteur des bonnes actions.',
    12: 'Ô Pardonneur des fautes, ô Celui qui accorde les demandes.',
    13: 'Ô Celui qui accueille le repentir, ô Celui qui entend les voix.',
    14: 'Ô Connaisseur des choses cachées, ô Celui qui repousse les calamités.',
    15: 'Gloire à Toi ! Il n’est de divinité que Toi. Le secours, le secours ! Délivre-nous du Feu, Seigneur.',
    16: 'Ô le meilleur de ceux qui pardonnent, ô le meilleur de ceux qui ouvrent les voies.',
    17: 'Ô le meilleur des secoureurs, ô le meilleur des gouvernants.',
    18: 'Ô le meilleur des dispensateurs de subsistance, ô le meilleur des héritiers.',
    19: 'Ô le meilleur de ceux qui Te louent, ô le meilleur de ceux qui T’évoquent.',
    20: 'Ô le meilleur de ceux qui font descendre et accordent le séjour, ô le meilleur des bienfaiteurs.',
    21: 'Gloire à Toi ! Il n’est de divinité que Toi. Le secours, le secours ! Délivre-nous du Feu, Seigneur.',
    22: 'Ô Celui à qui appartiennent la puissance et la beauté, ô Celui à qui appartiennent le pouvoir et la perfection.',
    23: 'Ô Celui à qui appartiennent la souveraineté et la majesté, ô Celui qui est le Très-Grand, le Très-Haut.',
    24: 'Ô Créateur des nuages chargés, ô Celui dont la puissance est redoutable.',
    25: 'Ô Celui qui est prompt dans le compte, ô Celui qui est terrible dans le châtiment.',
    26: 'Ô Celui auprès de qui se trouve la belle récompense, ô Celui auprès de qui se trouve la Mère du Livre.',
    27: 'Gloire à Toi ! Il n’est de divinité que Toi. Le secours, le secours ! Délivre-nous du Feu, Seigneur.',
    28: 'Ô Allah, je T’implore par Ton nom : ô Plein de tendresse, ô Donateur généreux.',
    29: 'Ô Juge, ô Preuve éclatante, ô Souverain, ô Celui qui accorde Son agrément.',
    30: 'Ô Celui qui pardonne, ô Très-Saint, ô Celui dont on implore le secours, ô Détenteur des bienfaits et de la claire expression.',
    31: 'Gloire à Toi ! Il n’est de divinité que Toi. Le secours, le secours ! Délivre-nous du Feu, Seigneur.',
    32: 'Ô Celui devant la grandeur de qui toute chose s’humilie, ô Celui à la puissance de qui toute chose se soumet.',
    33: 'Ô Celui devant la puissance de qui toute chose s’abaisse, ô Celui devant la majesté redoutable de qui toute chose s’incline.',
    34: 'Ô Celui devant la crainte de qui toute chose se soumet.',
    35: 'Ô Celui dont la crainte fait se fendre les montagnes.',
    36: 'Ô Celui par l’ordre duquel les cieux se sont dressés, ô Celui par la permission duquel les terres se sont établies.',
    37: 'Ô Celui que le tonnerre glorifie par sa louange, ô Celui qui ne commet aucune injustice envers les habitants de Son royaume.',
    38: 'Gloire à Toi ! Il n’est de divinité que Toi. Le secours, le secours ! Délivre-nous du Feu, Seigneur.',
    39: 'Ô Celui qui pardonne les péchés, ô Celui qui dissipe les calamités.',
    40: 'Ô terme ultime des espérances, ô Celui qui prodigue les dons.',
    41: 'Ô Donateur des présents, ô Pourvoyeur des créatures.',
    42: 'Ô Celui qui décide des destinées, ô Celui qui entend les plaintes.',
    43: 'Ô Celui qui ressuscite les créatures, ô Celui qui libère les captifs.',
    44: 'Gloire à Toi ! Il n’est de divinité que Toi. Le secours, le secours ! Délivre-nous du Feu, Seigneur.',
    45: 'Ô Détenteur de la louange et des éloges, ô Détenteur de la fierté et de la splendeur.',
    46: 'Ô Détenteur de la majesté et de l’éclat, ô Détenteur de l’engagement et de la fidélité.',
  },
  toukhi: {},
  barhout: {},
  idrisiyya: {}
};

export function getFrenchTranslation(bookId: string, page: number): string | undefined {
  return FRENCH_TRANSLATIONS[bookId]?.[page];
}
