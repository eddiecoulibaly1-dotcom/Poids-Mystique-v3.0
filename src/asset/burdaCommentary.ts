/**
 * Collation de la glose abrégée attribuée à Ibrahim al-Bajuri.
 * Source : مختصر شرح الشيخ إبراهيم الباجوري على البردة,
 * édition numérisée, pages imprimées 46–48.
 *
 * Les clés 61–70 sont les clés internes du lecteur. Elles correspondent
 * aux vers 60–69 dans la numérotation imprimée de cette édition.
 */
export type BurdaCommentaryEntry = {
  sourceVerse: number;
  arabic: string;
  french: string;
  uncertainty?: string;
};

export const BURDA_COMMENTARY_061_073: Record<number, BurdaCommentaryEntry> = {
  61: {
    sourceVerse: 60,
    arabic: "تفرس فيه الفرس: أي ظهر لهم بطريق الفراسة بكسر الفاء، وهي قوة يدرك بها الإنسان المعاني اللطيفة بسبب المخايل الظاهرة. والفرس: بضم الفاء والراء أهل مملكة فارس، وكانوا يتجسسون بعبدان النار بعد رفع كتابهم حين بدلوه، وإنما سموا فرساً لأنه ولد لأبيهم بضعة عشر رجلاً، كل منهم شجاع فارس، فسموا الفرس لذلك. وقوله: «أنهموا» بالإشباع، وقوله: «قد أنذروا» أي أعلموا بالبناء للمجهول، وقوله: «بحلول البؤس والنقم» أي بنزول البؤس والغم بهم، والبؤس هو الشدة المؤثرة في القلب الهم والحزن، والغم جمع غمة وهي العقبة.",
    french: "« Les Perses pressentirent » : cela signifie que la chose leur apparut par la firāsa — la perception intuitive —, faculté par laquelle l’être humain saisit des significations subtiles à partir de signes apparents. « Les Perses » désigne les habitants du royaume de Perse. Le commentaire donne ensuite une explication étymologique traditionnelle de leur nom et évoque leur culte du feu ; la lecture OCR de l’expression correspondante est incertaine (« بعبدان النار »). Dans le vers, « ils furent avertis » est une tournure passive : ils furent informés de l’arrivée de la détresse et des châtiments. Le terme البؤس désigne une épreuve pénible qui affecte le cœur de souci et de tristesse ; النقم précise l’idée de calamités et de sanctions.",
    uncertainty: "La séquence OCR « بعبدان النار » et la vocalisation de « أنهموا » doivent être contrôlées sur l’image imprimée. L’explication étymologique est rapportée comme une explication du commentateur, non comme un fait linguistique établi."
  },
  62: {
    sourceVerse: 61,
    arabic: "أي وبات في ليلة ولادته ﷺ إيوان كسرى إلخ، والإيوان: بناء يبنى طولاً غير مسدود الوجه، يعده الملك لجلوسه فيه لتدبير ملكه. وكسري بكسر الكاف: لقب لكل من ملك الفرس، وقوله: «وهو متصدع» أي والحال أنه متصدع شقاقاً شاقاً أشرف به على الهدم، ومع انصداعه سقط منه أربع عشرة شرفة من شرفاته، وكانت اثنتين وعشرين. وقوله: «كشمل أصحاب كسرى» بفتح الشين أي حالهم، وقوله «غير ملتئم» خبر بات.",
    french: "Le commentateur précise que cela se produisit durant la nuit de la naissance du Prophète ﷺ. L’īwān est une construction élevée, ouverte sur une face, que le roi aménage pour s’y asseoir et administrer son royaume. Kisrā, avec kasra sur le kāf, est le titre porté par les souverains perses. « Alors qu’il était fissuré » signifie que le palais était profondément lézardé, au point de menacer ruine. Quatorze de ses vingt-deux créneaux seraient tombés. Dans « comme l’unité des compagnons de Kisrā », le mot شمل désigne leur état collectif ; « non réunie » en décrit la désunion."
  },
  63: {
    sourceVerse: 62,
    arabic: "النار: هي نار الفرس التي كانوا يعبدونها، ولم تخمد قبل تلك الليلة بألف عام. والأنفاس: جمع نفس بفتح الفاء، والمراد به هنا لهب النار، وقوله: «من أسف» أي من أجل أسف أي شدة الحزن، «عليه»: يجوز بعض الشارحين أن يكون راجعاً إلى النبي ﷺ. وقوله: «والنهر ساهي العين»: المراد بالنهر: نهر الفرات، والمراد بكونه ساهي العين أنه ساكن العين التي هي مادته عن الجري، ويحتمل أن في الكلام استعارة بالكناية، فيكون قد شبه النهر بإنسان ساهي العين. وقوله: «من سدم» أي من أجل سدم، فمن للتعليل، والسدم بفتح السين والدال: الحزن.",
    french: "Le feu est celui des Perses, qu’ils adoraient ; selon le commentaire, il ne s’était pas éteint depuis mille ans avant cette nuit. Le mot الأنفاس est le pluriel de نفس et désigne ici les flammes. « Par chagrin » signifie : à cause d’une tristesse intense. Certains commentateurs rattachent le pronom de « pour lui » au Prophète ﷺ. Quant au fleuve, il s’agit de l’Euphrate. L’expression « l’œil distrait » décrit l’immobilité de sa source, c’est-à-dire de ce qui alimente son cours ; elle peut aussi être comprise comme une métaphore qui personnifie le fleuve en être humain accablé. سدم signifie tristesse et chagrin.",
    uncertainty: "Le référent exact du pronom « عليه » est présenté comme discuté par les commentateurs ; le français conserve cette alternative."
  },
  64: {
    sourceVerse: 63,
    arabic: "قوله: «وساء ساوة» إلخ أي وساء أهل ساوة إلخ، وساوة اسم لمدينة من مدن الفرس. غاضت: غار ماؤها وذهب بالجرة، والباء في قوله: «بالغيظ» للملاسبة، أو المصاحبة. وحاصل المعنى: وأحزن أهل المدينة المسماة بساوة أمران: أحدهما غيض مائها، والثاني رد الذي يردها ليستقي منها بالغيظ حين عطش.",
    french: "L’expression « Sāwa fut affligée » signifie : les habitants de Sāwa furent affligés. Sāwa est le nom d’une ville de Perse. غاضت signifie que son eau se retira et disparut. La préposition ب dans « avec colère » marque l’association ou l’accompagnement. Le sens d’ensemble est que deux événements attristèrent les habitants de cette ville : le retrait de l’eau de son lac, puis le retour furieux de celui qui était venu y puiser, alors qu’il avait soif."
  },
  65: {
    sourceVerse: 64,
    arabic: "قوله: «كأن بالنار» والأصل كأن ما بالماء بالنار، وما: اسم موصول بمعنى الذي من بلل: بيان لها. وقوله: «حزناً» أي للحزن، والضرم: الالتهاب. وحاصل المعنى أن النار التي خمدت تلك الليلة صارت كأن بها ما بالماء من البلل، فصارت مبتلة لحزنها، وأن الماء الذي غاض تلك الليلة صار كأن فيه ما بالنار من الضرم لحزنه أيضاً.",
    french: "Dans « comme si le feu avait… », la construction sous-entendue est : comme si le feu possédait ce que l’eau possède en fait d’humidité. ما est un pronom relatif, et بلل explicite cette humidité. « Par chagrin » indique la cause ; الضرم signifie l’embrasement. Le sens est que le feu, éteint cette nuit-là, semblait avoir reçu l’humidité propre à l’eau et être devenu humide sous l’effet de sa tristesse ; inversement, l’eau qui s’était retirée semblait avoir reçu l’ardeur brûlante du feu, elle aussi à cause de son chagrin."
  },
  66: {
    sourceVerse: 65,
    arabic: "أي وصارت الجن تهتف في الجبال والأودية، والجن: هم أولاد إبليس، كما أن البشر أولاد آدم.",
    french: "Les djinns se mirent à faire entendre leurs appels dans les montagnes et les vallées. Le commentateur précise qu’il entend ici par djinns les descendants d’Iblīs, de même que les humains sont les descendants d’Adam."
  },
  67: {
    sourceVerse: 66,
    arabic: "عموا وصموا إلخ الضمير راجع للكفار، لكونهم لم ينتفعوا بما شاهدوه من المعنى، ولا بما سمعوه من الكلام. وقوله: «فإعلان البشائر لم تسمع» أي فإظهار البشائر به ﷺ كهتف الجن لم تسمع لهم سماع قبول، وقوله: «وبارقة الإنذار لم تشم» أي ولمعة الإنذار به ﷺ، أي تخويفهم به، كالأنوار لم تنظر لهم نظر قبول، يقال شام البرق: نظر إليه.",
    french: "Les pronoms de « ils devinrent aveugles et sourds » renvoient aux mécréants : ils ne tirèrent aucun bénéfice de ce qu’ils avaient vu ni de ce qu’ils avaient entendu. L’annonce des bonnes nouvelles liées au Prophète ﷺ — telle que la clameur des djinns — ne fut pas accueillie par une écoute réceptive. De même, l’éclair de l’avertissement, c’est-à-dire la mise en garde à son sujet, ne fut pas regardé d’un regard qui accepte. Le verbe شام البرق signifie regarder l’éclair."
  },
  68: {
    sourceVerse: 67,
    arabic: "قوله: «من بعد ما أخبر» أي من بعد إخبار، والكاهن: من كان له تابع من الجن يخبره بخبر السماء، وقوله: «بأن دينهم المعوج لم يقم» أي بأن ما هم عليه من الدين المعوج، لا قيام له، مع وجوده ﷺ.",
    french: "« Après que leur eut annoncé » signifie : après cette annonce. Le kāhin, le devin, est ici celui qui possède un compagnon parmi les djinns qui lui transmet des nouvelles du ciel. « Leur religion dévoyée ne tiendrait pas » signifie que la croyance corrompue à laquelle ils s’attachaient ne pouvait se maintenir avec la venue du Prophète ﷺ."
  },
  69: {
    sourceVerse: 68,
    arabic: "قوله: «وبعد ما عاينوا»، والتقدير عاينوه أي شاهدوه وأبصروه، وقوله: «في الأفق»، والمراد به هنا السماء: لا حقيقته، التي هي أطراف السماء الماسة للأرض لعدم وجود الشهب في ذلك، وقوله: «من شهب»، جمع شهاب وهو شعلة من نار ساطعة، وقوله: «منقضة» أي ساقطة من السماء على الشياطين الذين كانوا يسترقون السمع من الملائكة ليلة ولادته ﷺ. وقوله: «وفق ما في الأرض» أي مثل ما في الأرض في الانقباض والسقوط. وقوله: «من صنم» بيان لها، والصنم: الوثن، وقيل: الصنم ما كان من حجر، والوثن ما كان من غيره كالنحاس.",
    french: "« Après qu’ils eurent vu » signifie : après l’avoir observé de leurs yeux. L’« horizon » désigne ici le ciel, et non sa définition géographique — les confins où le ciel semble toucher la terre —, puisque les météores n’y seraient pas visibles. شهب est le pluriel de شهاب, une flamme lumineuse. منقضة qualifie les traits de feu qui tombent du ciel sur les démons cherchant à surprendre l’écoute des anges durant la nuit de la naissance du Prophète ﷺ. « Selon ce qui se trouve sur terre » est expliqué comme une ressemblance dans le resserrement et la chute. صنم désigne une idole ; selon une distinction rapportée par le commentateur, le ṣanam serait de pierre, tandis que le wathan pourrait être d’une autre matière, telle que le cuivre.",
    uncertainty: "L’explication de « وفق ما في الأرض من صنم » est condensée et demeure difficile ; la traduction suit l’explication grammaticale donnée, sans imposer une lecture numérique."
  },
  70: {
    sourceVerse: 69,
    arabic: "قوله: «حتى غدا» إلخ أي ولم تزل الشهب تنقض إلى أن غدا إلخ، وغدا: بمعنى صار، وقوله «عن طريق الوحي» طريق الوحي: هو السماء. والوحي: الكلام الخفي، والمنهزم: الهارب. وقوله: «من الشياطين» بيان لهم، وقوله: «يقفو أثر منهم» أي يتبع أثر هارب آخر. وحاصل المعنى: ولم تزل الشهب تنقض إلى أن صار هارب من الشياطين عن السماء التي هي طريق الوحي يتبع أثر هارب آخر، وهم جرا.",
    french: "Le commentateur explique que les météores continuèrent de tomber jusqu’à ce que se produise la scène décrite. غدا signifie ici « devenir ». La « voie de la révélation » désigne le ciel ; الوحي est la parole secrète ou transmise discrètement ; منهزم signifie un fuyard. « Parmi les démons » précise de qui il s’agit. La lecture correcte de يقفو أثر est : suivre la trace d’un autre fuyard. Le sens d’ensemble est que les météores ne cessèrent de tomber jusqu’à ce qu’un démon, fuyant le ciel — voie de la révélation —, se mette à suivre les traces d’un autre démon en fuite ; ils s’enfuyaient ainsi les uns à la suite des autres.",
    uncertainty: "Le texte OCR de la glose donne une graphie fautive proche de « يقذفوا » ; elle est corrigée en « يقفو أثر » par comparaison avec le vers cité et l’explication qui suit."
  }
  71: {
    sourceVerse: 71,
    arabic: "قوله: «كأنهم هرباً» إلخ الضمير للشياطين. والأبطال: جمع بطل، وهو الشجاع القوي جداً. وأبرهة: بالصرف للضرورة الشعرية: ملك اليمن. والعسكر: الجيش، والحصى: حجارة صغيرة صلبة. والراحتان: بطنا الكف. ورمي الحصى كان في غزوة بدر.",
    french: "Dans « comme s’ils fuyaient, tels les guerriers d’Abraha », le pronom renvoie aux démons. الأبطال est le pluriel de بطل : il désigne l’homme extrêmement brave et vigoureux. Le nom أبرهة reçoit ici le tanwīn par nécessité poétique ; Abraha est présenté par le commentateur comme le roi du Yémen. العسكر signifie l’armée ; الحصى, de petits cailloux durs ; الراحتان désigne les deux paumes, c’est-à-dire l’intérieur des mains. Le commentateur précise que le jet de cailloux eut lieu lors de la bataille de Badr."
  }
  72: {
    sourceVerse: 72,
    arabic: "قوله: «نبذا به» إلخ أي نبذه ﷺ نبذاً، وقوله: «به» أي بالحصى، الحصى المرمي به سبح في كفه ﷺ. وقوله: «نبذ المسيح من أحشاء ملتقم» أي كنبذ المسيح، الذي هو يونس عليه السلام، من أحشاء الملتقم له، والأحشاء: ما انضمت عليه الأضلاع، وقيل: الأمعاء. والملتقم له هو الحوت، قال الله تعالى: ﴿فَالْتَقَمَهُ الْحُوتُ وَهُوَ مُلِيمٌ﴾.",
    french: "Dans « il les lança », le commentateur explique que le Prophète ﷺ lança les cailloux. Le pronom « les » renvoie aux cailloux : ceux qu’il lança glorifièrent Dieu dans sa paume ﷺ. L’expression « le rejet du Messie hors des entrailles de celui qui l’avait avalé » compare cet événement à la sortie de Jésus — c’est-à-dire Jonas, selon l’identification explicitement donnée ici — des entrailles de celui qui l’avait englouti. Le mot الأحشاء désigne ce que renferment les côtes ; il peut aussi désigner les intestins. Celui qui l’avait englouti est le poisson. Le commentateur cite : « Le poisson l’avala alors qu’il était blâmable » (Coran, 37:142)."
  },
  73: {
    sourceVerse: 73,
    arabic: "قوله: «جاءت لدعوته الأشجار» إلخ أي أتت لطلبه الأشجار إلخ، وقوله: «ساجدة» والمراد بالسجود هنا معناه اللغوي، وهو الخضوع، والساق: ما تحت الفروع من الشجرة، وقوله: «بلا قدم» صفة للساق، أو متعلق بتمشي، وأشار بذلك لما روي أن أعرابياً سأل النبي ﷺ آية، فقال له: قل لتلك الشجرة رسول الله يدعوك، فمالت عن يمينها وشمالها وبين يديها وخلفها، حتى قطعت عروقها، ثم جاءت تجر عروقها في الأرض، فوقفت بين يديه، وقالت: السلام عليك يا رسول الله، قال الأعرابي: مرها فلترجع إلى منبتها، فأمرها فرجعت، ودلت عروقها في منبتها فاستوت فيه (١).",
    french: "Dans « les arbres vinrent à son appel, prosternés », le commentateur explique que les arbres vinrent à sa demande. « Prosternés » est pris dans son sens linguistique : l’abaissement et la soumission. La ساق est la partie de l’arbre située sous ses branches. « Sans pied » peut être une épithète de ساق ou se rattacher au verbe « marcher ». Le commentateur renvoie ensuite au récit d’un Bédouin qui demanda au Prophète ﷺ un signe. Celui-ci lui dit d’appeler l’arbre en lui disant : « Le Messager de Dieu te convoque. » L’arbre s’inclina à droite, à gauche, devant et derrière lui, jusqu’à ce que ses racines se détachent. Il vint ensuite en traînant ses racines sur le sol et s’arrêta devant le Prophète ﷺ en disant : « Paix sur toi, ô Messager de Dieu. » Le Bédouin demanda qu’on lui ordonne de retourner à son emplacement. Le Prophète le lui ordonna ; l’arbre retourna alors à son lieu de croissance et ses racines s’y enfoncèrent de nouveau. Le récit est rapporté par le commentateur comme un récit transmis ; sa référence détaillée est renvoyée à la note (1) de l’édition."
  }
};

export function getBurdaCommentary(key: number): BurdaCommentaryEntry | undefined {
  return BURDA_COMMENTARY_061_073[key];
}
