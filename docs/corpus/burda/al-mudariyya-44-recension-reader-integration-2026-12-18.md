# Al-Mudariyya — intégration du témoin à 44 distiques dans le lecteur

Date : 2026-12-18.

## Audit et décision de reprise

Le document Library Al Bourda.docx fournit la recension principale à 41 vers. Les registres antérieurs contiennent déjà la transcription et la traduction des trois éléments propres au témoin à 44 distiques : positions 39 et 40 (Khadīja et les épouses/enfants) et distique final 44. Ce lot n'ajoute donc pas une nouvelle traduction : il réalise leur intégration applicative distincte, jusque-là différée, et évite les doublons dans les dictionnaires canoniques.

## Témoins arabes consultés

- Salawat, « Qasida Mudariyya », annonce explicitement 44 couplets et donne les passages additionnels : https://salawat.com/qasida-mudariyya/
- Version arabe : https://salawat.com/ar/القصيدة-المضرية/
- Qasida Collection : https://www.qasidacollection.com/qasida/ed9txcA0XrDVrbXuanGr
- PDF imprimé : https://salawat.com/wp-content/uploads/2020/12/Qasida-Mudariyya.pdf#page=12

## Trois positions propres au témoin

### Position 39

Arabe :

كَذَا خَدِيجَتُنَا الْكُبْرَى الَّتِي بَذَلَتْ
أَمْوَالَهَا لِرَسُولِ اللَّهِ يَنْتَصِرُ

Français :

« De même, notre Khadīja al-Kubrā, qui consacra ses biens au Messager de Dieu afin de soutenir sa mission. »

Réserve : la construction لِرَسُولِ اللَّهِ يَنْتَصِرُ est elliptique ; le lien syntaxique reste à confirmer.

### Position 40

Arabe :

وَالطَّاهِرَاتُ نِسَاءُ الْمُصْطَفَى وَكَذَا
بَنَاتُهُ وَبَنُوهُ كُلَّمَا ذُكِرُوا

Français :

« Et les épouses pures de l’Élu, ainsi que ses filles et ses fils, chaque fois qu’ils sont évoqués. »

### Position 44

Arabe :

مَعَ الرِّضَا مِنْكَ فِي عَفْوٍ وَعَافِيَةٍ
وَحُسْنِ خَاتِمَةٍ إِنْ يَنْقَضِي الْعُمُرُ

Français :

« Avec l’agrément venant de Toi, dans le pardon et la préservation de tout mal, et avec une belle fin lorsque la vie arrivera à son terme. »

## Correspondance des positions

- 1–38 : positions communes à la recension DOCX.
- 39–40 : deux distiques propres au témoin Salawat.
- 41–43 : correspondent aux vers canoniques 39–41.
- 44 : distique final propre au témoin Salawat.

Les clés canoniques 39–41 ne sont ni déplacées ni écrasées. Le lecteur utilise une correspondance explicite.

## Intégration

- Nouveau module : src/asset/mudariyyaRecension44.ts.
- Nouvelle entrée catalogue : mudariyya-witness-44.
- Lecteur Original/Français raccordé.
- Navigation libellée « Distique » pour distinguer les positions poétiques des pages PDF.
- Les positions communes réutilisent les dictionnaires canoniques ; seules les positions 39, 40 et 44 sont définies dans le module additionnel.

## Statuts

| Étape | État |
|---|---|
| Source | Témoin web arabe et PDF imprimé retrouvés |
| Transcription arabe | 3 positions propres reprises du rapport de collation antérieur |
| Traduction française | 3 positions reprises, traduites depuis l’arabe |
| Comparaison | Concordance arabe Salawat / Qasida Collection documentée |
| Validation indépendante française | En attente |
| Intégration | Réalisée dans un lecteur de recension distinct |
| Tests | Assertions de non-collision ajoutées au test moteur ; exécution CI à confirmer |
| Preview | Non déployée |
| APK | Indisponible tant que compilation, téléchargement et intégrité ne sont pas vérifiés |

La recension principale à 41 vers demeure inchangée. Le DOCX Library actuellement lisible contient 10 pages rendues de présentation et de poèmes, pas les 73 pages du livre annoncées dans son introduction. Le commentaire complet d'al-Bājūrī reste à retrouver sous forme de source primaire complète.
