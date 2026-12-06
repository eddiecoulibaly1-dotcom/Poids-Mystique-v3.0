# Poids Mystique v3.0 — audit documentaire du 6 décembre 2026

Branche : `content/four-books-integration-cycle11`

## Sources consultées sur les images

- **Kitāb al-Ajnās** — `کتاب_الاجناس__arbic.pdf` : la lecture directe de la pagination des images montre **200 pages physiques**, et non 150. Pages PDF 1 à 3 inspectées. La page 2 porte `كتاب الأجناس`, le nom lu sur le scan est `لاصف بن برخيا` (lecture à confirmer), et le sous-titre visible est `يشتمل على استخدامات وعزائم وخواتم وغيرها`. Aucun texte du corps n'a été transcrit/traduit.
- **Toukhi** — `Toukhi utilisation des lettres et guerisons .(1).pdf` : 36 pages. Pages 1 à 3 inspectées en image. La page 1 porte le titre `السر المكتوف في طب الحروف`. Les pages intérieures montrent du texte arabe ; auteur non certifié. Aucun passage du corps n'a été transcrit/traduit dans ce cycle.
- **Livre Solution 18572** — `Livre solution 18572.pdf` : 150 pages. Page de titre PDF 1 inspectée. Lecture candidate : `مجربات الديربي الكبير`, sous-titre `المسمى بفتح الملك المجيد المؤلف لنفع العبيد`, attribution `تأليف العلامة الشيخ أحمد الديربي`. Identification à confirmer par les pages liminaires ; corps non transcrit/traduit.
- **Jawshan al-Kabīr** — `Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf` : 566 pages. Pages PDF 6 à 10 inspectées sur images et texte extrait. La page 6 commence la première section `(1) For Success in Difficult Works`; page 7 poursuit les Noms ; page 8 poursuit la même section ; page 9 porte la formule de clôture ; page 10 commence la section 2. Aucun nouveau segment n'a été intégré pendant ce cycle.
- **Al-Burda / Al-Mudariyya / Al-Muhammadiyya** — `Al Bourda.docx` : lecture du document complet par l'index Library. L'extrait confirme le titre `الكواكب الدرية في مدح خير البرية المعروفة بـ البردة`, l'attribution à الإمام البوصيري, Al-Burda 161 vers plus 7 vers additionnels distincts, Al-Mudariyya 41 vers, Al-Muhammadiyya 16 vers. Les paragraphes RTL extraits présentent des glyphes/diacritiques déplacés ; les vers non comparés restent candidats.

## Registre et intégration

- `src/corpus.ts` : pagination Ajnass corrigée à 200 pages ; référence catalogue pointée vers le fichier sans suffixe.
- `src/asset/sourcePageRegister.json` : Ajnass marqué comme source reçue, 200 pages ; pages 1–3 enregistrées comme inspectées avec statuts prudents ; titre Toukhi et identification candidate du livre 18572 enregistrés.
- `src/asset/bookIntegrationStatus.json` : pagination et provenance Ajnass corrigées ; blocage reformulé comme transcription/traduction à faire, et non source manquante.
- `src/corpus.ts` : apostrophe ASCII non échappée dans la description Jawshan remplacée par une apostrophe typographique après diagnostic TypeScript.

## Tests et limites

La CI du commit antérieur `bf2eac73963a1623bccc6e7872ac8371d1074249` a échoué au contrôle TypeScript : `src/corpus.ts(41)`, chaîne interrompue par l'apostrophe de « d'être ». La correction est dans ce cycle, mais aucune exécution GitHub Actions n'a été associée aux commits de correction lors de la vérification. TypeScript, tests Abjad, export Android et Preview restent donc non confirmés.

Aucune page intérieure de Kitāb al-Ajnās, Toukhi ou Solution 18572 n'est déclarée transcrite/traduite. Aucun déploiement Production ni APK Release.


## Correctifs du cycle suivant

- Toukhi, image PDF page 1 : le titre lisible est `السر المكشوف في طب الحروف` ; l'ancienne lecture `المكتوف` est corrigée comme lecture candidate. Pages 2–4 inspectées ; les rubriques `كشف الرجال` et `حرف الألف` sont visibles page 2. Aucun passage de corps transcrit/traduit.
- Kitāb al-Ajnās : image page 4/200 inspectée ; introduction arabe visible mais non transcrite. Le fichier consulté comporte 200 pages physiques, ce qui contredit les 150 annoncées dans la demande ; conserver cette divergence au registre.
- CI run 47647240368 : `npm run typecheck` réussi ; `npm run test:engine` échoue sur `register.books.length`, valeur réelle 5 contre attente obsolète 4. Le script contient aussi des attentes périmées (`ajnass`/`toukhi` en source `required`, Jawshan limité à 42 pages) ; elles sont réalignées sur les registres actuels.
- Jawshan : le catalogue et l'indicateur lecteur sont étendus à la plage de contrôle 15–46, sans déclarer les pages complètes (validation toujours limitée aux extraits visibles).
