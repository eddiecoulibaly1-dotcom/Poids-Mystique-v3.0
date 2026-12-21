/**
 * Kitāb al-Ajnās — pages PDF 57–58 de la copie de 150 pages.
 * Transcription relue sur rendus 300 dpi. Les formules et diagrammes
 * dont les signes ne sont pas sûrs sont explicitement signalés.
 */
export type AjnasPage = { arabic: string; french: string; notes: string[] };

export const AJNAS_PAGES: Record<number, AjnasPage> = {
  57: {
    arabic: `الواحد القهار الأحد الفرد الصمد الملك القدوس السلام المؤمن
المهيمن العزيز الجبار المتكبر، له الحمد والثناء، لا إله إلا هو الحي القيوم.
أجبني يا عناييل الملك بحق هذه الأسماء الكرام: حجج مصرون طمهيرة هديج ميكلاح.
أجبني يا عناييل الملك.

الكلام على الترابية الأرضية

تقول: نكتا نكتا أومها نكتا وبحق الله وبعز عز الله وبعظمة الله
وبجلال الله وبسلطان سلطان الله العجل يا الله العجل يا زوبعة اباطل شمايل
كفلوس إن الذين يحادون الله ورسوله أولئك في الأذلين جهرش طش
مشور يا سمح دعون شطون بعليل فيوع مركيايل شلفيف شلفتها أجب
يا زوبعة الداع بجمهور ولاهور اتى بيه بيه.
[تتابع ألفاظ العزيمة من «جهرش طش» إلى نهاية الفقرة غير محقق حرفًا بحرف.]

صفة خاتم زوبعة

وما ينقش فيه، يصنع بعون الله تعالى خاتم من فضة بيضاء نقية
يوم الجمعة وفي شرفها، ثم ينقشه ويرفعه بعد النقش، وتغسله بعد
ذلك بماء ورد وتبخره بعود وبند، وتجعله في كيس حرير أخضر، ثم
تتأهب له في الوقوف، وتنجم الخاتم على حسب تنجيم الخواتم إن
شاء الله تعالى وهو المستعان، وتنقش هذه الأسماء في الحلقة تباع
الفص: [أسماء ورموز غير مقروءة بالكامل في الصورة].

يوم السبت كسفيائيل

له من الملائكة كسفيائيل الملك، وهو ملك علوي وفلكه السابع
وهو المعان على جميع الأفلاك. له من الملائكة الروحانية ما لا
يحصي عددهم إلا الله تعالى، يتصرفون في كل شيء من أعمال البر.`,
    french: `L’Unique, le Dominateur, le Seul, l’Absolu, le Roi, le Très-Saint, la Paix, Celui qui accorde la sécurité, le Protecteur, le Tout-Puissant, le Contraignant, le Suprême. À Lui la louange et les éloges. Il n’est de dieu que Lui, le Vivant, Celui qui subsiste par Lui-même. « Réponds-moi, ô roi ʿAnāyīl, par le droit de ces nobles noms : Ḥujjaj, Miṣrūn, Ṭamhīra, Hudayj, Mīklaḥ. Réponds-moi, ô roi ʿAnāyīl. » Les graphies de ces noms propres ou formules sont incertaines.

**Paroles relatives à l’élément terrestre.** Le texte prescrit de réciter une formule commençant par « Naktā, naktā, umhā naktā », puis invoque le droit de Dieu, Sa puissance, Sa majesté, Sa gloire et Son autorité. Il contient ensuite une série de noms ou de syllabes incantatoires, ainsi qu’une citation coranique : « Ceux qui s’opposent à Dieu et à Son messager seront parmi les plus humiliés » (sens de Coran 58:20). La suite de la formule, depuis « جهرش طش » jusqu’à la fin du paragraphe, est conservée en arabe mais n’est pas traduite mot à mot, car sa segmentation et plusieurs graphies ne sont pas suffisamment sûres.

**Description de l’anneau de Zawbaʿa.** Pour sa gravure, le texte indique de fabriquer, avec l’aide de Dieu, un anneau en argent blanc pur, le vendredi et durant une période astrologique favorable ; de le graver, puis de le retirer après la gravure ; de le laver ensuite à l’eau de rose, de le parfumer par fumigation avec du bois d’aloès et du benjoin, et de le placer dans une bourse de soie verte. Il indique de choisir le moment selon le calcul astrologique des anneaux. La formule à graver dans le chaton ou autour de la pierre est partiellement illisible sur l’image : elle n’est pas reconstituée.

**Le samedi — Kasfiyāʾīl.** Le passage mentionne parmi les anges le roi Kasfiyāʾīl. Il est présenté comme un ange céleste dont la sphère est la septième et qui assiste l’ensemble des sphères. Il lui est attribué un nombre d’anges spirituels que Dieu seul peut dénombrer ; ceux-ci interviennent, selon le texte, dans toutes les œuvres de bien.`,
    notes: [
      "Les graphies عناييل، حجج، مصرون، طمهيرة، هديج et ميكلاح sont conservées comme lues ; noms/formules non identifiés.",
      "La formule terrestre contient des séquences dont la segmentation reste incertaine ; la transcription ne vaut pas validation philologique.",
      "Les signes gravés près du chaton sont trop ambigus pour une transcription fiable."
    ]
  },
  58: {
    arabic: `وهذه صفة خاتم كسفيائيل:

[رسم الخاتم: جدول داخل إطار، يضم أربعة أسطر من حروف وأعداد ورموز؛ تعذرت قراءة جميع علاماته قراءة موثوقة.]

وهو أنك تصنع خاتما من سبج أسود أو من عقيق مصبوغ
أسود، تكتب فيه بالذهب أو بالفضة، وتنجمّه على حسب تنجيم
الخواتم، ويكون ذلك في ساعة زحل يوم السبت أول ساعة، وأول
جمعة في الشهر العربي ورحل في شرفه إن أمكن، وإلا في طالع
الميزان. وهذه صفة ما تكتب بدائرة الخاتم هذه الأسماء: جرهشل
رهال باطلا سكطهريح برهويح اهيا اهيا نطركيوان كيوان.

وفي الدائرة الثالثة هذه:
سطلميج ملسيا عطليها مساديج ملسيا عطليها ملها شفيعا تطوعايا
معشر الأرهاط الوحا كسفيائيل الملك.
[الرسم الدائري الداخلي يحوي حروفًا/أسماء غير واضحة تمامًا؛ لم تُستكمل قراءته بالتخمين.]`,
    french: `**Voici la description du sceau de Kasfiyāʾīl.** Le fac-similé présente un diagramme rectangulaire contenant quatre lignes de lettres, de nombres et de signes. Tous ses caractères ne peuvent pas être distingués avec assez de certitude ; le diagramme est donc signalé, sans reconstitution.

Le texte indique de fabriquer un anneau en obsidienne noire ou en agate teinte en noir, puis d’y écrire en or ou en argent. Il demande de choisir le moment selon le calcul astrologique des anneaux : à l’heure de Saturne, le samedi, à la première heure. La phrase suivante mentionne également le premier vendredi du mois arabe et une condition astrologique dont la lecture « ورحل في شرفه » demeure incertaine ; le texte ajoute « si cela est possible, sinon sous l’ascendant de la Balance ».

Le texte donne ensuite, à inscrire dans le cercle de l’anneau, les noms/formules suivants : « Jarhašal, Rahāl, Bāṭilā, Sakaṭahūrij, Barhūwij, Ahyā Ahyā, Naṭarkiywān, Kiywān ». Ces translittérations sont provisoires : il s’agit de graphies ésotériques, non de mots arabes dont le sens serait établi.

**Dans le troisième cercle**, la série est transcrite : « Saṭlamīj, Malsiyā, ʿAṭlayhā, Masādīj, Malsiyā, ʿAṭlayhā, Malhā, Shafīʿā, Taṭawʿāyā, maʿshar al-arhāṭ, al-waḥā, Kasfiyāʾīl al-malik ». Les formes sont conservées phonétiquement et ne sont pas interprétées. Les caractères du diagramme circulaire lui-même restent partiellement illisibles.`,
    notes: [
      "Le tableau du sceau n’est pas entièrement lisible ; aucun nombre ou glyphe manquant n’a été inventé.",
      "La séquence « ورحل في شرفه » est incertaine et doit être confrontée à un autre exemplaire.",
      "Les noms/formules du cercle sont translittérés provisoirement, sans étymologie ni signification supposée."
    ]
  }
};

export function getAjnasPage(page: number): AjnasPage | undefined {
  return AJNAS_PAGES[page];
}
