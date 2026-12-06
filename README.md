# Poids Mystique — version indépendante

Application React Native + Expo, sans Lovable.

## Règle de calcul officielle

Le moteur utilise exclusivement les valeurs d'Abjad maghrébin définies dans `src/abjad.ts`.
Aucune valeur d'Abjad mashriqi/oriental n'est utilisée.

## Corpus actuellement embarqué

- Livre Barhout — 34 pages (fac-similés embarqués)
- Les Noms Idrīsiyya — 66 pages (fac-similés embarqués)
- Jawshan al-Kabīr — PDF source de 566 pages ; extraits arabes/français des pages PDF 6–40 dans le lecteur textuel, pages 15–40 comparées visuellement (validation limitée aux lignes visibles), pages 6–14 à revoir et pages 41–566 non traitées
- Al-Burda, Al-Mudariyya et Al-Muhammadiyya — entrées de catalogue et inventaire DOCX ; transcription candidate non certifiée, traduction française non commencée
- Kitāb al-Ajnās et Toukhi — entrées de catalogue en attente de leurs sources originales

Les pages sont embarquées sous `src/asset/corpus/` et référencées exclusivement depuis `src/asset/corpusPages.ts`.

## Traductions françaises

Les traductions françaises du Jawshan sont des traductions de travail associées aux extraits indiqués ; elles ne certifient ni les sections ni le livre entier. Les autres textes sans source contrôlable ne sont pas traduits. Les statuts détaillés figurent dans `src/asset/bookIntegrationStatus.json` et `src/asset/sourcePageRegister.json`.

## Vérification

```bash
npm install
npm run typecheck
npm run test:engine
```

Les tests importent et exécutent directement `src/abjad.ts` après transpilation TypeScript. Ils ne maintiennent plus une copie indépendante de la table Abjad.

## Build Android preview

```bash
eas build --platform android --profile preview
```

Les corrections de corpus sont développées sur `content/four-books-integration-cycle11`. La branche `main` et Production restent inchangées jusqu'à validation explicite.
