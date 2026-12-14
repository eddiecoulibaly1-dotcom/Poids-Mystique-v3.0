/**
 * Collation de la glose abrégée attribuée à Ibrahim al-Bajuri.
 * Source : مختصر شرح الشيخ إبراهيم الباجوري على البردة,
 * édition numérisée, pages imprimées 46–54.
 *
 * Les clés 61–94 sont les clés internes du lecteur. Elles correspondent
 * aux vers 60–93 dans la numérotation imprimée de cette édition.
 */
export type BurdaCommentaryEntry = {
  sourceVerse: number;
  arabic: string;
  french: string;
  uncertainty?: string;
};

export const BURDA_COMMENTARY_061_093: Record<number, BurdaCommentaryEntry> = {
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
  },
  71: {
    sourceVerse: 70,
    arabic: "وقوله: «من الشياطين» بيان لهم، وقوله: «يقفو أثر منهم» أي يتبع أثر هارب آخر. وحاصل المعنى: ولم تزل الشهب تنقض إلى أن صار هارب من الشياطين عن السماء التي هي طريق الوحي يتبع أثر هارب آخر، وهم جرا.",
    french: "« Parmi les démons » précise de qui il s’agit. L’expression « suivre la trace de l’un d’eux » signifie suivre les traces d’un autre fuyard. Le sens d’ensemble est que les météores continuèrent de tomber jusqu’à ce qu’un démon, fuyant le ciel — la voie de la révélation —, se mette à suivre les traces d’un autre démon en fuite, et ainsi de suite.",
    uncertainty: "Le témoin OCR donne une graphie incertaine proche de « يقذفوا » dans une ligne, tandis que la glose explicative porte « يقفو أثر ». La leçon explicative est retenue provisoirement; contrôle de l’image imprimée encore nécessaire."
  },
  72: {
    sourceVerse: 71,
    arabic: "قوله: «كأنهم هرباً» إلخ الضمير للشياطين. والأبطال: جمع بطل، وهو الشجاع القوي جداً. وأبرهة: بالصرف للضرورة الشعرية: ملك اليمن. والعسكر: الجيش، والحصى: حجارة صغيرة صلبة. والراحتان: بطنا الكف. ورمي الحصى كان في غزوة بدر.",
    french: "Le pronom de « comme s’ils fuyaient » renvoie aux démons. أبطال est le pluriel de بطل : un homme extrêmement courageux et puissant. Abraha, dont le nom est ici décliné pour les besoins du mètre, est le roi du Yémen. العسكر désigne l’armée; الحصى, de petits cailloux durs; et الراحتان, les paumes des deux mains. Le commentateur rattache le lancer de cailloux à la bataille de Badr."
  },
  73: {
    sourceVerse: 72,
    arabic: "قوله: «نبذا به» إلخ أي نبذه ﷺ نبذاً، وقوله: «به» أي بالحصى، الحصى المرمي به سبح في كفه ﷺ. وقوله: «نبذ المسيح من أحشاء ملتقم» أي كنبذ المسيح، الذي هو يونس عليه السلام، من أحشاء الملتقم له، والأحشاء: ما انضمت عليه الأضلاع، وقيل: الأمعاء. والملتقم له هو الحوت، قال الله تعالى: ﴿فَالْتَقَمَهُ الْحُوتُ وَهُوَ مُلِيمٌ﴾.",
    french: "« Il les lança » : le Prophète ﷺ les lança effectivement; le pronom « les » désigne les cailloux, qui, selon le commentaire, se mirent à glorifier Dieu dans sa paume. « Le rejet du Messie hors des entrailles de celui qui l’avait englouti » est rapproché du rejet de Yūnus — que la paix soit sur lui — hors des entrailles de celui qui l’avait avalé. Le commentateur identifie explicitement ici le nom المسيح à Yūnus; cette identification inhabituelle est reproduite comme leçon de la source, sans la corriger. Les entrailles sont ce que renferment les côtes, ou, selon une autre explication, les intestins. Celui qui l’avait englouti est le poisson, conformément au verset coranique cité."
  },
  74: {
    sourceVerse: 73,
    arabic: "قوله: «جاءت لدعوته الأشجار» إلخ أي أتت لطلبه الأشجار إلخ، وقوله: «ساجدة» والمراد بالسجود هنا معناه اللغوي، وهو الخضوع، والساق: ما تحت الفروع من الشجرة، وقوله: «بلا قدم» صفة للساق، أو متعلق بتمشي.",
    french: "« Les arbres vinrent à son appel » signifie qu’ils se déplacèrent vers lui à sa demande. Le mot « prosternés » est pris ici dans son sens linguistique de soumission et d’humilité. La ساق est la partie de l’arbre située sous ses branches; « sans pied » qualifie cette tige ou se rattache au verbe « marcher ». Le commentateur rapporte ensuite le récit d’un Bédouin qui demanda un signe : l’arbre se serait incliné, aurait avancé jusqu’au Prophète ﷺ, l’aurait salué, puis serait retourné à son emplacement sur son ordre."
  },
  75: {
    sourceVerse: 74,
    arabic: "المعنى: كأنما سطرت تلك الأشجار في حال مشيها سطراً الذي كتبته فروعها، وهو الخط البديع، أي الذي لم يعهد مثله، المرسوم في القلم، اللقم: بفتح اللام والقاف: وسط الطريق لكونها مشت مشى استقامة.",
    french: "Le sens est que ces arbres, en marchant, semblaient tracer une ligne avec leurs branches : une écriture d’une beauté remarquable, sans précédent, comme si elle avait été dessinée à la plume. اللُّقَم, avec fatḥa sur le lām et le qāf, désigne le milieu du chemin; l’image vient de ce que les arbres avançaient en ligne droite."
  },
  76: {
    sourceVerse: 75,
    arabic: "قوله: «مثل الغمامة» إلخ أي هي مثل الغمامة: السحابة. وقوله: «أني سار سائر» أي في أي موضع سار هي سائرة، وقوله: «حر وطيس» أي حر الشمس الشديدة بالوطيس في الحرارة، وقوله: «للهجير» أي عند الهجير، والهجير: وسط النهار إذا كان حاراً.",
    french: "« Comme le nuage » : il s’agit bien d’un nuage. « Où qu’un voyageur se dirige » signifie que le nuage l’accompagnait partout où il allait. « La chaleur intense » désigne la chaleur ardente du soleil; « au moment du zénith » renvoie au milieu d’une journée brûlante. Le commentateur explique ainsi la protection contre la chaleur de midi."
  },
  77: {
    sourceVerse: 76,
    arabic: "قوله: «أقسمت بالقمر» إلخ أي أقسمت برب القمر إلخ، وقوله: «المنشق» أي الذي انشق آية له ﷺ؛ لأن أهل مكة سألوه آية فأراهم انشقاق القمر فلقتين، فكانت فلقة فوق الجبل وفلقة دونه. والمراد بالنسبة: المناسبة والمشابهة في الانشقاق.",
    french: "« J’ai juré par la lune fendue » signifie : j’ai juré par le Seigneur de la lune. « Fendue » désigne le signe accordé au Prophète ﷺ : les habitants de La Mecque lui demandèrent un miracle et il leur montra la lune séparée en deux parties, l’une au-dessus de la montagne et l’autre en dessous. Le mot « rapport » désigne ici une correspondance ou une ressemblance dans la fente."
  },
  78: {
    sourceVerse: 77,
    arabic: "الغار: ثقب في الجبل، وكان في جبل ثور بأسفل مكة، وقوله: «من خير ومن كرم» بيان لما حوى الغار، وكل منهما للكل من النبي ﷺ ومن أبي بكر، ويحتمل أن الأول للنبي ﷺ والثاني لأبي بكر. وقوله: «وكل طرف» إلخ أي والحال أن كل طرف إلخ، والطرف بسكون الراء هو البصر. وقوله: «عمي» يحتمل جعله فعلاً، وجعله اسماً.",
    french: "La grotte est une cavité dans la montagne; elle se trouvait dans le mont Thawr, au sud de La Mecque. « Ce que la grotte contenait de bien et de noblesse » peut désigner à la fois le Prophète ﷺ et Abū Bakr; une autre lecture attribue le premier terme au Prophète et le second à Abū Bakr. الطرف, avec sukūn sur le rāʾ, signifie la vue ou le regard. عمي peut être analysé soit comme un verbe (« fut aveuglé »), soit comme un nom."
  },
  79: {
    sourceVerse: 78,
    arabic: "قوله: «فالصدق» إلخ أي فذو الصدق، أو يؤول الصدق بالصادق، وقوله «والصديق» أي في الغار، وقوله «لم يرما» أي لم يبرحا، وأصله يرمياء، حذفت منه الياء. وقوله «وهم يقولون» أي والحال أنهم يقولون إلخ، والضمير راجع للكفار. «ما بالغار من أرم» وأرم بفتح الهمزة وكسر الراء بمعنى أحد، أي ليس في الغار شيء.",
    french: "« Le véridique dans la grotte » peut se comprendre comme « celui qui possède la véracité », ou comme l’emploi de الصدق au sens de الصادق, le véridique. « Le Véridique » désigne Abū Bakr dans la grotte. لم يرما signifie « ils ne quittèrent pas les lieux »; le commentateur indique une forme originelle dont le yāʾ a été supprimé. Le pronom de « ils disent » renvoie aux mécréants. أَرَم, avec fatḥa sur l’hamza et kasra sur le rāʾ, signifie « quelqu’un » : ils prétendaient donc qu’il n’y avait personne dans la grotte."
  },
  80: {
    sourceVerse: 79,
    arabic: "قوله «ظنوا الحمام» إلخ هذا البيت كالتعليل لما قبله، كما علمت، وقوله «على خير البرية» البرية: الخلق، وخيرهم: محمد ﷺ، وقوله «لم تنسج» بكسر السين وضمها راجع للعنكبوت، وقوله «ولم تحم» بضم الحاء راجع للحمام، وسبب ظنهم ذلك أن هذين الحيوانين متى أحسا بالإنسان فرّا منه، ولم يعلموا أن الله تعالى يحفظ من شاء من عباده بما شاء من خلقه.",
    french: "Ce vers explique le précédent. البرية signifie les créatures, et le meilleur d’entre elles est Muhammad ﷺ. « Elle n’avait pas tissé » se rapporte à l’araignée; « elle n’avait pas couvé » se rapporte à la colombe. Les poursuivants pensèrent cela parce que ces deux animaux fuient ordinairement lorsqu’ils perçoivent la présence d’un être humain. Ils ignoraient que Dieu protège qui Il veut parmi Ses serviteurs au moyen de telle ou telle de Ses créatures."
  },
  81: {
    sourceVerse: 80,
    arabic: "قوله «وقاية الله» إلخ أي حفظ الله لهما من الكفار أغناهما عن مضاعفة من الدروع بأن يلبس الشخص درعاً فوق درع للحفظ من العدو، أو أن تنسج الدرع حلقتين، وقوله «وعن عال من الأطم» أي: وأغنت عن عال من الحصون.",
    french: "« La protection de Dieu » signifie que la sauvegarde accordée aux deux compagnons contre les mécréants les dispensaient de protections supplémentaires : porter une cotte de mailles par-dessus une autre pour se défendre de l’ennemi, ou fabriquer une armure à double rang d’anneaux. « Une haute forteresse » désigne également un rempart ou un fort élevé."
  },
  82: {
    sourceVerse: 81,
    arabic: "قوله: «ما ضامني الدهر يوماً» إلخ أي ما ظلمني الدهر في يوم إلخ، وقوله «واستجرت به» أي طلبت منه أن يجيرني من ذلك، وقوله «إلا ونلت جواراً منه» أي إلا وأعطيت جواراً بكسر الجيم وضمها أي حمى وحفظاً، وقوله «لم يضم» بالبناء للمجهول أي لم يحتقر، بل يحترم.",
    french: "« Chaque fois que le temps m’a opprimé » signifie : chaque fois que les vicissitudes du temps m’ont fait subir une injustice. « J’ai cherché refuge auprès de lui » signifie que je lui ai demandé de m’en protéger. « J’ai obtenu sa protection » : le mot جوار, avec kasra ou ḍamma sur le jīm, désigne un asile et une sauvegarde. « Qui ne fut pas méprisé » est au passif : cette protection n’a pas été dédaignée, mais honorée."
  },
  83: {
    sourceVerse: 82,
    arabic: "«ولا التمست»: الالتماس: الطلب بخضوع وذلة. وقوله «غنى الدارين» أي دار الدنيا والآخرة، والغنى في الأولى بالكفاية، وفي الثانية بالسلامة من العذاب. وقوله «من يده» أي من نعمه ﷺ، وقوله «إلا استلمت» أي إلا أخذت، وقوله «الندى» بفتح النون مع القصر هو العطاء والكرم، وقوله «من خير مستلم» بفتح اللام، أي من خير مستلم منه، وإنما كان ﷺ خير مستلم منه لأنه لا يرد سائله.",
    french: "Le mot الالتماس désigne une demande formulée avec humilité et déférence. « La richesse des deux demeures » signifie la suffisance dans la demeure terrestre et, dans l’au-delà, le salut à l’égard du châtiment. « De sa main » renvoie à ses bienfaits ﷺ. « J’ai reçu » signifie : j’ai pris ma part. الندى, avec fatḥa sur le nūn et sans hamza finale, désigne le don et la générosité. « Le meilleur auprès de qui recevoir » : il ﷺ est le meilleur dispensateur, car il ne renvoie pas celui qui lui demande."
  },
  84: {
    sourceVerse: 83,
    arabic: "أي لا تنكر الوحي حال كونه مبتدأ من رؤياه في النوم؛ فإن بدء الوحي كان بالرؤيا الصالحة في النوم، وكان ﷺ لا يرى رؤيا إلا جاءت مثل فلق الصبح. وقوله «إن له قلبًا» إلخ تعليل لما قبله، أي إن له ﷺ قلبًا له اليقظة الدائمة، وقد ورد في الصحيحين: «إن عيني تنامان ولا ينام قلبي».",
    french: "« Ne nie pas la révélation lorsqu’elle commence par une vision durant le sommeil » : le commentateur explique que le début de la révélation se manifesta par des visions véridiques pendant le sommeil. Le Prophète ﷺ ne voyait aucune vision sans qu’elle se réalisât avec la netteté de la clarté de l’aube. L’expression « il possède un cœur » justifie ce qui précède : son cœur ﷺ demeure continuellement éveillé. Le commentateur rappelle le récit transmis dans les deux recueils authentiques : « Mes deux yeux s’endorment, mais mon cœur ne s’endort pas. »",
    uncertainty: "La transcription suit le texte arabe extrait du PDF numérisé; l’image de la page n’a pas pu être vérifiée visuellement dans ce cycle."
  },
  85: {
    sourceVerse: 84,
    arabic: "قوله «وذاك»: اسم الإشارة راجع للوحي من رؤياه في النوم، وقوله «حين يبلغ من نبوته» أي حين وصول إلى نبوته. والمراد بحال المحتلم: الوحي من رؤياه في النوم؛ لأن المحتلم هو النائم، وحاله: ما يراه في نومه، والحاصل أن ذلك إنما كان في ابتداء النبوة، وقد نُبِّئ على رأس أربعين سنة، وذلك حد مبدأ النبوة.",
    french: "Le démonstratif « cela » renvoie à la révélation reçue à travers une vision pendant le sommeil. « Lorsqu’il atteignait le commencement de sa prophétie » signifie : au moment où il entrait dans sa mission prophétique. L’expression « l’état de celui qui fait un rêve » désigne ici la révélation par vision nocturne : le مُحْتَلِم est celui qui dort, et son état est ce qu’il voit en dormant. En somme, cette forme de révélation se produisit au début de la prophétie. Le commentateur situe l’avènement de celle-ci à l’âge de quarante ans, qu’il présente comme son commencement.",
    uncertainty: "La formulation « حين يبلغ من نبوته » est expliquée par le commentateur comme l’accès au début de la prophétie; traduction littérale conservée dans le dossier de collation."
  },
  86: {
    sourceVerse: 85,
    arabic: "تبارك الله: تنزه الله تعالى وارتفع عما يقوله الكافرون علوًا كبيرًا، وقوله «ما أوحى بمكتسب» أي ليس وحي، وإن قل، بمكتسب لأحد بسببه فيه، فالذي عليه أهل الحق أن الوحي ليس مكتسبًا، قال تعالى: ﴿الله أعلم حيث يجعل رسالته﴾ [الأنعام: ١٢٤]. وقوله: «ولا نبي على غيب يتهم» أي ولا نبي من الأنبياء عليهم الصلاة والسلام يتهم على إخبار غيب، أي على الإخبار بأمر غائب؛ لأن الأنبياء عليهم الصلاة والسلام معصومون من الكذب، كسائر المعاصي، ولا يرد قوله تعالى: ﴿ليغفر لك الله ما تقدم من ذنبك وما تأخر﴾ [الفتح: ٢]، وقوله تعالى: ﴿ووضعنا عنك وزرك﴾ [الشرح: ٢]، ونحو ذلك؛ لأن ما يقع منهم من باب «حسنات الأبرار سيئات المقربين»، وفي ذلك إشارة إلى قوله تعالى: ﴿وما هو على الغيب بضنين﴾ [التكوير: ٢٤]، أي يتهم، وإلى قوله تعالى: ﴿وما ينطق عن الهوى (٣) إن هو إلا وحي يوحى (٤)﴾ [النجم: ٣، ٤]. والحاصل: أن الأنبياء معصومون من الكبائر وصغائر الخسة بإجماع، فأما قصة آدم، وهي أنه أكل من الشجرة، وقد نهاه الله عنها، فمحمولة على أنه تأول النهي، مع أنه وإن كان منهيًا ظاهرًا فهو مأمور باطنًا لحكمة يعلمها الله تعالى، وأما قول إبراهيم عليه وعلى نبينا أفضل الصلاة وأتم السلام «هذا ربي» فقد ذكره مجاراة لهم، أي هذا ربي بزعمكم، وأما هم يوسف بزليخا فهو أمر جبلي لا اختياري حتى يكون مذمومًا، والرغبة في النساء محمودة، إذ عدمها يدل على العنة، وهي نقيصة، ولما هم يوسف بمقتضى الجبلة امتنع لكونه رأى برهان ربه، ﴿وهم بها لولا أن رأى برهان ربه﴾ [يوسف: ٢٤]. وأما قصة داود عليه الصلاة والسلام وهي أنه خطر بباله أنه إن مات وزيره في الحرب تزوج بزوجته، لما علم من حسنها، فلا تردد أيضًا لأن ما وقع منه ليس معصية، لكنه غير لائق بمقامه، ولذلك عوتب عليه، وبكى حتى نبت العشب من دموعه.",
    french: "« Dieu est exalté » : Dieu Très-Haut est au-dessus, dans une élévation immense, de ce que disent les mécréants. « Ce qu’Il a révélé n’est pas acquis » signifie qu’aucune révélation, même limitée, n’est obtenue par quelqu’un en raison d’un mérite personnel. Selon la doctrine que le commentateur attribue aux gens de vérité, la révélation ne s’acquiert pas. Il cite : « Dieu sait mieux où placer Son message » (Coran, 6:124). « Aucun prophète n’est suspecté lorsqu’il annonce une chose relevant de l’invisible » : les prophètes ne sont pas accusés de mensonge lorsqu’ils rapportent ce qui échappe à la perception ordinaire, car ils sont préservés du mensonge et des autres fautes. Le commentateur explique que les passages coraniques évoquant une faute ou un fardeau doivent être compris selon la distinction « les bonnes actions des hommes pieux sont, pour les rapprochés, comme des fautes »; il renvoie également aux versets 81:24 et 53:3–4. Il conclut que les prophètes sont préservés des grands péchés et des fautes viles, selon le consensus qu’il invoque. Il interprète ensuite le récit d’Adam mangeant de l’arbre interdit comme une interprétation de l’interdiction, tout en affirmant qu’un ordre intérieur, dont Dieu connaît la sagesse, se trouvait derrière l’interdiction apparente. Il explique la parole d’Abraham « Celui-ci est mon Seigneur » comme une reprise de l’affirmation de ses interlocuteurs : « celui-ci est votre seigneur, selon votre prétention ». Enfin, il présente l’inclination de Joseph envers la femme comme un mouvement de nature instinctive et non comme un choix blâmable; il ajoute que le désir des femmes n’est pas en soi une imperfection, et que Joseph s’en abstint lorsqu’il vit la preuve de son Seigneur. Le commentateur évoque ensuite David : il rapporte que celui-ci aurait envisagé d’épouser la femme de son commandant si ce dernier mourait à la guerre, en raison de sa beauté. Selon l’explication donnée, cette pensée ne constituait pas une désobéissance, mais elle ne convenait pas à son rang; il fut donc repris à ce sujet et pleura jusqu’à ce que l’herbe pousse, selon le récit transmis.",
    uncertainty: "La glose reproduit une argumentation théologique et des récits du commentateur, non une validation indépendante de ces positions. Les notes de bas de page (1) sur يجعل et (2) sur la variante الظنين/الضنين ne sont pas intégrées au corps de cette entrée. La traduction de l'épisode de David restitue le récit du commentateur sans en attester l'historicité. L'image de la page n'a pas été vérifiée visuellement."
  },

  87: {
    sourceVerse: 86,
    arabic: "قوله «كم أبرأت» إلخ أي كثرت من المرات أبرأت إلخ. وقوله «وصباً» بكسر الصاد: أي مريضاً، وقوله «باللمس» أي بسبب اللمس، وأشار بذلك إلى ما روي من أن عين قتادة أصيبت يوم أحد، ووقعت على وجنته، فأتى رسول الله ﷺ وقال له: إن امرأتي أحبها، وأخشى أنها إن رأتني على هذه الحالة قذرتني، وارتحل حبي من قلبها، فأخذ النبي ﷺ عينه بيده، وردها إلى موضعها وقال: اللهم أكسبها جمالاً، فكانت أحسن عينيه. وقوله «أطلقت» أي رحلت راحته، وقوله «أرباً» بفتح الهمزة وكسر الراء بوزن فرحاً أي ذا أرب وحاجة. وقوله «من رقية اللهم» أي من عقدة الجنون، ويصح تفسيره بالذنوب والمعاصي. وأشار بذلك إلى ما روي من أن امرأة أتت للنبي ﷺ بابن لها به جنون، فمسح بيده المباركة صدره، فشع نعمة: أي قام قيئه، فخرج من جوفه مثل الجرو الأسود، وبرئ لوقته.",
    french: "« Combien de fois sa paume a-t-elle guéri un malade par le toucher » : le commentateur explique que le verbe indique la répétition de nombreuses guérisons. وَصَباً, avec kasra sur le ṣād, signifie « un malade »; « par le toucher » indique le moyen de la guérison. Il rapporte ensuite le récit de Qatāda : son œil aurait été atteint lors de la bataille d’Uḥud et serait tombé sur sa joue. Il serait venu trouver le Messager de Dieu ﷺ, disant qu’il aimait son épouse et craignait qu’en le voyant dans cet état elle ne le trouve repoussant et que son affection ne quitte son cœur. Le Prophète ﷺ aurait alors pris l’œil dans sa main, l’aurait remis à sa place et aurait invoqué Dieu afin qu’il lui accorde de la beauté; le commentateur ajoute qu’il devint le plus beau de ses deux yeux. « Elle délivra » signifie que sa paume libéra ou dénoua. أَرَباً, avec fatḥa sur l’hamza et kasra sur le rāʾ, désigne une personne ayant un besoin ou une demande. « De l’incantation, ô Dieu » signifie : de l’entrave de la folie; le commentateur admet aussi une interprétation en termes de péchés et de désobéissances. Il rapporte enfin le récit d’une femme venue avec son fils atteint de folie. Le Prophète ﷺ lui aurait frotté la poitrine de sa main bénie; le garçon aurait alors vomi et aurait expulsé de son ventre quelque chose ressemblant à un petit chien noir, puis aurait été guéri immédiatement.",
    uncertainty: "Le commentateur rapporte deux récits traditionnels de guérison. Ils sont traduits comme des récits attribués à la source, sans affirmation indépendante de leur historicité. La lecture « فشع نعمة » est conservée telle qu'extraite; sa graphie et son sens précis exigent une vérification sur l'image imprimée. Le mot « رقية » est rendu par « incantation », mais le commentaire propose aussi une lecture morale liée aux péchés."
  },
  88: {
    sourceVerse: 87,
    arabic: "قوله «وأحيت السنة الشهباء» إلخ أي وأخصبت السنة الشهباء إلخ، والشهباء قليلة المطر، «دعونه» أي دعاؤه بالسقيا. حكت: أشبهت، وغرة كل شيء: أحسنه، والأعصر: جمع عصر، وهو الزمن، والدهم بضم الدال والهاء: جمع أدهم، وهو الأسود. وأشار بذلك إلى ما رواه الشيخان عن أنس «أن رجلاً دخل المسجد يوم جمعة ورسول الله ﷺ قائم يخطب، فقال: يا رسول الله هلكت الأموال، وانقطعت السبل، فادع الله يغثنا، فرفع رسول الله ﷺ يديه. وقال: اللهم أغثنا (ثلاثاً)، وما نرى في السماء من سحاب ولا قزعة، فطلعت سحابة ثم أمطرت، والله ما رأينا الشمس سبعاً (أي أسبوعاً).",
    french: "« Son invocation fit revivre l’année blanchie » : le commentateur explique que l’année de sécheresse fut rendue fertile. الشهباء désigne une année où les pluies sont rares. « Son invocation » signifie sa prière demandant la pluie. حكت veut dire « ressembla à »; la غُرّة de toute chose en est la partie la plus belle ou la plus éclatante. الأعصر est le pluriel de عصر, une période ou une époque. الدهم, avec ḍamma sur le dāl et le hāʾ, est le pluriel de أدهم, « noir ». Le commentateur renvoie au récit transmis par al-Bukhārī et Muslim d’après Anas : un homme entra dans la mosquée un vendredi tandis que le Messager de Dieu ﷺ prononçait le sermon. Il dit : « Messager de Dieu, les biens périssent et les chemins sont coupés; invoque Dieu afin qu’Il nous donne la pluie. » Le Messager de Dieu ﷺ leva les mains et dit : « Ô Dieu, accorde-nous la pluie », trois fois. Or, nous ne voyions dans le ciel ni nuage ni même un petit fragment de nuage. Puis un nuage apparut et il plut. Par Dieu, nous ne vîmes pas le soleil pendant sept [jours], c’est-à-dire une semaine.",
    uncertainty: "La glose cite un récit traditionnel attribué aux deux Ṣaḥīḥ d'après Anas. La traduction restitue la citation telle que transmise par le commentateur; la référence précise du chapitre et les variantes du hadith restent à collationner."
  },
  89: {
    sourceVerse: 88,
    arabic: "قوله «بعارض» أي أحيت السنة الشهباء دعوته بعارض، والمراد بالعارض السحاب. وقوله «جاد» أي جاد بالمطر الكثير، وقوله «أو خلت» أي أو ظننت، وأو بمعنى إلى. «البطاح» جمع أبطح: وهو الوادي المتسع الذي فيه دقاق الحصى، و«السيب» الجري، واليم: البحر، والعرم: بفتح العين وكسر الراء في الأصل: اسم لما يمسك الماء من بناء وغيره. وهو أيضاً اسم لواد. فالناظر يتشكشك في الماء الكثير الكائن على سطح الأرض، هل هو سيب من البحر أو سيل من السد الذي تحطم.",
    french: "« Par un nuage chargé » : le commentateur comprend que l’invocation fit reverdir l’année de sécheresse par l’intermédiaire d’un nuage; le mot عارض désigne ici un nuage apparaissant à l’horizon. جاد signifie qu’il apporta une pluie abondante. « Ou tu aurais cru » : خلت signifie ici « tu as pensé » ou « tu as cru »; la conjonction أو est interprétée dans le sens de « jusqu’à ». البطاح est le pluriel de أبطح : une large vallée dont le sol contient de petits galets. السيب désigne un écoulement ou un courant; اليم signifie la mer. العَرِم, avec fatḥa sur le ʿayn et kasra sur le rāʾ, désigne à l’origine une construction ou un ouvrage retenant l’eau; c’est également le nom d’une vallée. Ainsi, devant l’abondance de l’eau répandue à la surface du sol, l’observateur hésite : s’agit-il d’un flot venu de la mer ou d’une crue provenant de la digue qui s’est rompue ?",
    uncertainty: "La dernière phrase décrit l'image poétique du débordement; العرم reçoit deux explications dans la glose (ouvrage retenant l'eau et nom de vallée). Les deux sont conservées."
  },,

  90: {
    sourceVerse: 89,
    arabic: "أي اتركني وذكرى آيات، والمراد بالآيات المعجزات الدالة على نبوته ﷺ، وقوله «له» أي آيات كانت له ﷺ، ظهور نار القرى: أي ظهرت ظهوراً مثل ظهور نار القرى بكسر القاف الذي هو الضيافة. وقوله «على علم» أي على جبل، وقد جرت عادة الكرام من العرب بإيقاد تلك النار على الجبل، ليهتدي الضيفان إلى منازلهم.",
    french: "Le commentateur explique : « Laisse-moi décrire les signes qui lui sont apparus ». Par ces signes, il entend les miracles qui attestent sa prophétie ﷺ. « Qui lui appartenaient » signifie qu’il s’agissait de signes propres au Prophète ﷺ. L’expression « apparaître comme le feu d’hospitalité » évoque le feu allumé pour accueillir les voyageurs. « Sur une hauteur » signifie sur une montagne. Les Arabes généreux avaient coutume d’allumer ce feu au sommet d’une montagne afin que les hôtes puissent trouver leur demeure.",
    uncertainty: "نار القرى est expliqué comme le feu allumé pour l'accueil des hôtes; علم est interprété comme une montagne. La traduction conserve cette explication du commentateur."
  },
  91: {
    sourceVerse: 90,
    arabic: "«فالدر» وهو اللؤلؤ يزداد حسناً والحال أنه منتظم في السلك لترتيبه وتنزيله في المنازل المناسبة، وليس ينقص قدراً حال كونه غير منتظم؛ لأن حسنه ذاتي له.",
    french: "« La perle » désigne la perle fine : elle gagne en beauté lorsqu’elle est enfilée, grâce à son agencement et à la place convenable qui lui est assignée. Pourtant, sa valeur ne diminue pas lorsqu’elle n’est pas enfilée, car sa beauté lui est intrinsèque.",
    uncertainty: "L’extraction porte « أحال كونه »; la lecture grammaticale « حال كونه » est retenue provisoirement. La variante OCR reste à vérifier sur l’image de la page."
  },
  92: {
    sourceVerse: 91,
    arabic: "قوله «فما تطاول» إلخ «ما» نافية، والتطاول في الأصل مد العنق، والآمال جمع أمل، وهو الرجاء، والمديح هو الثناء الحسن، وقوله «إلى ما فيه» أي إلى استقصاء ما فيه ﷺ، والأخلاق جمع خلق بضم الخاء، وهو الطبيعة، والشيم: جمع شيمة، وهي الخلق بضمتين.",
    french: "Dans l’expression « les aspirations de l’éloge ne s’élèvent pas jusqu’à… », le commentateur précise que ما est négatif. Le mot التطاول désigne à l’origine le fait d’étendre le cou; il évoque ici l’effort pour atteindre ou embrasser quelque chose. الآمال est le pluriel de أمل, l’espérance. Le مدح est la louange élogieuse. « Ce qu’il comporte » signifie : tout ce qu’il y a en lui ﷺ, jusqu’à en faire l’inventaire complet. الأخلاق est le pluriel de خُلُق, le tempérament ou la disposition naturelle; الشيم est le pluriel de شيمة, une qualité de caractère.",
    uncertainty: "La glose explique les termes lexicaux et la portée de l’expression sans prétendre que l’éloge puisse épuiser les qualités évoquées."
  },
  93: {
    sourceVerse: 92,
    arabic: "قوله «آيات حق» أي من معجزاته ﷺ آيات حق، أي آيات موصوفة بأنها حق، هي القرآن. وقوله «من الرحمن» أي من عند الرحمن لا من عند محمد، كما زعمه كفار قريش. وقوله محدثة أي أحدثها الله تعالى، قال تعالى: ﴿وما يأتيهم من ذكر من الرحمن محدث إلا كانوا عنه معرضين﴾ [الشعراء: ٥]، وقوله «قديمة» استشكل بأنه ينافي قوله محدثة، وأجيب بأنها محدثة باعتبار الألفاظ، قديمة باعتبار المعاني، وبهذا كله ظهر قوله «الصفة الموصوف بالقدم» فليس المراد أن الألفاظ التي نقرؤها صفة للموصوف بالقدم، الذي هو الله تعالى، لأنها حادثة، بل المراد أن معناها صفة له تعالى.",
    french: "« Des signes véritables » : le commentateur les identifie aux miracles du Prophète ﷺ, et plus précisément au Coran, qualifié de vérité. « Provenant du Tout-Miséricordieux » signifie qu’ils viennent de Dieu, non de Muhammad, contrairement à ce que prétendaient les mécréants de Quraysh. Le terme « produits dans le temps » est expliqué comme désignant ce que Dieu a fait advenir. Le commentateur cite le verset : « Aucun rappel nouveau ne leur vient du Tout-Miséricordieux sans qu’ils s’en détournent » (Coran, al-Shuʿarāʾ, 26:5). Il relève ensuite une difficulté : comment le texte peut-il dire à la fois « advenus » et « anciens » ? La réponse qu’il rapporte distingue les mots, qui sont advenus, et les significations, qu’il qualifie d’éternelles. Ainsi, lorsque le vers parle de l’attribut de Celui qui est décrit par l’éternité, il ne faut pas comprendre que les mots que nous récitons seraient eux-mêmes un attribut de Dieu : ces mots sont produits dans le temps. Selon l’explication du commentateur, c’est leur signification qui est rapportée à Lui.",
    uncertainty: "Cette entrée expose une distinction théologique formulée par le commentateur entre les expressions récitées et leurs significations. Elle est traduite comme position de la source, sans la transformer en conclusion doctrinale indépendante."
  },
  94: {
    sourceVerse: 93,
    arabic: "«لم تقترن بزمان» أي لأنها قديمة من حيث معناها، والزمان حادث، وقوله «وهي» أي هذه الآيات، وقوله «تخبرنا عن المعاد» أي عن عود الخلق بعد انعدامهم، وقوله «وعن عاد» أي وتخبرنا عن قبيلة عاد التي بعث إليها هود عليه الصلاة والسلام، ويقال لهم أيضاً إرم، تسمية باسم جدهم إرم، وقيل إن إرم اسم أرضهم وبلدتهم، وقيل: إنها مدينة بناها شداد بن عاد لبنة من فضة وأخرى من ذهب، في صحن عدن، وجعل فيها أنهاراً مطردة، وأصنافاً من الشجر، وأتم بناءها في ثمانمائة سنة، وعند كمالها ارتحل إليها بأهل مملكته؛ فلما كان منها على مسيرة يوم وليلة، بعث الله عليهم صيحة من السماء، فأهلكتهم. وقوله «وعن إرم» بكسر الهمزة تسمى عاداً الأخرى.",
    french: "« Elles ne sont pas liées à un temps » : le commentateur l’explique par le fait que leurs significations sont dites anciennes, tandis que le temps est créé. Le pronom « elles » renvoie à ces signes. « Elles nous renseignent sur le retour » signifie : sur le retour des créatures après leur disparition. « Et sur ʿĀd » désigne la tribu à laquelle fut envoyé Hūd — paix sur lui —, également appelée Iram, d’après le nom de son ancêtre. Selon d’autres explications rapportées, Iram serait le nom de leur territoire ou de leur cité. Le commentateur rapporte ensuite le récit selon lequel Shaddād ibn ʿĀd aurait construit une ville dans la région d’Aden, avec des briques d’argent et d’or, des cours d’eau abondants et différentes sortes d’arbres. Il aurait achevé sa construction en huit cents ans. Lorsqu’il se mit en route avec les gens de son royaume et qu’il ne fut plus qu’à une journée et une nuit de marche de la ville, Dieu leur envoya un cri venu du ciel et les fit périr. Enfin, le commentateur précise que le nom Iram, avec kasra sur le hamza, désigne aussi l’autre peuple de ʿĀd.",
    uncertainty: "Le récit de la cité de Shaddād est rapporté comme tradition présente dans le commentaire; son historicité n’est pas validée ici. La glose s’interrompt après cette explication et n’est pas prolongée."
  },
};

export function getBurdaCommentary(key: number): BurdaCommentaryEntry | undefined {
  return BURDA_COMMENTARY_061_093[key];
}
