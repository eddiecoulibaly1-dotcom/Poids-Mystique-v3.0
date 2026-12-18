# Correction des renvois du commentaire d'al-Bājūrī — 18 décembre 2026

## Découverte

La correction précédente qui décalait les notes 35–51 d'un vers était erronée. La consultation directe de l'extraction arabe du PDF primaire montre que les numéros imprimés des vers et les étiquettes des gloses coïncident.

Preuve explicite :
- PDF page 44 : le texte affiche les vers 41–46, puis les gloses (41) à (46). La note 43 commente bien le vers 43, la note 44 le vers 44, la note 45 le vers 45 et la note 46 le vers 46.
- PDF page 45 : le texte affiche les vers 47–51, puis les gloses (47) à (51). Chaque glose correspond au vers de même numéro.

Sources :
- https://kutub.nur.nu/Arabic/Busiri_Burda_text-collection/Bajuri_Sharh-alBurda_2.pdf#page=44
- https://kutub.nur.nu/Arabic/Busiri_Burda_text-collection/Bajuri_Sharh-alBurda_2.pdf#page=45

## Correction appliquée

Les modules et registres suivants ont été corrigés pour rétablir `associatedVerse === note` :
- `src/asset/bajuriCommentary035To040.ts` (notes 35–42)
- `src/asset/bajuriCommentary043To045.ts` (notes 43–45)
- `src/asset/bajuriCommentary046.ts` (note 46)
- `src/asset/bajuriCommentary047To051.ts` (notes 47–51)
- registres individuels correspondants, dont notes 35–42, 43–45, 46 et 47–51.

La note 52 conserve le renvoi au vers 52.

## Statut

Cette correction remplace explicitement le rapport antérieur de décalage d'un vers. Elle corrige les métadonnées de correspondance, sans réécrire les textes arabes ou les traductions françaises. Les contrôles visuels du fac-similé et les tests applicatifs restent à effectuer.
