# Suivi de PEA — prototype (V1, 20/11/2026)

Appli web installable (PWA), sur le modèle technique de CookYourself.
Un seul `index.html`, aucune bibliothèque, marche hors ligne, données sur le téléphone.

## Ce qui marche
- **Accueil** : valeur estimée du PEA, total versé, écart en € et en %, barre du plafond (150 000 €).
- **Une touche** : le gros bouton refait le dernier versement (même montant, même ETF, date du jour).
  La quantité est estimée avec le dernier cours connu et marquée « qté estimée ». On peut la corriger (✎).
- **Saisir** : ETF (nom, mnémonique ou ISIN), date, montant, quantité. Le prix par part se calcule seul.
  Boutons des ETF récents. Modifier (✎) et supprimer (✕, deux appuis) un achat.
- **Éligibilité PEA** : liste intégrée de 23 ETF courants (`etfs.js`), avec la preuve et la source affichées.
  Trois réponses : « Éligible », « Non éligible », « Non vérifié » (ISIN correct mais absent de la liste).
  La clé de contrôle de l'ISIN est vérifiée (signale les fautes de frappe).
- **Graphique** : versements cumulés (escalier bleu) et valeur estimée (ligne orange).
  La valeur utilise les prix d'achat et les cours saisis à la main. Pas de cours en direct.
- **Dernier cours** : un champ par ligne pour noter le cours du jour.
- **Données** : export CSV (séparateur « ; », virgule décimale, s'ouvre dans Excel), import CSV
  (colonnes date ; isin ; nom ; montant ; quantite, séparateur « ; » ou « , », doublons ignorés),
  sauvegarde et restauration complète en JSON, tout effacer.
- Mode sombre automatique, navigation en bas, testée à 375 px de large.

## Règles respectées (voir `../../../recherche/lecons.md` et `../../../juridique/`)
- Aucune recommandation d'achat : l'appli montre des faits (éligibilité, ce que l'utilisateur a saisi).
- Aucune connexion bancaire, aucun appel réseau extérieur, pas de compte, pas de pub.

## Fichiers
- `index.html` : toute l'appli. `etfs.js` : la liste d'ETF et leurs sources.
- `sw.js` : cache hors ligne (changer `CACHE` à chaque mise à jour). `manifest.webmanifest`, icônes.
- Données dans le navigateur : clé `suivipea.v1` du localStorage.

## Tester sur le PC
```powershell
python -m http.server 8766 --bind 127.0.0.1 --directory "C:\Users\gothi\Documents\Applications\projets\1-suivi-pea\app"
```
Puis ouvrir http://localhost:8766

## Sources de la liste d'ETF (relevé du 20/11/2026)
- DCA Tracker, liste des ETF éligibles au PEA, relevé du 14/10/2026 : https://dcatracker.fr/etf-eligibles-pea
- Finary, liste des ETF éligibles au PEA (2026) : https://finary.com/en/blog/bourse/etf/etf-pea
À revérifier avant toute publication (la liste change).

## Pas encore fait
- Pas publié (ni GitHub, ni hébergement) : il faut l'accord de Tonton Dolphy.
- Import du relevé d'un courtier précis (Boursorama, Fortuneo…) : format à étudier avec de vrais fichiers.
- Ventes et dividendes : non gérés (seulement des achats).
- Faire relire la formulation des écrans (point « à faire valider » du dossier juridique).
