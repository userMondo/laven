// LAVEN Studio — Shared Production Utilities (UTC+7 Date Math, A11y Focus Trap & Radiogroup, Resilient Media)

const loadedFonts = new Set();

export function getRate() {
  return typeof window.getExchangeRate === 'function' ? window.getExchangeRate() : 22500;
}

export function waLink(msg, phoneOverride) {
  return typeof window.buildWhatsAppLink === 'function'
    ? window.buildWhatsAppLink(msg, phoneOverride)
    : '#';
}

export function openExternalSafe(url) {
  const safe = typeof window.safeHttpUrl === 'function' ? window.safeHttpUrl(url) : '';
  if (!safe) return;
  const a = document.createElement('a');
  a.href = safe;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.click();
}

export function renderEmTuple(el, tuple) {
  if (!el || !Array.isArray(tuple)) return;
  el.textContent = '';
  if (tuple[0]) el.appendChild(document.createTextNode(tuple[0]));
  if (tuple[1]) {
    const em = document.createElement('em');
    em.textContent = tuple[1];
    el.appendChild(em);
  }
  if (tuple[2]) el.appendChild(document.createTextNode(tuple[2]));
}

export function ensureGoogleFont(key, href) {
  if (!key || !href || loadedFonts.has(key)) return;
  loadedFonts.add(key);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
}

export function readInitialLang(validMap, fallback = 'en') {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q && Object.prototype.hasOwnProperty.call(validMap, q)) return q;
    const s = sessionStorage.getItem('laven_lang_chosen');
    if (s && Object.prototype.hasOwnProperty.call(validMap, s)) return s;
  } catch (_) { /* ignore storage errors */ }
  return fallback;
}

// --- Timezone-safe local calendar arithmetic (100% immune to UTC+7 & DST shifts) ---
export function pad2(n) {
  return String(n).padStart(2, '0');
}

export function formatYMD(y, m, d) {
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

export function todayYMD() {
  const now = new Date();
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
}

export function addCalendarDays({ y, m, d }, deltaDays) {
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
}

export function parseYMD(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || '').trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const check = new Date(Date.UTC(y, mo - 1, d));
  if (check.getUTCFullYear() !== y || check.getUTCMonth() + 1 !== mo || check.getUTCDate() !== d) {
    return null;
  }
  return { y, m: mo, d };
}

export function diffCalendarDays(a, b) {
  if (!a || !b) return 0;
  return Math.round((Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / 86400000);
}

// --- Resilient Image Fallback (graceful degradation when client photos fail or are missing) ---
export function attachImageFallback(imgEl, containerEl) {
  if (!imgEl) return;
  const host = containerEl || imgEl.parentElement;
  const markBroken = () => {
    imgEl.dataset.broken = 'true';
    imgEl.style.opacity = '0';
    if (host) host.classList.add('is-img-fallback');
  };
  const markReady = () => {
    if (imgEl.naturalWidth > 0) {
      delete imgEl.dataset.broken;
      imgEl.style.opacity = '';
      if (host) host.classList.remove('is-img-fallback');
    }
  };
  imgEl.addEventListener('error', markBroken);
  imgEl.addEventListener('load', markReady);
  if (imgEl.complete && imgEl.naturalWidth === 0) {
    markBroken();
  }
}

// --- WAI-ARIA Radiogroup Roving Tabindex & Arrow-Key Navigation ---
export function syncRadioGroupTabIndex(buttons, activeEl) {
  buttons.forEach((btn, idx) => {
    const isActive = activeEl ? btn === activeEl : idx === 0;
    btn.setAttribute('tabindex', isActive ? '0' : '-1');
  });
}

export function bindRadioGroupKeys(containerEl, itemSelector, onActivate) {
  if (!containerEl) return () => {};
  const onKeyDown = (e) => {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    const current = e.target.closest(itemSelector);
    if (!current || !containerEl.contains(current)) return;
    const items = Array.from(containerEl.querySelectorAll(itemSelector)).filter((el) => !el.hidden && !el.disabled);
    if (items.length <= 1) return;
    const idx = items.indexOf(current);
    if (idx < 0) return;

    e.preventDefault();
    let nextIdx = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextIdx = (idx + 1) % items.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') nextIdx = (idx - 1 + items.length) % items.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = items.length - 1;

    const nextEl = items[nextIdx];
    syncRadioGroupTabIndex(items, nextEl);
    onActivate(nextEl);
    nextEl.focus();
  };
  containerEl.addEventListener('keydown', onKeyDown);
  return () => containerEl.removeEventListener('keydown', onKeyDown);
}

// --- WAI-ARIA Dialog Focus Trap + Background Inertness ---
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export function createModalFocusTrap(modalEl, backgroundEls = []) {
  let active = false;
  let restoreEl = null;

  function getFocusable() {
    if (!modalEl) return [];
    return Array.from(modalEl.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
      (el) => !el.hidden && !el.closest('[hidden]') && el.offsetParent !== null
    );
  }

  function onKeyDown(e) {
    if (!active || e.key !== 'Tab') return;
    const list = getFocusable();
    if (list.length === 0) {
      e.preventDefault();
      return;
    }
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first || !modalEl.contains(document.activeElement)) {
        e.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last || !modalEl.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
    }
  }

  return {
    activate(initialFocusEl) {
      if (active) return;
      active = true;
      restoreEl = document.activeElement;
      backgroundEls.forEach((el) => {
        if (el && el !== modalEl) el.inert = true;
      });
      document.addEventListener('keydown', onKeyDown);
      const target = initialFocusEl || getFocusable()[0];
      if (target && typeof target.focus === 'function') target.focus();
    },
    deactivate() {
      if (!active) return;
      active = false;
      document.removeEventListener('keydown', onKeyDown);
      backgroundEls.forEach((el) => {
        if (el) el.inert = false;
      });
      if (
        restoreEl &&
        typeof restoreEl.focus === 'function' &&
        restoreEl.offsetParent !== null &&
        !restoreEl.closest('[hidden]')
      ) {
        restoreEl.focus();
      }
      restoreEl = null;
    },
  };
}
