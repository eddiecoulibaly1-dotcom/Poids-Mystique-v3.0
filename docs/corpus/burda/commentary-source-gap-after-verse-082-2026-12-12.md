# Audit de reprise — commentaire abrégé d'al-Bâjûrî après le vers 82
Date : 2026-12-12 14:48 UTC
Branche : `dev/burda-commentary-source-gap-after-082-2026-12-12`
Base : `dev/burda-commentary-verses-071-082-2026-12-12`

## Vérifications effectuées
- Le registre courant indique neuf ouvrages au catalogue.
- Al-Burda comporte 168 clés arabes et 168 clés françaises : 161 vers principaux et 7 variantes additionnelles. La présence des clés ne vaut pas validation éditoriale.
- Al-Mudariyya : 41 vers; Al-Muhammadiyya : 16 vers.
- Le fichier `src/asset/burdaCommentary.ts` contient les clés internes 61 à 83 inclusivement (23 entrées). Les clés 61–70 correspondent aux vers imprimés 60–69; les clés 71–83 correspondent aux vers imprimés 70–82. La constante s'appelle encore `BURDA_COMMENTARY_061_082`, ce qui est cohérent avec les vers imprimés 60–82, mais pas avec les clés internes. Ne pas renommer sans vérifier tous les imports.
- Le dernier segment de commentaire présent dans le code est donc le vers imprimé 82 (clé interne 83). Aucune clé de commentaire 84+ n'a été trouvée dans le fichier examiné.
- `package.json` expose seulement `npm run typecheck` et `npm run test:engine`; aucune commande de test RTL dédiée n'est déclarée dans ce fichier.

## Sources consultées
- Library : `Al Bourda.docx`, `Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf`; recherche Library/conversation répétée pour le PDF Ajnas et les scans Toukhi/Solution 18572 sans résultat probant exploitable dans cette recherche.
- Source publique du commentaire : PDF « Bajuri Sharh al-Burda 2 », annoncé à 73 pages. L'ouverture web expose le PDF sans couche texte lisible (0 ligne). Le téléchargement direct vers l'environnement de travail a échoué.
- Une recherche de remplacement a trouvé des explications de la Burda et d'autres commentaires, mais pas une transcription vérifiable du même commentaire abrégé d'al-Bâjûrî après le vers 82. Ces témoins alternatifs ne sont pas substitués à la source demandée.

## Décision éditoriale
Aucun texte arabe ni aucune traduction française nouvelle ne sont ajoutés pour les vers 83 et suivants : la source primaire correspondante n'a pas été récupérée de manière lisible. Les commentaires déjà présents ne sont pas recomptés comme nouveaux travaux. Le passage OCR antérieurement signalé comme incertain reste non validé.

## Statuts de cette tranche
| Élément | Source | Arabe | Français | Comparaison | Validation | Intégration | Tests |
|---|---|---|---|---|---|---|---|
| Commentaire, vers imprimés 83+ | Bloquée | Non commencé | Non commencé | Non faite | En attente | Non | Non |
| Commentaire, vers imprimés 60–82 | PDF/OCR repéré; images partielles non vérifiées | Présent, clés 61–83 | Présent, clés 61–83 | Partielle | En attente | Présent dans le module | Non exécutés dans ce cycle |

## Sécurité et publication
Branche de développement uniquement. Aucun changement à `main`, `release` ou Production. Aucun déploiement Preview, aucune compilation ni vérification APK dans ce cycle. APK : indisponible.

## Prochaine action
Récupérer les images des pages imprimées immédiatement après la dernière glose intégrée, puis transcrire et traduire un lot séquentiel depuis cette même édition. Si cette source reste inaccessible, reprendre les variantes et réserves des trois qasidas à partir de `Al Bourda.docx`, sans emprunter le commentaire d'une autre édition.
