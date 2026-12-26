# Audit fonctionnel et moteur expert — 26 décembre 2026

Périmètre : archive utilisateur Hisab Al Jummal 2.5.28 (SHA-256 d53922962e55e1d95f7391f4993175e2aa38ba2acfe7422f4b4c82c091496c1a), bundle Hermes 96 (SHA-256 971d4bfa1f6ae4eb5b7e684ba1aaedd1fd3c4b8a640763dedd8b525ee1b09da0) ; Poids Mystique main 3847988a9da92409b51022146d8118733bfc1ad7. Analyse utilisateur autorisée, locale, sans exécution de l'APK. Aucun code décompilé, ressource, jeton ou table propriétaire reproduit dans ce dépôt. Les méthodes mathématiques générales sont implémentées indépendamment à partir de l'ordre Abjad de notre projet et de conventions explicites. hermes-dec 0.1.8 (2e796663e1fedb93dca51060797ebf3327b3fedb, AGPL-3.0-or-later) utilisé uniquement comme outil externe, non embarqué.

## Résultats et limites
- 18 542 fonctions, 633 566 instructions désassemblées sans erreur ; pseudo-code reconstruit, non source original.
- 224 comparaisons de valeurs unitaires (28 lettres × 4 méthodes × 2 traditions) : 222 conformes, deux divergences sur ز en phonétique (notre convention زاي = 18 ; cible 8, compatible avec une autre graphie). Les 23 variantes supplémentaires de chaque table cible ne sont pas revendiquées équivalentes.
- Les 40 vecteurs de mots, 28 références maghrébines et 20 tests complémentaires sont exécutés sur le vrai module TypeScript (88/88).
- L'ancien script testait une copie du calcul, pas src/abjad.ts. Reproduction avant correction : بّ avec option shadda = 2 au lieu de 4 ; espace présent dans ignored.
- Benchmark Node v24.24.0, 5 runs de 20 000 calculs Kabir, 2 échauffements, même checksum 10 139 144 : médiane ancienne 25,55 ms, nouvelle 39,38 ms. Pas d'avantage de vitesse démontré ; surcoût de traçabilité et validation à mesurer sur Android.
- L'interface Expo et les autres branches de corpus ne sont pas modifiées ; le moteur expert est disponible par API TypeScript, mais ses sélecteurs UI et l'historique des méthodes restent à intégrer. Aucun APK/CI remote lancé. Pas de supériorité globale revendiquée.

## Inventaire fonctionnel (statique, pas une recette sur appareil)
| Domaine | Hisab Al Jummal : preuve | Poids Mystique main | Décision |
|---|---|---|---|
| Grand Abjad | fonctions 15225, deux tables 51 entrées | 28 lettres maghrébines | conserver et ajouter oriental |
| Moyen | 15224 | non trouvé dans moteur | rang 1–28 |
| Petit | 15223 | réduction globale seulement | réduction par lettre, distincte |
| Phonétique | 15226 | non trouvé | convention explicitement versionnée |
| Solaire/lunaire | libellés et 15248 | non trouvé | classification 14+14, pas équivalence au calcul numérique cible |
| Quatre éléments | 15185, helpers 15196–15199 | table, résultats et détail lettre | conserver tradition de notre projet |
| Lettres lumineuses/obscures | 15202, 15203, 17997 | non trouvé dans moteur | documenter sources avant calcul |
| Variantes ourdoues | 51 entrées vs 28 de base | options pour ة/ى/alif | documenter extensions, pas de normalisation silencieuse |
| Jafr | références ILM_UL_JAFAR et 17997 | non trouvé dans moteur | analyse historique, formules documentées |
| Takshir | 15899, 15946, 17940 | non trouvé | spécifications et tests indépendants |
| Imtijaaz | 15954, 15982 | non trouvé | spécifications et tests indépendants |
| Awfaq | libellés triangle, carré, carré creux | non trouvé | identifier règles, validation mathématique indépendante |
| Heures planétaires | 15187, 16418, 16420 ; message connectivité | non trouvé dans main | calcul local, conventions historiques à expliciter |
| Calcul latin | 15236 | non trouvé | option distincte, non prioritaire |
| Calendriers | assets Time4J | non trouvé | étudier calendrier local sans API |
| Historique | références à confirmer en usage | AsyncStorage, 100 entrées | conserver ; versionner méthode avant UI |
| Corpus et traduction | non établis | corpus.ts, App.tsx, 2 corpus d'images déclarés sur main | conserver indépendance ; branches de traduction hors périmètre |
| OCR/recherche documentaire | non établis | non trouvés sur main audité | ne pas déclarer absence globale |
| Publicité/achats | SDK Mobile Ads 24.9.0, Billing 8.3.0 | package.json sans SDK équivalents identifiés | ne pas intégrer |
| Confidentialité | manifeste avec réseau/localisation ; comportement non testé | stockage local, aucun réseau dans moteur | zéro réseau dans ce module |
| Licence | source originale/licence de réutilisation non établie | code du projet utilisateur | ne pas copier code/ressources/écran cible |

## Reproduction
Node 22.18+ ou 24, aucun paquet à installer pour le moteur :
`node --test scripts/test-engine.mjs`
Pour benchmark : récupérer le fichier src/abjad.ts du commit de référence dans un chemin externe puis lancer `node scripts/benchmark-expert.mjs /chemin/abjad.ts`.
Pour l'audit cible local, extraire assets/index.android.bundle de base.apk, puis hermes-dec au commit ci-dessus ; fonctions 15223–15226 portent les objets de valeurs, inspectables via HBCReader et parse_hbc_bytecode. Comparer les 28 lettres de chaque tradition aux résultats calculateExpert. Ne pas publier le pseudo-code ni les tables complètes du tiers.

## Feuille de route / critères de sortie
P0/P1 : correction et API multiméthode, 88 tests locaux ; revue indépendante puis typecheck et intégration UI avec sauvegarde de tradition/méthode.
P2 : conventions de lettres et classifications sourcées, test des 51 variantes sans perte silencieuse.
P3 : générateur/vérificateur de carrés mathématiques, invariants et cas impossibles.
P4 : Jafr/Takshir/Imtijaaz, sources historiques et vecteurs indépendants.
P5 : calendrier et heures planétaires locales, fuseaux, latitude et erreurs ; aucune promesse de santé/prédiction.
P6 : recette Android réelle, mesure mémoire/délais, parité de fonctionnalités, revue confidentialité.
Critères de supériorité : pas de régression des 28 valeurs ; tests de référence publiés ; erreurs explicites ; fonctionnement hors connexion testé ; mesures comparables sur le même appareil ; aucune dépendance payante, aucune copie de code tiers. Les écarts doivent être expliqués, pas masqués.
