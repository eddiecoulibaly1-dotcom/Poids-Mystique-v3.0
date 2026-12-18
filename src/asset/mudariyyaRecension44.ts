import { getArabicTranscription } from './arabicTranscriptions';
import { getFrenchTranslation } from './frenchTranslations';

/**
 * Recension distincte à 44 distiques publiée par Salawat.
 * Positions 1–38 : texte commun à la recension DOCX de 41 vers.
 * Positions 39–40 : deux distiques propres à ce témoin.
 * Positions 41–43 : correspondent aux positions canoniques 39–41.
 * Position 44 : distique final propre à ce témoin.
 * Les clés de la recension principale ne sont jamais déplacées ni écrasées.
 */
const ADDITIONAL: Record<number, { arabic: string; french: string }> = {
  39: {
    arabic: "كَذَا خَدِيجَتُنَا الْكُبْرَى الَّتِي بَذَلَتْ أَمْوَالَهَا لِرَسُولِ اللَّهِ يَنْتَصِرُ",
    french: "De même, notre Khadīja al-Kubrā, qui consacra ses biens au Messager de Dieu afin de soutenir sa mission. (La construction لِرَسُولِ اللَّهِ يَنْتَصِرُ est elliptique dans le témoin ; le lien syntaxique reste à confirmer.)"
  },
  40: {
    arabic: "وَالطَّاهِرَاتُ نِسَاءُ الْمُصْطَفَى وَكَذَا بَنَاتُهُ وَبَنُوهُ كُلَّمَا ذُكِرُوا",
    french: "Et les épouses pures de l’Élu, ainsi que ses filles et ses fils, chaque fois qu’ils sont évoqués."
  },
  44: {
    arabic: "مَعَ الرِّضَا مِنْكَ فِي عَفْوٍ وَعَافِيَةٍ وَحُسْنِ خَاتِمَةٍ إِنْ يَنْقَضِي الْعُمُرُ",
    french: "Avec l’agrément venant de Toi, dans le pardon et la préservation de tout mal, et avec une belle fin lorsque la vie arrivera à son terme."
  }
};

function canonicalPosition(position: number): number | undefined {
  if (position >= 1 && position <= 38) return position;
  if (position >= 41 && position <= 43) return position - 2;
  return undefined;
}

export function getMudariyya44Arabic(position: number): string | undefined {
  const extra = ADDITIONAL[position];
  if (extra) return extra.arabic;
  const canonical = canonicalPosition(position);
  return canonical ? getArabicTranscription('mudariyya', canonical) : undefined;
}

export function getMudariyya44French(position: number): string | undefined {
  const extra = ADDITIONAL[position];
  if (extra) return extra.french;
  const canonical = canonicalPosition(position);
  return canonical ? getFrenchTranslation('mudariyya', canonical) : undefined;
}
