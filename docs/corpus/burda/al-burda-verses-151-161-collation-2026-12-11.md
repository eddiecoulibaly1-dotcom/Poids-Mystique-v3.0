# Al-Burda — collation des vers 151 à 161

Date : 2026-12-11
Branche : `dev/corpus-integrity-2026-12-07`
Source primaire : `Al Bourda.docx`, paragraphes Word 167 à 177 (texte extrait du DOCX natif, non reconstruit depuis l’OCR).

## Contrôle de la source arabe

Les onze paragraphes de la source ont été lus directement dans le document Word. Les leçons arabes concordent avec les clés 151–161 de `src/asset/arabicTranscriptions.ts`. Aucune modification de transcription n’a été nécessaire. Statut : source disponible ; transcription confrontée ; comparaison enregistrée.

## Révision française

Les clés françaises 151–161 ont été relues et révisées pour préciser les images suivantes :
- 151 : la main appauvrie (يد تربت) et la pluie qui fait éclore les fleurs sur les hauteurs ;
- 152 : l’allusion à Zuhayr et à Haram, sans réduire l’image à une simple récompense ;
- 153 : la calamité générale (الحادث العمم) ;
- 154 : le rang du Prophète et l’épithète al-Muntaqim ; réserve théologique conservée ;
- 155 : l’image de la coépouse (ضرتها) et la Table et le Calame ; référent de l’image à confirmer ;
- 156 : al-lamam, les fautes légères ;
- 157 : construction de la répartition de la miséricorde, encore incertaine ;
- 158 : espérance non renversée et compte sans lacune ;
- 159 : sujet implicite de ينهزم non tranché ;
- 160 : image du nuage de prières qui se déverse ;
- 161 : rameaux du ban et chant du chamelier, sans remplacer l’arbre par le saule.

Les réserves entre crochets font partie du texte éditorial et ne sont pas des compléments silencieux. Les traductions sont intégrées dans le dictionnaire français ; la validation indépendante reste en attente.

## Anomalie TypeScript réparée

La ligne 143 du dictionnaire français ne se terminait pas par une virgule avant la clé 144. Le séparateur a été rétabli dans le même commit que la révision des vers 151–161. Un contrôle textuel confirme désormais le séparateur. Le compilateur TypeScript n’a pas été exécuté dans ce cycle.

## Statuts par vers

| Vers | Source | Arabe | Français | Comparaison | Validation | Intégration | Tests |
|---|---|---|---|---|---|---|---|
| 151 | disponible | confronté | révisé | effectuée | en attente | dictionnaire | typecheck non exécuté |
| 152 | disponible | confronté | révisé | effectuée | en attente | dictionnaire | typecheck non exécuté |
| 153 | disponible | confronté | révisé | effectuée | en attente | dictionnaire | typecheck non exécuté |
| 154 | disponible | confronté | révisé | effectuée | en attente | dictionnaire | typecheck non exécuté |
| 155 | disponible | confronté | révisé | effectuée | en attente | dictionnaire | typecheck non exécuté |
| 156 | disponible | confronté | révisé | effectuée | en attente | dictionnaire | typecheck non exécuté |
| 157 | disponible | confronté | révisé | effectuée | en attente | dictionnaire | typecheck non exécuté |
| 158 | disponible | confronté | révisé | effectuée | en attente | dictionnaire | typecheck non exécuté |
| 159 | disponible | confronté | révisé | effectuée | en attente | dictionnaire | typecheck non exécuté |
| 160 | disponible | confronté | révisé | effectuée | en attente | dictionnaire | typecheck non exécuté |
| 161 | disponible | confronté | révisé | effectuée | en attente | dictionnaire | typecheck non exécuté |

## Limites

Le texte source comporte des difficultés de commentaire aux vers 154, 155, 157 et 159. Aucun commentaire d’al-Bājūrī n’a été attribué à ces explications : le commentaire complet n’est pas présent dans le DOCX exploitable.
