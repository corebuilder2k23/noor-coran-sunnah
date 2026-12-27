/* ============================================================
   Noor — Intégration Pi Network SDK
   ------------------------------------------------------------
   Le SDK ne fonctionne QUE dans le navigateur Pi (Pi Browser).
   En navigateur classique, tout dégrade proprement (fallback).
   ============================================================ */
const NoorPi = (() => {
  const API = 'https://sdk.minepi.com/pi-sdk.js';
  let ready = false;
  let user = null;

  function isPi() {
    return typeof window !== 'undefined' && typeof Pi !== 'undefined';
  }

  // Sandbox Pi (sandbox.minepi.com) = true ; Pi Browser réel = false.
  // Le SDK doit être initialisé avec sandbox: true dans le Sandbox,
  // sinon l'authentification échoue pendant les tests.
  function isSandbox() {
    try {
      const host = window.location.hostname || '';
      const referrer = document.referrer || '';
      const param = new URLSearchParams(window.location.search).get('sandbox');
      const ancestors = window.location.ancestorOrigins
        ? Array.from(window.location.ancestorOrigins)
        : [];
      return (
        host === 'sandbox.minepi.com' ||
        host.endsWith('.sandbox.minepi.com') ||
        referrer.includes('sandbox.minepi.com') ||
        ancestors.some((origin) => origin.includes('sandbox.minepi.com')) ||
        param === 'true'
      );
    } catch (e) {
      return false;
    }
  }

  function init() {
    if (isPi()) {
      try {
        Pi.init({ version: '2.0', sandbox: isSandbox() });
        ready = true;
        console.log('[Noor] Pi SDK initialisé');
      } catch (e) {
        console.warn('[Noor] Échec init Pi SDK', e);
      }
    } else {
      console.log('[Noor] Hors environnement Pi — mode démo');
    }
  }

  // Appelé automatiquement par le SDK si un paiement a été interrompu
  function onIncompletePaymentFound(payment) {
    console.warn('[Noor] Paiement incomplet détecté', payment);
    // En production : renvoyer le paiement à votre backend pour vérification.
    if (window.NoorApp && NoorApp.toast) {
      NoorApp.toast('Paiement en attente de confirmation…');
    }
  }

  async function authenticate() {
    if (!isPi()) {
      // Démonstration hors Pi : simule un utilisateur
      user = { uid: 'demo-' + Math.random().toString(36).slice(2, 8), username: 'utilisateur_demo' };
      return { fallback: true, user };
    }
    try {
      const scopes = ['username', 'payments'];
      const result = await Pi.authenticate(scopes, onIncompletePaymentFound);
      user = result.user;
      return result;
    } catch (err) {
      console.error('[Noor] Auth annulée/erreur', err);
      throw err;
    }
  }

  /* Crée un don en Pi. Nécessite un backend pour valider le paiement
     (webhook Pi). Voir README.md > section Paiements. */
  async function createDonation(amount, memo) {
    if (!isPi()) {
      return { fallback: true, amount, memo };
    }
    const paymentData = {
      amount,
      memo,
      metadata: { type: 'donation', app: 'noor-coran-sunnah' },
    };
    const callbacks = {
      onReadyForServerApproval: (paymentId) => {
        console.log('[Noor] Approbation serveur requise', paymentId);
        // POST /payments/approve { paymentId }
      },
      onReadyForServerCompletion: (paymentId, txid) => {
        console.log('[Noor] Complétion serveur requise', paymentId, txid);
        // POST /payments/complete { paymentId, txid }
      },
      onCancel: (paymentId) => console.log('[Noor] Don annulé', paymentId),
      onError: (error, payment) => console.error('[Noor] Erreur don', error, payment),
    };
    return Pi.createPayment(paymentData, callbacks);
  }

  return {
    init, authenticate, createDonation, isPi, isSandbox,
    getUser: () => user,
    isReady: () => ready,
  };
})();
