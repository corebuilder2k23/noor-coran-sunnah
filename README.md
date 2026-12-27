# ☀ Noor — Coran & Sunnah

Application web éducative et spirituelle compatible **Pi Network** (Pi Browser / Pi App Platform).
Lisez le Coran (arabe + traduction française + audio), découvrez la Sunnah authentique, et
connectez-vous / soutenez le projet avec la crypto **π**.

## Fonctionnalités
- 📖 **Coran complet** : 114 sourates via [Al-Quran Cloud API](https://alquran.cloud/api) (arabe `quran-uthmani`, traduction `fr.hamidullah`, audio `ar.alafasy`).
- 🔎 **Recherche** instantanée de versets par mot-clé.
- 📜 **Sunnah** : hadiths authentiques (40 An-Nawawi, Riyad as-Salihin) en arabe + français, classés par thème.
- π **Pi SDK** : authentification utilisateur et dons en π (scaffold prêt à brancher sur un backend).
- 🌐 **Bilingue FR/AR** avec bascule RTL, 🌙 mode sombre.
- 📦 PWA : `manifest.webmanifest` + icône.

## Structure
```
noor-app/
├── index.html              # Shell de l'app + Pi SDK
├── css/styles.css          # Thème (clair/sombre), RTL
├── js/
│   ├── pi.js               # Intégration Pi SDK (auth + paiements)
│   ├── i18n.js             # FR / AR
│   ├── quran.js            # API Coran + rendu
│   ├── sunnah.js           # Rendu des hadiths
│   └── app.js              # Contrôleur principal
├── data/hadiths.js         # Jeu de hadiths authentiques
├── assets/icon.svg         # Icône de l'app
└── manifest.webmanifest    # Config PWA
```

## Lancer en local
```bash
cd noor-app
python3 -m http.server 8080
# ouvrez http://localhost:8080
```
> Le Pi SDK ne s'active qu'**à l'intérieur de Pi Browser**. En navigateur classique,
> l'app fonctionne en mode démo (connexion simulée).

## Publier sur le Pi App Platform
1. **Hébergez** ces fichiers sur un hôte **HTTPS** (GitHub Pages, Netlify, Vercel, votre serveur…).
   - GitHub Pages : poussez le dossier `noor-app/` sur un repo, activez Pages sur la branche.
2. **Créez l'app** : allez dans la [Pi Developer Portal](https://develop.pi/) → *Develop* → *My Apps* → *Create App*.
3. **Renseignez** l'URL de votre hébergement, les icônes (`assets/icon.svg`), et la description.
4. **Soumettez** pour relecture (Pi teste le chargement dans Pi Browser, l'auth et les paiements).
5. Une fois validée, l'app apparaît dans **Pi Browser → Pi Apps**.

## Paiements en π (dons)
`NoorPi.createDonation()` déclenche `Pi.createPayment`. Pour qu'un paiement soit **validé**,
il faut un backend qui expose deux endpoints appelés par les callbacks du SDK :

| Étape | Endpoint backend | Action |
|-------|------------------|--------|
| Approbation | `POST /payments/approve` `{ paymentId }` | Approuver côté Pi (`/v2/payments/{id}/approve`) |
| Complétion | `POST /payments/complete` `{ paymentId, txid }` | Compléter (`/v2/payments/{id}/complete`) |
| Incomplet | détecté via `onIncompletePaymentFound` | Vérifier le statut et créditer |

Référence officielle : https://developer.minepi.com/

## Sources
- Coran : Al-Quran Cloud API (données publiques).
- Hadiths : 40 Hadith An-Nawawi & Riyad as-Salihin (collections authentiques : Bukhari, Muslim, At-Tirmidhi, An-Nassai, Ibn Majah).

---
*Noor (« lumière ») — que cette app soit une lumière pour qui la utilise.*
