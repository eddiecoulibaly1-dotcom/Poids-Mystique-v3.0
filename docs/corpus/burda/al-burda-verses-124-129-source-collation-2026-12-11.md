# Al-Burda — collation des vers 124 à 129

Date : 2026-12-11 (Africa/Abidjan)  
Source primaire : `Al Bourda.docx`, `word/document.xml`, paragraphes Word 140–145.  
Branche : `dev/corpus-integrity-2026-12-07`.

## Méthode

Les six paragraphes arabes ont été extraits des nœuds XML natifs `w:t` du DOCX, et non reconstruits depuis l'OCR. Les six clés arabes existaient déjà dans `ARABIC_TRANSCRIPTIONS.burda`. Les six traductions françaises existaient déjà dans `FRENCH_TRANSLATIONS.burda`. Ce lot est donc une révision de traduction et une comparaison source–cible, pas six nouvelles entrées.

## Collation et traduction française révisée

| Vers | Arabe de la source | Français révisé |
|---:|---|---|
| 124 | يَجُرُّ بَحْرَ خَمِيسٍ فَوْقَ سَابِحَةٍ يَرْمِي بِمَوْجٍ مِنَ الأَبْطَالِ مُلْتَطِمِ | Il conduit une armée innombrable, pareille à une mer, sur une monture rapide ; elle déferle comme une vague de héros qui s’entrechoquent. |
| 125 | مِنْ كُلِّ مُنْتَدِبٍ لِلَّهِ مُحْتَسِبٍ يَسْطُو بِمُسْتَأْصِلٍ لِلْكُفْرِ مُصْطَلِمِ | Chacun s’est mobilisé pour Dieu en espérant Sa récompense ; il fond sur l’ennemi avec une force qui extirpe et abat l’incroyance. |
| 126 | حَتَّى غَدَتْ مِلَّةُ الإِسْلَامِ وَهْيَ بِهِمْ مِنْ بَعْدِ غُرْبَتِهَا مَوْصُولَةَ الرَّحِمِ | Grâce à eux, la communauté de l’islam, après son étrangeté, fut de nouveau reliée par les liens de parenté. |
| 127 | مَكْفُولَةً أَبَداً مِنْهُمْ بِخَيْرِ أَبٍ وَخَيْرِ بَعْلٍ فَلَمْ تَيْتَمْ وَلَمْ تَئِمِ | Elle fut à jamais prise en charge par eux, avec le meilleur des pères et le meilleur des époux ; elle ne fut donc ni orpheline ni veuve. |
| 128 | هُمُ الجِبَالُ فَسَلْ عَنْهُمْ مُصَادِمَهُمْ مَاذَا رَأَى مِنْهُمْ فِي كُلِّ مُصْطَدَمِ | Ils sont des montagnes : demande à ceux qui les ont affrontés ce qu’ils ont vu d’eux dans chaque choc. |
| 129 | وَسَلْ حُنَيْناً وَسَلْ بَدْراً وَسَلْ أُحُداً فُصُولُ حَتْفٍ لَهُمْ أَدْهَى مِنَ الوَخَمِ | Interroge Ḥunayn, Badr et Uḥud : ces épisodes de mort furent pour eux plus redoutables que la maladie. |

## Notes de traduction

- V124 : `خَمِيس` désigne une armée/force organisée ; `سابحة` est rendu ici par « monture rapide ». La métaphore marine du vers est conservée.
- V125 : le sujet de `يسطو` est distribué par `من كل منتدب`; le français garde cette portée distributive. La nuance de `مستأصل` est rendue par « extirpe ».
- V126–127 : la communauté (`ملة`, féminin) est personnifiée ; `موصولة الرحم` et `لم تيتم ولم تئم` gardent l'image de parenté, de protection, d'orphelinat et de veuvage.
- V128 : `مصطدم` renvoie à l'affrontement/choc ; « rencontre » était trop neutre.
- V129 : les noms des batailles sont conservés. `الوخم` est rendu prudemment par « maladie » ; une note lexicale spécialisée reste souhaitable.

## Statuts

- Source : 6/6 extraits du XML natif.
- Transcription arabe : 6/6 déjà présentes et confrontées.
- Traduction française : 6/6 révisées dans le dictionnaire.
- Comparaison : 6/6 effectuées.
- Validation indépendante : en attente.
- Intégration dictionnaire : commit effectué ; intégration page-image/lecteur non vérifiée.
- Tests TypeScript, RTL, navigation, sélecteur et régression : non exécutés.
- Preview : non vérifiée.
- APK : indisponible ; aucun APK construit et contrôlé dans ce cycle.

Ce lot ne clôt pas la validation éditoriale des six vers.
