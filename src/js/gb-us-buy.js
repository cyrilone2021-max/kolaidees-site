import { AMAZON_GB_NOEL_US_URL } from '../config/site.js';

// "The Craziest Christmas in the Art Studio" (US) buy buttons. The HTML ships them as inert
// "Coming soon on Amazon" placeholders ([data-gb-us-buy] holds the real
// label). Once AMAZON_GB_NOEL_US_URL is set in src/config/site.js, each one
// becomes a real Amazon link with that label — no HTML edit needed.
export function initGbUsBuy() {
  if (!AMAZON_GB_NOEL_US_URL) return;
  document.querySelectorAll('[data-gb-us-buy]').forEach((el) => {
    const a = document.createElement('a');
    a.className = el.className.replace(/\s*\bbtn-soon\b/, '');
    a.href = AMAZON_GB_NOEL_US_URL;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = el.dataset.gbUsBuy;
    el.replaceWith(a);
  });
}
