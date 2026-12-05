import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';

// Compile et exécute le véritable moteur Abjad.
const source = await readFile(new URL('../src/abjad.ts', import.meta.url), 'utf8');
const compiled = ts.transpile(source, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, strict: true });
const exports = {};
vm.runInNewContext(compiled, { exports, module: { exports } });
const engine = exports;
const base = engine.calculateAbjad('محمد');
assert.equal(base.total, 92);
assert.deepEqual({ ...base.byElement }, { Feu: 80, Terre: 0, Air: 0, Eau: 12 });
assert.equal(base.letters.length, 4);
const withShadda = engine.calculateAbjad('مُحَمَّد', { ...engine.DEFAULT_NORMALIZATION, countShaddaAsDouble: true });
assert.equal(withShadda.total, 132);
assert.equal(withShadda.byElement.Feu, 120);
assert.equal(withShadda.letters.length, 5);
assert.equal(engine.calculateAbjad('مُحَمَّد').total, 92);
const alifVariants = engine.calculateAbjad('أإآٱ');
assert.equal(alifVariants.total, 4);
assert.equal(alifVariants.normalized, 'اااا');
const distinctEndings = engine.calculateAbjad('ةى');
assert.equal(distinctEndings.total, 0);
assert.deepEqual([...distinctEndings.ignored], ['ة', 'ى']);
const normalizedEndings = engine.calculateAbjad('ةى', { ...engine.DEFAULT_NORMALIZATION, taMarbutaToHa: true, alifMaqsuraToYa: true });
assert.equal(normalizedEndings.total, 15);
console.log('OK — moteur Abjad');

const register = JSON.parse(await readFile(new URL('../src/asset/bookIntegrationStatus.json', import.meta.url), 'utf8'));
assert.equal(register.books.length, 4);
const burda = register.books.find(book => book.id === 'burda');
assert.deepEqual(burda.parts.map(part => part.expectedVerses), [161, 41, 16]);
assert.ok(burda.parts.every(part => part.french === 'not_started' && part.validation === 'not_validated'));
for (const id of ['ajnass', 'toukhi']) {
  const book = register.books.find(item => item.id === id);
  assert.equal(book.sourceStatus, 'required');
  assert.equal(book.source, null);
  assert.equal(book.french, 'blocked');
  assert.equal(book.validation, 'not_validated');
}
console.log('OK — registre des quatre ouvrages et sources manquantes');

const jawshan = register.books.find(book => book.id === 'jawshan');
assert.equal(jawshan.sourceStatus, 'received_candidate');
assert.equal(jawshan.pages, 566);
assert.equal(jawshan.arabic, 'pages_6_to_10_excerpt_transcribed');
assert.equal(jawshan.french, 'pages_6_to_10_excerpt_translated');
assert.equal(jawshan.validation, 'partial_only');
const arabicSource = await readFile(new URL('../src/asset/arabicTranscriptions.ts', import.meta.url), 'utf8');
const frenchSource = await readFile(new URL('../src/asset/frenchTranslations.ts', import.meta.url), 'utf8');
for (const [page, arabic] of [
  [6, 'اللَّهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ يَا اللَّهُ'],
  [7, 'يَا رَحْمَٰنُ يَا رَحِيمُ يَا كَرِيمُ يَا مُقِيمُ'],
  [8, 'يَا عَظِيمُ يَا قَدِيمُ يَا عَلِيمُ يَا حَلِيمُ يَا حَكِيمُ'],
  [9, 'سُبْحَانَكَ يَا لَا إِلَٰهَ إِلَّا أَنْتَ الْغَوْثَ الْغَوْثَ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ'],
  [10, 'يَا سَيِّدَ السَّادَاتِ يَا مُجِيبَ الدَّعَوَاتِ'],
  [11, 'يَا رَافِعَ الدَّرَجَاتِ يَا وَلِيَّ الْحَسَنَاتِ'],
  [12, 'يَا غَافِرَ الْخَطِيئَاتِ يَا مُعْطِيَ الْمَسْأَلَاتِ']
]) {
  assert.ok(arabicSource.includes(arabic), `Arabic transcription missing on PDF page ${page}`);
}
for (const phrase of ['Ô Allah, je T’implore', 'Ô Tout-Miséricordieux', 'Ô Très-Grand', 'Délivre-nous du Feu', 'Maître des maîtres', 'élève les degrés', 'Pardonneur des fautes']) {
  assert.ok(frenchSource.includes(phrase), `French translation missing: ${phrase}`);
}
console.log('OK — Jawshan : transcriptions arabes et traductions françaises pages 6–12');

const pageRegister = JSON.parse(await readFile(new URL('../src/asset/sourcePageRegister.json', import.meta.url), 'utf8'));
const jawshanPages = pageRegister.books.find(book => book.id === 'jawshan').pages;
assert.deepEqual(jawshanPages.filter(p => p.pdfPage >= 6 && p.pdfPage <= 12).map(p => p.pdfPage), [6, 7, 8, 9, 10, 11, 12]);
assert.ok(jawshanPages.filter(p => p.pdfPage >= 6 && p.pdfPage <= 10).every(p => p.arabic === 'transcribed_excerpt' && p.french === 'translated_excerpt' && p.validation === 'partial_only'));
assert.equal(pageRegister.books.find(book => book.id === 'ajnass').pages.length, 0);
assert.equal(pageRegister.books.find(book => book.id === 'toukhi').pages.length, 0);
console.log('OK — registre page/langue : Jawshan 6–10 partiel, aucune validation fictive');
