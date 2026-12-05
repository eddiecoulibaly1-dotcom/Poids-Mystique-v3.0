import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';

// Compile et exécute le véritable src/abjad.ts : aucune copie du moteur ici.
const source = await readFile(new URL('../src/abjad.ts', import.meta.url), 'utf8');
const compiled = ts.transpile(source, {
  module: ts.ModuleKind.CommonJS,
  target: ts.ScriptTarget.ES2020,
  strict: true
});
const exports = {};
vm.runInNewContext(compiled, { exports, module: { exports } });
const engine = exports;

const base = engine.calculateAbjad('محمد');
assert.equal(base.total, 92);
assert.deepEqual({ ...base.byElement }, { Feu: 80, Terre: 0, Air: 0, Eau: 12 });
assert.equal(base.letters.length, 4);

const withShadda = engine.calculateAbjad('مُحَمَّد', {
  ...engine.DEFAULT_NORMALIZATION,
  countShaddaAsDouble: true
});
assert.equal(withShadda.total, 132);
assert.equal(withShadda.byElement.Feu, 120);
assert.equal(withShadda.letters.length, 5);

const withoutShadda = engine.calculateAbjad('مُحَمَّد');
assert.equal(withoutShadda.total, 92);

const alifVariants = engine.calculateAbjad('أإآٱ');
assert.equal(alifVariants.total, 4);
assert.equal(alifVariants.normalized, 'اااا');

const distinctEndings = engine.calculateAbjad('ةى');
assert.equal(distinctEndings.total, 0);
assert.deepEqual([...distinctEndings.ignored], ['ة', 'ى']);

const normalizedEndings = engine.calculateAbjad('ةى', {
  ...engine.DEFAULT_NORMALIZATION,
  taMarbutaToHa: true,
  alifMaqsuraToYa: true
});
assert.equal(normalizedEndings.total, 15);

console.log('OK — tests exécutés sur src/abjad.ts');
console.log('محمد = 92 ; shadda activée = 132 ; variantes alif = 4 ; finales normalisées = 15');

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
console.log('OK — registre des quatre ouvrages : sources, vers annoncés et blocages vérifiés');

const jawshan = register.books.find(book => book.id === 'jawshan');
assert.equal(jawshan.sourceStatus, 'received_candidate');
assert.equal(jawshan.pages, 566);
assert.equal(jawshan.arabic, 'page_6_first_invocation_transcribed');
assert.equal(jawshan.validation, 'partial_only');
const arabicSource = await readFile(new URL('../src/asset/arabicTranscriptions.ts', import.meta.url), 'utf8');
assert.match(arabicSource, /اللَّهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ يَا اللَّهُ/);
const frenchSource = await readFile(new URL('../src/asset/frenchTranslations.ts', import.meta.url), 'utf8');
assert.match(frenchSource, /Ô Allah, je T’implore par Ton nom/);
console.log('OK — Jawshan : source 566 pages et extrait arabe/français page 6 présents');

const pageRegister = JSON.parse(await readFile(new URL('../src/asset/sourcePageRegister.json', import.meta.url), 'utf8'));
const jawshanPage6 = pageRegister.books.find(book => book.id === 'jawshan').pages.find(page => page.pdfPage === 6);
assert.equal(jawshanPage6.arabic, 'excerpt_transcribed');
assert.equal(jawshanPage6.french, 'excerpt_translated');
assert.equal(jawshanPage6.validation, 'partial_only');
assert.equal(pageRegister.books.find(book => book.id === 'ajnass').pages.length, 0);
assert.equal(pageRegister.books.find(book => book.id === 'toukhi').pages.length, 0);
console.log('OK — registre page/part/langue : aucune validation implicite des pages non traitées');
