import { renderHeader, formatDate, telHref } from '../lib/ui.js';
import { getSettings } from '../lib/content.js';

/* Politika privatnosti: tekst je statičan, a ključni podaci (firma, JIB, hosting, rokovi, datum)
   upisuju se pri buildu iz postavki i ovdje osvježavaju, da se izmjena u administraciji vidi odmah. */
renderHeader('legal');

const s = await getSettings();
document.querySelectorAll('[data-setting]').forEach((el) => {
  if (s[el.dataset.setting]) el.textContent = s[el.dataset.setting];
});
document.querySelectorAll('[data-setting-date]').forEach((el) => {
  const iso = s[el.dataset.settingDate];
  if (iso) { el.dateTime = iso; el.textContent = formatDate(iso, { weekday: false }); }
});
document.querySelectorAll('[data-phone-link]').forEach((a) => { a.href = telHref(s.phone); });
document.querySelectorAll('[data-email-link]').forEach((a) => { a.href = `mailto:${s.email}`; });
