# Al-Mudariyya — vers 22 à 26 : collation source arabe et révision française

Date : 18 décembre 2026. Branche de travail créée depuis le HEAD vérifié 709fab023ebab013ec41991d047e60aab6c69217.

## Source et méthode
Source Library : `Al Bourda.docx`, section `القصيدة المضرية`, page rendue 8/10. Le fichier contient les 41 vers d'Al-Mudariyya. Comparaison caractère par caractère avec les clés déjà présentes dans `src/asset/arabicTranscriptions.ts` et contrôle de la traduction existante dans `src/asset/frenchTranslations.ts`. Aucun texte anglais n'a servi de source.

## Texte arabe et français

### 22
**Arabe (copie Library / dictionnaire concordants)**  
كما تحب وترضى سيدي وكما أمرتنا أن نصلي أنت مقتدر

**Français relu**  
« Selon ce que Tu aimes et agrées, mon Seigneur, et conformément à l'ordre que Tu nous as donné de prier ; Tu en as le pouvoir. »

### 23
**Arabe**  
مع السلام كما قد مر من عدد ربي وضاعفهما والفضل منتشر

**Français relu**  
« Et avec les salutations de paix, selon le nombre déjà évoqué ; Seigneur, multiplie ces deux dons, car Ta grâce est répandue. »

Note lexicale : `السلام` est rendu par « salutations de paix » pour ne pas le réduire sans preuve à la seule formule de salutation. Le pronom dual de `ضاعفهما` renvoie aux deux éléments mentionnés dans le contexte (prière et salutation) ; ce rattachement est plausible, mais reste à confirmer par un commentaire de l'auteur.

### 24
**Arabe**  
وكل ذلك مضروب بحقك في أنفاس خلقك إن قلوا وإن كثروا

**Français relu**  
« Et tout cela est multiplié par le droit qui T'est dû, au nombre des souffles de Tes créatures, qu'elles soient peu nombreuses ou nombreuses. »

Réserve : la construction `مضروب بحقك` est conservée littéralement. Le sens théologique et la portée de `بحقك` demandent le commentaire ; aucune paraphrase explicative n'est ajoutée.

### 25
**Arabe**  
يا رب واغفر لقاريها وسامعها والمسلمين جميعا أينما حضروا

**Français relu**  
« Seigneur, pardonne à celui qui la récite, à celui qui l'écoute et à tous les musulmans, où qu'ils se trouvent. »

### 26
**Arabe**  
ووالدينا وأهلينا وجيرتنا وكلنا سيدي للعفو مفتقر

**Français relu**  
« Pardonne aussi à nos parents, à nos familles et à nos voisins ; nous tous, mon Seigneur, avons besoin de Ton pardon. »

## Résultat de la collation
- Source : retrouvée, page rendue 8/10.
- Transcription arabe : 5/5 clés existantes comparées à la copie Library ; aucun nouveau vers ni aucune clé dupliquée.
- Traduction française : 5/5 relues directement depuis l'arabe. Une précision stylistique est proposée au vers 23 ; la traduction du vers 24 reste volontairement littérale et annotée.
- Comparaison : 5/5 source/dictionnaire concordants au niveau du texte non vocalisé. Les signes de vocalisation et la ponctuation ne sont pas entièrement portés par l'extraction du DOCX.
- Validation finale : 0/5 ; revue indépendante et contrôle visuel haute résolution non effectués.
- Intégration : les 5 clés étaient déjà présentes dans les dictionnaires et accessibles au lecteur Original/Français générique. Aucune modification de code n'a été nécessaire.
- Tests : non exécutés dans ce lot ; pas de nouvelle modification TypeScript.
- Preview : non déployée. APK : indisponible.

## Limites documentaires
Le DOCX Library s'achève après les poèmes et une invitation à poursuivre la transcription du commentaire. Il ne contient pas les pages 34–71 du commentaire complet d'al-Bājūrī annoncées dans son introduction. Il faut obtenir le PDF primaire du commentaire pour traiter de nouvelles notes sans recourir à des citations secondaires non vérifiées.
