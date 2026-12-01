import '../../css/style.css';
import { renderHeader, renderFooter, renderSocialLinks } from '../layout.js';
import { initTracking } from '../tracking.js';
import { AMAZON_GB_NOEL_US_URL } from '../../config/site.js';

// English page for the Christmas kids' book "Scribble & Biscuit".
renderHeader('scribble-and-biscuit', 'en', { label: 'Get the book', url: AMAZON_GB_NOEL_US_URL });
renderFooter('en');
renderSocialLinks(document.getElementById('social-links-root'));

// The shared EN header's "Get the book" button points to Daring Artistic
// Madness; on this page it must open Scribble & Biscuit instead.
document
  .querySelectorAll('#site-header a.btn-primary')
  .forEach((a) => a.setAttribute('href', AMAZON_GB_NOEL_US_URL));

// Anonymous audience events for 1CLIC Control Tower (see tracking.js).
initTracking();
