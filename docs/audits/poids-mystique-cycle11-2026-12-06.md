# Poids Mystique v3.0 — registre de reprise documentaire

Mise à jour : 2026-12-06

## Jawshan al-Kabir — PDF source « Dua_Jawshan_Kabeer_Ara_Eng_Transliteration »

| Page PDF | Arabe | Français | Contrôle image | Statut |
|---:|---|---|---|---|
| 35 | يَا مَنْ تَشَقَّقَتِ الْجِبَالُ مِنْ مَخَافَتِهِ | Ô Celui dont la crainte fait se fendre les montagnes. | Image PDF page 35 consultée ; texte arabe et translittération visibles | Transcrit, traduit et intégré ; contrôle limité à cette invocation |
| 36 | يَا مَنْ قَامَتِ السَّمَاوَاتُ بِأَمْرِهِ يَا مَنْ اسْتَقَرَّتِ الْأَرَضُونَ بِإِذْنِهِ | Ô Celui par l’ordre duquel les cieux se sont dressés, ô Celui par la permission duquel les terres se sont établies. | Image PDF page 36 consultée ; les deux propositions sont visibles | Transcrit, traduit et intégré ; contrôle limité à cette invocation |

Les numéros sont les pages physiques du PDF, pas les numéros des sections thématiques. La page 35 correspond à l'invocation « يا من تشققت الجبال من مخافته ». La page 36 contient les deux invocations « يا من قامت السماوات بأمره » et « يا من استقرت الأرضون بإذنه ».

## Al-Burda et compositions associées

Le DOCX « Al Bourda.docx » est disponible dans la Library. Son extraction textuelle annonce 73 pages documentaires au total et présente dans sa première partie :
- Al-Burda : 161 vers, puis une rubrique « الأبيات الملحقة في بعض النسخ » contenant 7 vers additionnels ;
- Al-Mudariyya : 41 vers ;
- Al-Muhammadiyya : 16 vers.

Le texte extrait du DOCX est affecté par un ordre RTL et des signes vocaliques parfois déplacés. Il constitue une source textuelle candidate, pas une preuve d'édition ni une validation visuelle mot à mot. Aucun texte de ces compositions n'est ajouté à ce cycle.

## Sources manquantes et blocages

- Kitāb al-Ajnās : aucune source originale attribuable n'a été identifiée dans la recherche de Library de ce cycle. Statut : source originale requise.
- Toukhi : aucun document original permettant d'identifier avec certitude le titre arabe et le texte n'a été identifié. Statut : source originale requise.
- Jawshan : le PDF source existe ; les pages 35–36 sont traitées dans ce cycle. Les pages antérieures doivent être réauditées, et les pages suivantes restent non traitées.

## État de livraison

- Branche : `content/four-books-integration-cycle11`
- Cible : branche de développement uniquement.
- Production/main : aucune modification volontaire.
- Release APK : aucune signature ni publication.
- Tests : le run GitHub Actions observé sur le commit antérieur a échoué dans « Abjad engine tests » ; TypeScript check a réussi, l'export Android a été ignoré. Le nouveau run déclenché par les commits de ce cycle doit être vérifié séparément.
- Preview : aucune Preview visuelle n'est déclarée sans URL et preuve de déploiement.

## Prochaine action

Poursuivre Jawshan à la page PDF 37, puis traiter Al-Burda à partir des sources candidates en conservant un statut non validé tant qu'une image d'édition lisible n'a pas été comparée. Demander les originaux de Kitāb al-Ajnās et de Toukhi lorsqu'une interaction avec l'utilisateur sera possible.
