import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ABJAD_MAGHREBI, calculateAbjad, DEFAULT_NORMALIZATION, ELEMENT_ICONS, type ElementName } from './src/abjad';
import { CORPUS } from './src/corpus';
import { CORPUS_PAGES } from './src/asset/corpusPages';
import { getFrenchTranslation } from './src/asset/frenchTranslations';
import { MUDARIYYA_001_016 } from './src/corpus/mudariyyaVerses001To016';
import { MUDARIYYA_017_041 } from './src/corpus/mudariyyaVerses017To041';
import { MUDARIYYA_039_041_LIBRARY } from './src/corpus/mudariyyaVerses039To041Library';
import { MUDARIYYA_039_044_EXTENDED } from './src/corpus/mudariyyaVerses039To044Extended';
import { BURDA_COMMENTARY_017_020 } from './src/corpus/burdaCommentary017To020';
import { loadHistory, saveHistory, type SavedCalculation } from './src/storage';

const GREEN = '#0D2A22';
const GOLD = '#B28A3A';
const CREAM = '#F7F3E8';
const CARD = '#FFFDF7';
const TEXT = '#1E2B26';

function Card({ children }: { children: React.ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}

function ElementRow({ name, value, total }: { name: ElementName; value: number; total: number }) {
  const pct = total ? Math.round((value / total) * 100) : 0;
  return (
    <View style={styles.elementRow}>
      <Text style={styles.elementName}>{ELEMENT_ICONS[name]} {name}</Text>
      <Text style={styles.elementValue}>{value} · {pct}%</Text>
    </View>
  );
}

function Header({ title, onBack }: { title: string; onBack?: () => void }) {
  return (
    <View style={styles.header}>
      {onBack ? <Pressable onPress={onBack} style={styles.back}><Text style={styles.backText}>‹</Text></Pressable> : <View style={{ width: 38 }} />}
      <Text style={styles.headerTitle}>{title}</Text>
      <View style={{ width: 38 }} />
    </View>
  );
}

function Calculator({ onSaved }: { onSaved: () => void }) {
  const [text, setText] = useState('');
  const [history, setHistory] = useState<SavedCalculation[]>([]);
  const [countShaddaAsDouble, setCountShaddaAsDouble] = useState(false);
  const [showReduction, setShowReduction] = useState(true);
  const normalization = { ...DEFAULT_NORMALIZATION, countShaddaAsDouble };
  const result = useMemo(() => calculateAbjad(text, normalization), [text, countShaddaAsDouble]);

  useEffect(() => { loadHistory().then(setHistory).catch(() => undefined); }, []);

  async function save() {
    if (!text.trim() || !result.total) {
      Alert.alert('Texte requis', 'Saisissez un texte arabe contenant des lettres du système maghrébin.');
      return;
    }
    const item: SavedCalculation = {
      id: Date.now().toString(), text, total: result.total, byElement: result.byElement, createdAt: new Date().toISOString()
    };
    const next = [item, ...history].slice(0, 100);
    setHistory(next);
    await saveHistory(next);
    onSaved();
    Alert.alert('Enregistré', 'Le calcul a été ajouté à l’historique.');
  }

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.eyebrow}>CALCUL MAGHRÉBIN</Text>
      <Text style={styles.pageTitle}>Poids Mystique</Text>
      <Text style={styles.subtitle}>Calcul transparent selon l’Abjad maghrébin officiel.</Text>
      <Card>
        <Text style={styles.label}>Texte arabe</Text>
        <TextInput value={text} onChangeText={setText} placeholder="اكتب هنا" placeholderTextColor="#A7A093" multiline textAlign="right" style={styles.input} />
        <View style={styles.totalBox}>
          <Text style={styles.smallLabel}>POIDS ABJAD</Text>
          <Text style={styles.total}>{result.total}</Text>
          <Text style={styles.normalized}>Normalisé : {result.normalized || '—'}</Text>
        </View>
        <View style={styles.optionRow}>
          <View style={styles.optionText}><Text style={styles.optionTitle}>Réduction numérique</Text><Text style={styles.muted}>Somme répétée des chiffres jusqu'à un chiffre</Text></View>
          <Switch value={showReduction} onValueChange={setShowReduction} trackColor={{ false: '#CFC8BA', true: '#6B9A85' }} thumbColor={showReduction ? GREEN : '#F7F3E8'} />
        </View>
        {showReduction && <View style={styles.resultLine}><Text style={styles.resultLabel}>Réduction du PM</Text><Text style={styles.resultValue}>{result.reduction} <Text style={styles.reductionSteps}>({result.reductionSteps.join(' → ')})</Text></Text></View>}
        <View style={styles.optionRow}>
          <View style={styles.optionText}><Text style={styles.optionTitle}>Compter la shadda deux fois</Text><Text style={styles.muted}>Double la valeur de la lettre portant la shadda</Text></View>
          <Switch value={countShaddaAsDouble} onValueChange={setCountShaddaAsDouble} trackColor={{ false: '#CFC8BA', true: '#6B9A85' }} thumbColor={countShaddaAsDouble ? GREEN : '#F7F3E8'} />
        </View>
        <Pressable onPress={save} style={styles.primary}><Text style={styles.primaryText}>Enregistrer le calcul</Text></Pressable>
      </Card>
      <Card>
        <Text style={styles.cardTitle}>Répartition élémentaire</Text>
        {(['Feu', 'Terre', 'Air', 'Eau'] as ElementName[]).map(e => <ElementRow key={e} name={e} value={result.byElement[e]} total={result.total} />)}
      </Card>
      <Card>
        <Text style={styles.cardTitle}>Détail lettre par lettre</Text>
        {result.letters.length === 0 ? <Text style={styles.muted}>Les lettres reconnues apparaîtront ici.</Text> : result.letters.map((x, i) => <Text key={`${x.letter}-${i}`} style={styles.letterLine}>{x.letter}  =  {x.value}  ·  {ELEMENT_ICONS[x.element]} {x.element}</Text>)}
        {result.ignored.length > 0 && <Text style={styles.muted}>Caractères ignorés : {Array.from(new Set(result.ignored)).join(' ')}</Text>}
      </Card>
    </ScrollView>
  );
}

function Corpus({ onBack }: { onBack: () => void }) {
  const [selected, setSelected] = useState(CORPUS[0].id);
  const book = CORPUS.find(b => b.id === selected)!;
  const [page, setPage] = useState(1);
  const [mudariyyaRecension, setMudariyyaRecension] = useState<'library41' | 'extended44'>('library41');
  const mudariyyaMaxVerse = mudariyyaRecension === 'library41' ? 41 : 44;
  const [viewMode, setViewMode] = useState<'original' | 'french'>('original');
  const pageImage = CORPUS_PAGES[selected]?.[page];
  const mudariyyaVerse = selected === 'mudariyya' ? (page <= 16 ? MUDARIYYA_001_016[page] : page <= 38 ? MUDARIYYA_017_041[page] : mudariyyaRecension === 'library41' ? MUDARIYYA_039_041_LIBRARY[page] : MUDARIYYA_039_044_EXTENDED[page]) : undefined;
  const burdaCommentary = selected === 'burda' ? BURDA_COMMENTARY_017_020[page as keyof typeof BURDA_COMMENTARY_017_020] : undefined;
  const french = selected === 'mudariyya' ? mudariyyaVerse?.french : selected === 'burda' ? burdaCommentary?.french : getFrenchTranslation(selected, page);
  const hasFrench = Boolean(french);

  useEffect(() => { setPage(selected === 'burda' ? 17 : 1); }, [selected]);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Header title="Corpus" onBack={onBack} />
      <View style={styles.bookTabs}>{CORPUS.map(b => <Pressable key={b.id} onPress={() => setSelected(b.id)} style={[styles.bookTab, selected === b.id && styles.bookTabActive]}><Text style={[styles.bookTabText, selected === b.id && styles.bookTabTextActive]}>{b.title}</Text></Pressable>)}</View>
      <Text style={styles.subtitle}>{book.subtitle}</Text>
      {selected === 'burda' ? <Text style={styles.muted}>Commentaire d’al-Bājūrī · notes 17–20 · pages imprimées 36–37</Text> : null}
      {selected === 'mudariyya' ? <View style={styles.modeSwitch}><Pressable onPress={() => { setMudariyyaRecension('library41'); setPage(1); }} style={[styles.modeButton, mudariyyaRecension === 'library41' && styles.modeButtonActive]}><Text style={[styles.modeButtonText, mudariyyaRecension === 'library41' && styles.modeButtonTextActive]}>Recension Library · 41 vers</Text></Pressable><Pressable onPress={() => { setMudariyyaRecension('extended44'); setPage(1); }} style={[styles.modeButton, mudariyyaRecension === 'extended44' && styles.modeButtonActive]}><Text style={[styles.modeButtonText, mudariyyaRecension === 'extended44' && styles.modeButtonTextActive]}>Recension étendue · 44 vers</Text></Pressable></View> : null}
      <Card>
        {selected === 'barhout' || selected === 'mudariyya' || selected === 'burda' ? <View style={styles.modeSwitch}><Pressable onPress={() => setViewMode('original')} style={[styles.modeButton, viewMode === 'original' && styles.modeButtonActive]}><Text style={[styles.modeButtonText, viewMode === 'original' && styles.modeButtonTextActive]}>Original</Text></Pressable><Pressable disabled={!hasFrench} onPress={() => setViewMode('french')} style={[styles.modeButton, viewMode === 'french' && styles.modeButtonActive, !hasFrench && styles.modeButtonDisabled]}><Text style={[styles.modeButtonText, viewMode === 'french' && styles.modeButtonTextActive]}>{hasFrench ? 'Français' : 'Français indisponible'}</Text></Pressable></View> : null}
        {(selected === 'barhout' || selected === 'mudariyya' || selected === 'burda') && viewMode === 'french' && french ? <View style={styles.frenchPage}><Text style={styles.translation}>{french}</Text></View> : selected === 'mudariyya' && viewMode === 'original' ? <View style={styles.frenchPage}><Text style={styles.arabicVerse}>{mudariyyaVerse?.arabic ?? 'Texte arabe non disponible.'}</Text></View> : selected === 'burda' && viewMode === 'original' ? <View style={styles.frenchPage}><Text style={styles.arabicVerse}>{burdaCommentary?.arabic ?? 'Commentaire arabe non disponible pour cette note.'}</Text></View> : pageImage ? <Image source={pageImage} style={styles.pageImage} resizeMode="contain" /> : <View style={styles.missingBook}><Text style={styles.missingBookTitle}>{book.available ? 'Page non disponible' : 'Document à intégrer'}</Text><Text style={styles.muted}>{book.source}</Text>{book.pages ? <Text style={styles.muted}>{book.pages} pages identifiées, en attente de transfert dans cette application.</Text> : null}</View>}
        {selected === 'mudariyya' && mudariyyaVerse?.editorialNote ? <Text style={styles.muted}>Note éditoriale : {mudariyyaVerse.editorialNote}</Text> : null}
        {selected === 'burda' && burdaCommentary?.editorialNote ? <Text style={styles.muted}>Note éditoriale : {burdaCommentary.editorialNote}</Text> : null}
        {book.available || selected === 'burda' ? <><View style={styles.pageNav}>
          <Pressable disabled={page <= (selected === 'burda' ? 17 : 1)} onPress={() => setPage(p => Math.max(selected === 'burda' ? 17 : 1, p - 1))} style={[styles.navButton, page <= 1 && styles.disabled]}><Text style={styles.navText}>‹</Text></Pressable>
          <Text style={styles.pageNumber}>{selected === 'mudariyya' ? 'Vers' : selected === 'burda' ? 'Note' : 'Page'} {page} / {selected === 'mudariyya' ? mudariyyaMaxVerse : selected === 'burda' ? 20 : book.pages}</Text>
          <Pressable disabled={page >= (selected === 'mudariyya' ? mudariyyaMaxVerse : selected === 'burda' ? 20 : (book.pages ?? 1))} onPress={() => setPage(p => Math.min(selected === 'mudariyya' ? mudariyyaMaxVerse : selected === 'burda' ? 20 : (book.pages ?? p), p + 1))} style={[styles.navButton, page >= (selected === 'mudariyya' ? mudariyyaMaxVerse : (book.pages ?? 1)) && styles.disabled]}><Text style={styles.navText}>›</Text></Pressable>
        </View>
        <TextInput value={String(page)} onChangeText={v => { const n = Number(v.replace(/\D/g, '')); if (n >= (selected === 'burda' ? 17 : 1) && n <= (selected === 'mudariyya' ? mudariyyaMaxVerse : selected === 'burda' ? 20 : (book.pages ?? 1))) setPage(n); }} keyboardType="number-pad" style={styles.pageInput} /></> : null}
      </Card>
      {selected !== 'barhout' && selected !== 'mudariyya' && selected !== 'burda' ? <Card>
        <Text style={styles.cardTitle}>Traduction française</Text>
        <Text style={styles.translation}>{french ?? 'Aucune traduction française vérifiée n’est embarquée pour cette page. Le texte source est conservé sans transcription ni traduction inventée.'}</Text>
      </Card> : <Text style={styles.muted}>{selected === 'mudariyya' ? 'Traduction française établie depuis le texte arabe. Le texte original reste consultable à tout moment.' : selected === 'burda' ? 'Traduction française du commentaire arabe d’al-Bājūrī. Le texte arabe original reste consultable.' : 'Traduction française du texte turc de l’édition fournie. Le document original reste consultable à tout moment.'}</Text>}
    </ScrollView>
  );
}

function Method({ onBack }: { onBack: () => void }) {
  const letters = Object.entries(ABJAD_MAGHREBI);
  return <ScrollView contentContainerStyle={styles.content}><Header title="Méthode" onBack={onBack} /><Card><Text style={styles.cardTitle}>Abjad maghrébin officiel</Text><Text style={styles.muted}>Aucune valeur orientale/mashriqi n’est utilisée.</Text><View style={styles.table}>{letters.map(([l, v]) => <View key={l} style={styles.cell}><Text style={styles.arabic}>{l}</Text><Text style={styles.cellValue}>{v}</Text></View>)}</View></Card><Card><Text style={styles.cardTitle}>Normalisation</Text><Text style={styles.muted}>Harakat supprimées par défaut. Variantes d’alif ramenées à ا. ة et ى restent distinctes par défaut.</Text></Card></ScrollView>;
}

function History({ onBack }: { onBack: () => void }) {
  const [items, setItems] = useState<SavedCalculation[]>([]);
  useEffect(() => { loadHistory().then(setItems).catch(() => undefined); }, []);
  return <ScrollView contentContainerStyle={styles.content}><Header title="Historique" onBack={onBack} />{items.length === 0 ? <Card><Text style={styles.muted}>Aucun calcul enregistré.</Text></Card> : items.map(item => <Card key={item.id}><Text style={styles.historyText} numberOfLines={2}>{item.text}</Text><Text style={styles.historyTotal}>{item.total}</Text><Text style={styles.muted}>{new Date(item.createdAt).toLocaleString()}</Text></Card>)}</ScrollView>;
}

export default function App() {
  const [screen, setScreen] = useState<'home' | 'corpus' | 'method' | 'history'>('home');
  return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><View style={styles.app}>
    {screen === 'home' && <Calculator onSaved={() => undefined} />}
    {screen === 'corpus' && <Corpus onBack={() => setScreen('home')} />}
    {screen === 'method' && <Method onBack={() => setScreen('home')} />}
    {screen === 'history' && <History onBack={() => setScreen('home')} />}
    <View style={styles.bottomNav}>
      <Nav active={screen === 'home'} label="Calcul" onPress={() => setScreen('home')} />
      <Nav active={screen === 'corpus'} label="Corpus" onPress={() => setScreen('corpus')} />
      <Nav active={screen === 'method'} label="Méthode" onPress={() => setScreen('method')} />
      <Nav active={screen === 'history'} label="Historique" onPress={() => setScreen('history')} />
    </View>
  </View></SafeAreaView>;
}

function Nav({ active, label, onPress }: { active: boolean; label: string; onPress: () => void }) {
  return <Pressable onPress={onPress} style={styles.navItem}><Text style={[styles.navLabel, active && styles.navLabelActive]}>{label}</Text></Pressable>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: CREAM },
  app: { flex: 1, backgroundColor: CREAM },
  content: { padding: 18, paddingBottom: 100 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  back: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#EAE4D5', alignItems: 'center', justifyContent: 'center' },
  backText: { fontSize: 30, color: GREEN, marginTop: -4 },
  headerTitle: { color: GREEN, fontSize: 20, fontWeight: '700' },
  eyebrow: { color: GOLD, fontSize: 11, letterSpacing: 2, fontWeight: '800', marginTop: 8 },
  pageTitle: { color: GREEN, fontSize: 34, fontWeight: '800', marginTop: 4 },
  subtitle: { color: '#6B7069', fontSize: 14, lineHeight: 21, marginBottom: 16 },
  card: { backgroundColor: CARD, borderRadius: 18, borderWidth: 1, borderColor: '#E8E0D0', padding: 16, marginBottom: 14, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 1 },
  label: { color: GREEN, fontSize: 13, fontWeight: '700', marginBottom: 8 },
  input: { minHeight: 110, borderWidth: 1, borderColor: '#DED5C4', borderRadius: 14, padding: 14, color: TEXT, fontSize: 26, backgroundColor: '#FFFEFA' },
  totalBox: { marginTop: 14, padding: 18, borderRadius: 14, backgroundColor: '#F1EBDD', alignItems: 'center' },
  smallLabel: { color: GOLD, fontSize: 11, fontWeight: '800', letterSpacing: 1.4 },
  total: { color: GREEN, fontSize: 42, fontWeight: '800', marginVertical: 2 },
  normalized: { color: '#77766F', fontSize: 12 },
  optionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#EEE7D9' },
  optionText: { flex: 1 },
  optionTitle: { color: GREEN, fontSize: 14, fontWeight: '700' },
  resultLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10 },
  resultLabel: { color: TEXT, fontWeight: '700' },
  resultValue: { color: GREEN, fontSize: 20, fontWeight: '800' },
  reductionSteps: { color: '#77766F', fontSize: 12, fontWeight: '400' },
  primary: { marginTop: 14, backgroundColor: GREEN, borderRadius: 13, paddingVertical: 14, alignItems: 'center' },
  primaryText: { color: '#FFFDF7', fontWeight: '800' },
  cardTitle: { color: GREEN, fontSize: 17, fontWeight: '800', marginBottom: 12 },
  elementRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#EEE7D9' },
  elementName: { color: TEXT, fontSize: 15, fontWeight: '600' },
  elementValue: { color: GREEN, fontWeight: '800' },
  letterLine: { color: TEXT, fontSize: 17, paddingVertical: 5, textAlign: 'right' },
  muted: { color: '#77766F', lineHeight: 20 },
  bookTabs: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  bookTab: { flexGrow: 1, flexBasis: '47%', paddingHorizontal: 8, paddingVertical: 11, borderRadius: 12, borderWidth: 1, borderColor: '#D9D0BF', alignItems: 'center' },
  bookTabActive: { backgroundColor: GREEN, borderColor: GREEN },
  bookTabText: { color: GREEN, fontWeight: '700', fontSize: 12 },
  bookTabTextActive: { color: '#FFFDF7' },
  modeSwitch: { flexDirection: 'row', backgroundColor: '#F0ECE3', borderRadius: 12, padding: 4, marginBottom: 12, gap: 6 },
  modeButton: { flex: 1, paddingVertical: 10, borderRadius: 9, alignItems: 'center' },
  modeButtonActive: { backgroundColor: GREEN },
  modeButtonDisabled: { opacity: 0.45 },
  modeButtonText: { color: GREEN, fontWeight: '800', fontSize: 13 },
  modeButtonTextActive: { color: '#FFFDF7' },
  frenchPage: { minHeight: 300, padding: 16, backgroundColor: '#F0ECE3', borderRadius: 12, justifyContent: 'center' },
  pageImage: { width: '100%', height: 560, backgroundColor: '#F0ECE3' },
  missingBook: { minHeight: 250, padding: 22, backgroundColor: '#F0ECE3', borderRadius: 12, justifyContent: 'center', gap: 12 },
  missingBookTitle: { color: GREEN, fontSize: 18, fontWeight: '800' },
  pageNav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },
  navButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: GREEN, alignItems: 'center', justifyContent: 'center' },
  navText: { color: '#FFFDF7', fontSize: 28, marginTop: -3 },
  pageNumber: { color: GREEN, fontWeight: '800' },
  pageInput: { alignSelf: 'center', marginTop: 10, width: 70, borderWidth: 1, borderColor: '#D9D0BF', borderRadius: 10, padding: 8, textAlign: 'center', color: GREEN },
  disabled: { opacity: 0.3 },
  translation: { color: TEXT, lineHeight: 23, fontSize: 15 },
  table: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 },
  cell: { width: '16.66%', borderWidth: 0.5, borderColor: '#E2D9C9', paddingVertical: 8, alignItems: 'center' },
  arabic: { fontSize: 22, color: GREEN },
  arabicVerse: { fontSize: 23, lineHeight: 42, color: GREEN, textAlign: 'right', writingDirection: 'rtl' },
  cellValue: { color: '#6F6D64', fontSize: 11 },
  historyText: { fontSize: 20, color: TEXT, textAlign: 'right' },
  historyTotal: { color: GREEN, fontSize: 28, fontWeight: '800', marginTop: 6 },
  bottomNav: { position: 'absolute', left: 12, right: 12, bottom: 12, height: 64, backgroundColor: GREEN, borderRadius: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingHorizontal: 4 },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center', height: 56 },
  navLabel: { color: '#D5D0C3', fontSize: 11, fontWeight: '700' },
  navLabelActive: { color: '#F2D68D' }
});
