/* ==========================================================================
   Thank-you page — reads what Instamojo adds to the redirect URL
   (?payment_id=…&payment_status=…) and records the Purchase event once.
   These values come from the address bar and are NOT proof of payment:
   never put paid content or private access links on this page.
   ========================================================================== */
(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || {};
  var params = new URLSearchParams(location.search);
  var paymentId = (params.get("payment_id") || "").slice(0, 60);
  var status = (params.get("payment_status") || "").toLowerCase();
  var byId = function (id) { return document.getElementById(id); };

  /* "Copy ID" button on the payment ticket */
  byId("ty-copy").addEventListener("click", function () {
    var btn = this;
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(byId("ty-payment-id").textContent).then(function () {
      btn.textContent = "Copied ✓";
      setTimeout(function () { btn.textContent = "Copy ID"; }, 2000);
    });
  });

  /* Local preview only (never true on the live site): show the page for editing */
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !paymentId && !status) {
    byId("ty-success").hidden = false;
    return;
  }

  /* Opened directly (no payment details from Instamojo): back to the webinar page */
  if (!paymentId || !status) {
    location.replace("/learning/grand-e-commerce-masterclass");
    return;
  }

  if (status !== "credit") {
    byId("ty-failed").hidden = false;
    return;
  }

  byId("ty-success").hidden = false;
  byId("ty-payment-id").textContent = paymentId;
  byId("ty-ref").hidden = false;

  /* Purchase: only once per payment. The Pixel arrives through GTM a moment after
     the page loads, so wait (up to 10 seconds) until fbq exists before sending. */
  if (!window.Tracking || !window.Tracking.hasConsent()) return;
  var key = "ps_purchase_" + paymentId;
  var price = (CFG.webinar && CFG.webinar.priceLabel) || "";
  var tries = 0;

  (function sendPurchase() {
    if (!window.fbq && tries++ < 40) {
      setTimeout(sendPurchase, 250);
      return;
    }
    try {
      if (localStorage.getItem(key)) return;
      /* If the Pixel never loaded (e.g. blocked), leave it unmarked so a reload retries */
      if (window.fbq) localStorage.setItem(key, "1");
    } catch (e) {}

    window.Tracking.track(
      "Purchase",
      {
        value: parseInt(price.replace(/[^\d]/g, ""), 10) || 0,
        currency: "INR",
        content_name: CFG.webinar && CFG.webinar.title,
        transaction_id: paymentId,
      },
      paymentId,
    );
  })();
})();
