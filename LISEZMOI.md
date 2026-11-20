# Suivi de PEA — version 2 (20/11/2026, locale, pas encore publiée)

Appli web installable (PWA), sur le modèle technique de CookYourself.
Aucune bibliothèque, marche hors ligne, données sur le téléphone.
En ligne : https://gothier83-art.github.io/suivi-pea/ (c'est encore la **V1** ; la V2 attend l'accord pour être publiée).

## Ce qui marche
- **Accueil** : valeur estimée, gain estimé (= valeur + ventes + dividendes − achats), total acheté,
  ventes, dividendes reçus, repère du plafond (150 000 €, approximé par achats − ventes).
- **Une touche** : le gros bouton refait le dernier achat (même montant, même ETF, date du jour).
  La quantité est estimée avec le dernier cours connu et marquée « qté estimée ». On peut la corriger (✎).
- **Saisir** (nouveau en V2 : achat, vente ou dividende) : ETF (nom, mnémonique ou ISIN), date, montant, quantité.
  Le prix par part se calcule seul. Une vente plus grande que les parts détenues est refusée.
  Modifier (✎) et supprimer (✕, deux appuis) une opération.
- **Éligibilité PEA** : liste intégrée de 23 ETF courants (`etfs.js`), avec la preuve et la source affichées.
  Réponses : « Éligible », « Non éligible », « Non vérifié », « ISIN incorrect » (clé de contrôle).
- **Graphique** : investi net (achats − ventes, bleu), valeur estimée (orange), dividendes cumulés (vert, pointillés).
  La valeur utilise les prix d'achat/vente et les cours saisis à la main. Pas de cours en direct.
- **Import du relevé du courtier** (nouveau en V2, `courtiers.js`) : Boursorama, Fortuneo, Trade Republic,
  Bourse Direct, CIC, ou tout CSV avec des colonnes date / opération / ISIN / quantité / montant.
  Reprend achats, ventes, dividendes ; ignore versements et frais ; ignore les doublons ; dit quel courtier il a reconnu.
  **Attention** : les courtiers ne publient pas leurs colonnes exactes. Les formats sont supposés
  (voir `../recherche-formats-courtiers.md`) : à confirmer avec de vrais relevés.
- **Données** : export CSV avec la colonne type (s'ouvre dans Excel), import de ce CSV, sauvegarde JSON, tout effacer.
- **Accessibilité** (V2) : audit WCAG 2.1 AA fait et corrigé (`../audit-accessibilite.md`) : étiquettes, contrastes
  ≥ 4,5:1, cibles 44 px, focus visible, lecteur d'écran (graphique résumé, messages annoncés).
- Mode sombre automatique, navigation en bas.

## Règles respectées (voir `../../../recherche/lecons.md` et `../../../juridique/`)
- Aucune recommandation d'achat : l'appli montre des faits (éligibilité, ce que l'utilisateur a saisi).
- Aucune connexion bancaire, aucun appel réseau extérieur, pas de compte, pas de pub.
  Les relevés importés sont lus sur le téléphone, rien n'est envoyé.

## Fichiers
- `index.html` : l'appli. `etfs.js` : liste d'ETF et sources. `courtiers.js` : lecture des relevés.
- `exemples/` : relevés **inventés** (un par courtier) pour les tests, marqués « EXEMPLE INVENTÉ ».
- `sw.js` : cache hors ligne (changer `CACHE` à chaque mise à jour, actuellement `suivipea-v4`). `manifest.webmanifest`, icônes.
- Données dans le navigateur : clé `suivipea.v1` du localStorage (les anciennes données V1 sont reprises comme des achats).
- Tests : `../tests/test_mobile.py` (Playwright, 375 × 812, mode clair et sombre : 78 vérifications).

## Tester sur le PC
```powershell
python -m http.server 8766 --bind 127.0.0.1
```
(depuis ce dossier), puis ouvrir http://localhost:8766. Tests automatiques (serveur lancé) :
```powershell
python ..\tests\test_mobile.py
```

## Sources de la liste d'ETF (relevé du 20/11/2026)
- DCA Tracker, liste des ETF éligibles au PEA, relevé du 14/10/2026 : https://dcatracker.fr/etf-eligibles-pea
- Finary, liste des ETF éligibles au PEA (2026) : https://finary.com/en/blog/bourse/etf/etf-pea
À revérifier régulièrement (la liste change).

## Pas encore fait
- Confirmer les formats d'import avec de vrais relevés (anonymisés) de chaque courtier.
- Tester avec un vrai lecteur d'écran (VoiceOver sur iPhone).
- Faire relire la formulation des écrans (point « à faire valider » du dossier juridique).
