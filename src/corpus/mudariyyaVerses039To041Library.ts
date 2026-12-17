/** Closing verses 39–41 of the 41-verse Library recension. */
export const MUDARIYYA_039_041_LIBRARY = {
  39: {
    arabic: "سَعْدٌ سَعِيدُ ابْنُ عَوْفٍ طَلْحَةٌ وَأَبُو عُبَيْدَةٍ وَزُبَيْرٌ سَادَةٌ غُرَرُ",
    french: "Saʿd, Saʿīd ibn ʿAwf, Ṭalḥa, Abū ʿUbayda et al-Zubayr : des notables éminents et illustres.",
    status: "draft_with_uncertainty",
    editorialNote: "La ponctuation du nom « سعيد بن عوف » n'est pas fournie par le manuscrit/témoin ; conserver cette séquence sans identification prosopographique supplémentaire."
  },
  40: {
    arabic: "وَحَمْزَةٌ وَكَذَا الْعَبَّاسُ سَيِّدُنَا وَنَجْلُهُ الْحَبْرُ مَنْ زَالَتْ بِهِ الْغِيَرُ",
    french: "Ainsi que Ḥamza et notre maître al-ʿAbbās, et son fils, le savant éminent, par lequel les vicissitudes se sont dissipées [sens du dernier mot à confirmer].",
    status: "draft_with_uncertainty",
    editorialNote: "Le mot final « الغِيَر » est conservé ; son sens exact dans ce contexte demande une vérification lexicographique et sur l'édition imprimée."
  },
  41: {
    arabic: "وَالْآلُ وَالصَّحْبُ وَالْأَتْبَاعُ قَاطِبَةً مَا جَنَّ لَيْلُ الدَّيَاجِي أَوْ بَدَا السَّحَرُ",
    french: "Et sur toute la famille, les compagnons et ceux qui les suivent, aussi longtemps que la nuit profonde enveloppe le monde ou que paraît l'aube.",
    status: "draft_pending_review"
  },
} as Record<number, { arabic: string; french: string; status: string; editorialNote?: string }>;
