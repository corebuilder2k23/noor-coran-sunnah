# Étapes à faire de votre côté (GitHub Desktop + Pi)

L'app est prête. Vous avez GitHub Desktop + Pi (avec KYC). Il vous reste **3 étapes** :
1. Récupérer les fichiers sur votre ordinateur.
2. Les pousser sur GitHub (→ URL HTTPS gratuite).
3. Soumettre l'URL dans la Pi Developer Portal.

---

## Étape 0 — Récupérer les fichiers
- Téléchargez le fichier **`noor-app.zip`** fourni et décompressez-le.
- Vous obtenez un dossier `noor-app/` contenant tout le site (index.html, css, js, data, assets).

> Astuce : gardez ce dossier quelque part de facile accès (ex. `Documents/noor-app`).

---

## Étape 1 — Créer le dépôt GitHub
Sur github.com (navigateur) :
1. Cliquez **➕ → New repository**.
2. Nom : `noor-coran-sunnah` (en minuscules, pas d'espaces).
3. Visibilité : **Public** (obligatoire pour GitHub Pages gratuit).
4. **Ne cochez aucune** case (pas de README/LICENSE/Add .gitignore) → laissez vide.
5. Cliquez **Create repository**.

---

## Étape 2 — Pousser avec GitHub Desktop
1. Ouvrez **GitHub Desktop**.
2. `File` → **Add Local Repository…** → sélectionnez le dossier `noor-app/` décompressé.
   - Si ce n'est pas un dépôt git, GitHub Desktop propose de le créer : validez.
3. En haut à droite, cliquez **Publish repository** (ou *Publish*).
   - Vérifiez que le nom correspond (`noor-coran-sunnah`) et que **Keep this code private** est **décoché**.
4. Cliquez **Publish**. Attendez la fin de l'envoi.

---

## Étape 3 — Activer GitHub Pages (URL HTTPS)
Toujours sur github.com, dans le dépôt `noor-coran-sunnah` :
1. Onglet **Settings** → colonne **Pages** (ou `Settings → Code and automation → Pages`).
2. **Branch** : choisissez `main` (ou `master`) et dossier `/ (root)`.
3. Cliquez **Save**.
4. Attendez ~1 min, puis rafraîchissez : GitHub affiche
   `Your site is published at https://<votre-pseudo>.github.io/noor-coran-sunnah/`
5. **Ouvrez cette URL dans un navigateur** pour vérifier que l'app s'affiche.

> ⚠️ L'URL doit commencer par **https://** (exigé par Pi Browser).

---

## Étape 4 — Soumettre sur le Pi App Platform
1. Sur votre téléphone (Pi Browser) **ou** sur https://develop.pi/ depuis un navigateur :
   - Ouvrez la **Pi Developer Portal** → onglet **Develop** → **My Apps**.
2. Cliquez **Create App** (ou **Submit an App**).
3. Renseignez :
   - **App name** : `Noor — Coran & Sunnah`
   - **Description** : « Lisez le Coran et la Sunnah authentique. »
   - **Category** : Education / Lifestyle
   - **App URL** : collez l'URL GitHub Pages (`https://<pseudo>.github.io/noor-coran-sunnah/`)
   - **Icon** : uploadez `assets/icon-512.png` (fourni dans le ZIP)
4. Validez la soumission. L'équipe Pi teste le chargement dans Pi Browser (connexion Pi + paiements).
5. Une fois **approuvée**, l'app apparaît dans **Pi Browser → Pi Apps**. 🎉

---

## Notes
- **KYC** : déjà fait de votre côté → vous êtes éligible pour soumettre. ✅
- **Dons en π** : le bouton « Soutenir en π » est en place mais nécessite un backend
  pour *valider* les paiements (voir `README.md` → section Paiements). Sans backend,
  le don reste en mode démo : l'app fonctionne normalement.
- **Mise à jour** : modifiez les fichiers, recommitez via GitHub Desktop (Commit → Push),
  GitHub Pages se met à jour automatiquement (délai ~1 min).

Besoin d'aide sur une étape ? Dites-moi laquelle.
