# Al-Burda — correction des renvois notes/vers d’al-Bājūrī

Date : 2026-12-17

## Audit
Le dépôt contient des modules séparés pour les notes 24–28 et 29–31. Leur champ `note` avait été recopié dans `associatedVerse`, alors que le texte arabe cité dans chaque fiche correspond à un autre numéro de vers de la qasida.

## Correspondance établie depuis les incipit arabes
| Note de commentaire | Incipit du vers | Numéro du vers |
|---:|---|---:|
| 24 | واستفرغ الدمع | 26 |
| 25 | وخالف النفس | 27 |
| 26 | ولا تطع منهما | 28 |
| 27 | أستغفر الله | 29 |
| 28 | أمرتك الخير | 30 |
| 29 | ولا تزودت قبل الموت | 31 |
| 30 | ظلمت سنة من أحيا الظلام | 32 |
| 31 | وشد من سغب أحشاءه | 33 |

La règle corrigée pour ce bloc est donc `associatedVerse = note + 2`. Les identifiants de notes n'ont pas été renumérotés : ils restent les identifiants des gloses dans le registre.

## Modifications
- `src/asset/bajuriCommentary024To028.ts` : renvois corrigés.
- `src/asset/bajuriCommentary029To031.ts` : renvois corrigés.
- Les deux registres JSON : renvois corrigés et justification ajoutée.
- `src/corpus.ts` : description du catalogue clarifiée.

L'affichage existant dans `App.tsx` lit `item.associatedVerse`; aucun changement de rendu n'était nécessaire.

## État éditorial
Ce travail corrige l'indexation, pas la traduction elle-même. Les notes restent des brouillons issus d'une extraction arabe; la vérification du fac-similé et la relecture indépendante restent en attente. Aucune note 32+ n'est ajoutée dans ce lot, car le texte source suivant n'a pas pu être récupéré de façon suffisamment fiable.

## Sources de collation
- Khzanah, texte de la Burda et numérotation des vers 28–33 : https://khzanah.com/books/23652?pageIndex=5
- Al-ʿUmda fī Iʿrāb al-Burda, séquence des vers et analyse du vers 31 : https://arabic-keyboard.info/books/ar/read-book/العمدة-في-إعراب-البردة-قصيدة-البوصيري
- Index des éditions arabes du commentaire : https://data.nur.nu/Kutub/Arabic/Busiri_Burda_text-collection/

## Tests
Les fichiers TypeScript et JSON ont été modifiés sur une branche de développement. Les tests TypeScript, RTL, navigation, sélecteur et régression ne sont pas déclarés exécutés dans ce commit. Aucun déploiement Preview ni build APK n'a été réalisé.
