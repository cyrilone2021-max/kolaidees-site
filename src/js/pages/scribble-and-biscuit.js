import '../../css/style.css';
import { renderHeader, renderFooter, renderSocialLinks } from '../layout.js';
import { initTracking } from '../tracking.js';
import { initGbUsBuy } from '../gb-us-buy.js';
import { AMAZON_GB_NOEL_US_URL } from '../../config/site.js';

// English page for the Christmas kids' book "The Craziest Christmas in the Art Studio" (Gribouille & Biscuit; renamed from "Scribble & Biscuit" after KDP flagged "Biscuit" in the title).
// Until the US edition is on amazon.com, the header keeps its default
// "Amazon author page" button instead of a dead "Get the book" link.
renderHeader(
  'scribble-and-biscuit',
  'en',
  AMAZON_GB_NOEL_US_URL ? { label: 'Get the book', url: AMAZON_GB_NOEL_US_URL } : undefined
);
renderFooter('en');
renderSocialLinks(document.getElementById('social-links-root'));
initGbUsBuy();

// Anonymous audience events for 1CLIC Control Tower (see tracking.js).
initTracking();
