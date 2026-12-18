# Al-Burda — continuation du commentaire d’al-Bājūrī, note 52 (vers 53–54)

Date : 18 décembre 2026  
Branche : `dev/bajuri-note-052-sun-commentary-continuation-2026-12-18-0749`

## Audit et correction de numérotation

Le module antérieur conservait le numéro 52 du témoin *Al-ʿUmda* comme numéro du vers. Dans la séquence de la qasida transcrite dans `Al Bourda.docx`, le vers commençant par `وكل آي أتى الرسل الكرام بها` est le vers 53, suivi du vers 54 `فإنه شمس فضل هم كواكبها`.

Le numéro de note 52 est conservé comme numéro du témoin secondaire; les vers canoniques associés sont désormais 53 et 54. Cette distinction est inscrite dans le module et le registre.

## Source de la continuation

Le témoin *Al-Zahra fī radd ghulūw al-Burda*, pages imprimées 129–130, cite explicitement al-Bājūrī au sujet du vers « فإنه شمس فضل هم كواكبها ». Le passage se trouve dans la section d'analyse de la qasida; la référence bibliographique donnée dans le document renvoie à la glose d'al-Bājūrī, *Ḥāshiyat al-Bājūrī maʿa Sharḥ al-Azharī*, pages 32–33.

- [Al-Zahra — PDF, témoin secondaire](https://www.alhesn.net/upload/الزهرة_في_رد_غلو_البردة.pdf)
- [Nafahāt al-Azhār, vol. 12, p. 201 — premier extrait déjà intégré](https://najafdesertlibrary.com/book/نفحات-الأزهار/v/12/p/201)
- [PDF primaire répertorié : Bajuri_Sharh-alBurda_2.pdf](https://data.nur.nu/Kutub/Arabic/Busiri_Burda_text-collection/Bajuri_Sharh-alBurda_2.pdf)

La page exacte du PDF primaire n'a pas été établie. Les extraits ci-dessous restent donc des citations attribuées par des témoins secondaires, et non une transcription primaire.

## Transcription arabe de la continuation

قال الباجوري في قوله: فإنه شمس: «فضل هذا البيت تعليل للبيت قبله، والمعنى على التشبيه أي: فإنه كالشمس في الفضل، وقوله: هم كواكبها، ووجه التشبيه فيهما: أن الشمس جرم مضيء بذاته والكواكب أجرام غير مضيئة بذاتها، لكنها صقيلة تقبل الضوء، فإذا كانت الشمس تحت الأرض فاض نورها من جوانبها فيطلب الصعود؛ لأن النور يغلب مركز العلو فيصادق أجرام الكواكب الصقيلة المقابلة له، فيترسم فيها فتضيء في الظلمات وتظهر أنوار الشمس فيها للناس من غير أن ينقص من نور الشمس شيء، فنوره صلى الله عليه وسلم لذاته وسائر الأنبياء ممتد من نوره من غير أن ينقص من نوره شيء، فيظهرون ذلك النور في الكفر الشبيه بالظلام؛ فلذلك قال المصنف: يظهرن أنوارها للناس في الظلم». ثم قال الباجوري في معنى تتمة البيت: «وكما أن الشمس إذا بدت لم يبق أثر الكواكب، فكذلك شريعته صلى الله عليه وسلم لما بدت نسخت غيرها من سائر الشرائع»، وأشار إلى صيغة وردت في بعض النسخ: «حتى إذا طلعت في الأفق عم هداها العالمين وأخبت سائر الأمم».

## Traduction française de travail

Al-Bājūrī dit au sujet de l’expression « car il est le soleil » : « Le propos de ce vers justifie le vers précédent. Le sens repose sur une comparaison : il est semblable au soleil par son excellence. Quant à l’expression “ils sont ses astres”, le point commun de la comparaison est que le soleil est un corps lumineux par lui-même, tandis que les astres sont des corps qui ne brillent pas par eux-mêmes, mais qui sont polis et reçoivent la lumière. Lorsque le soleil se trouve sous la terre, sa lumière se répand de tous côtés et tend à s’élever ; car la lumière domine la région supérieure, rencontre les corps polis des astres qui lui font face et s’y imprime. Ceux-ci s’illuminent alors dans les ténèbres et font apparaître aux hommes les lumières du soleil, sans que rien soit retranché à la lumière du soleil. Ainsi, sa lumière ﷺ est propre à lui-même, tandis que celle des autres prophètes procède de sa lumière sans que rien soit retranché à celle-ci ; ils font apparaître cette lumière dans les ténèbres de l’incroyance. C’est pourquoi l’auteur dit : “Ils font apparaître ses lumières aux hommes dans les ténèbres.” »

Le commentateur poursuit la comparaison : de même que, lorsque le soleil apparaît, la trace des astres ne subsiste plus, de même sa Loi, lorsqu’elle s’est manifestée, a abrogé les autres lois. Il signale une formulation présente dans certaines copies : « Jusqu’à ce que, lorsqu’elle se leva à l’horizon, sa guidance enveloppa les mondes et que toutes les nations s’y soumirent. »

La dernière formulation est une variante rapportée par le témoin; elle n'est pas ajoutée au texte principal de la qasida.

## Intégration et statuts

- Source : deux témoins secondaires arabes; la continuation est explicitement attribuée à al-Bājūrī dans *Al-Zahra*.
- Transcription arabe : continuation ajoutée au module; pas de transcription primaire certifiée.
- Traduction française : traduction suivie depuis l'arabe, avec conservation de la variante manuscrite.
- Comparaison : vers 53–54 de la séquence Library alignés avec le numéro 52 d'*Al-ʿUmda*; fac-similé primaire non consulté.
- Validation : en attente du PDF primaire et d'une relecture indépendante.
- Intégration : module `bajuriCommentary052.ts` et carte Original/Français de `App.tsx` mis à jour.
- Tests : assertions ajoutées à `scripts/test-engine.mjs`; résultat CI à confirmer.

## Résultat CI et livraison

- TypeScript `tsc --noEmit` : **réussi**.
- Tests moteur `npm run test:engine` : **réussis après correction de l'import `readFile`** dans le script de test.
- Export JavaScript Android `npx expo export --platform android` : **réussi**.
- EAS Preview : **échec avant lancement du build**. Le compte Expo a épuisé son quota mensuel de builds Android du forfait Free; la réinitialisation est annoncée pour le **1er janvier 2027**.
- Téléchargement APK et vérification SHA/intégrité : **ignorés**, aucun APK n'a été produit.
- APK de test : **indisponible**. Aucune Release APK signée ou publiée.
- RTL, navigation, sélecteur et régression visuelle sur appareil : non exécutés.

Le texte reste intégré au lecteur Original/Français, mais la validation finale de la glose demeure en attente du fac-similé primaire.
