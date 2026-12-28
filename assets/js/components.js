// ── SHARED COMPONENTS ── UUMF Website
// Loaded on every page via <script src="assets/js/components.js"></script>

// ── SPECIAL OCCASIONS REGISTRY ──
// Keep this in sync with the "date-special" cards on gatherings.html.
// A special occasion REPLACES the detail line on a matching Fourth Monday,
// or (for Renewal weekends, which don't land on a Fourth Monday) can be
// surfaced on its own when it's the nearest upcoming thing.
// date: 'YYYY-MM-DD' of the occasion itself.
const UUMF_SPECIAL_OCCASIONS = [
  { date: '2026-02-23', icon: '🍽️', label: 'Annual Banquet',     detail: 'Catered banquet replaces the regular potluck — Hillcrest Campus' },
  { date: '2026-04-17', icon: '🌲', label: 'Spring Renewal Weekend', detail: 'Fri Apr 17 – Sun Apr 19 · Camp de Benneville Pines, Angelus Oak, CA', endDate: '2026-04-19', standalone: true },
  { date: '2026-12-28', icon: '🪵', label: 'Yule Log Ceremony',  detail: 'A seasonal tradition of reflection and release — Hillcrest Campus' },
];

function uumfDateOnly(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function uumfParseISO(s) { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); }

// ── AUTO-POPULATE NEXT GATHERING ──
// Returns the nearest upcoming thing worth telling someone about: either
// the next Fourth Monday (decorated with a same-day special occasion, if
// any), or a standalone event like a Renewal weekend if it falls sooner.
function nextGathering() {
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  function getFourthMonday(y, m) {
    const first = new Date(y, m, 1);
    const firstMon = 1 + (8 - first.getDay()) % 7;
    return new Date(y, m, firstMon + 21);
  }
  const today = uumfDateOnly(new Date());

  // Next Fourth Monday on/after today
  let y = today.getFullYear(), m = today.getMonth();
  let fourth = getFourthMonday(y, m);
  if (fourth < today) {
    m++; if (m > 11) { m = 0; y++; }
    fourth = getFourthMonday(y, m);
  }

  // Does a special occasion land ON that Fourth Monday?
  const fourthISO = fourth.toISOString().slice(0,10);
  const sameDaySpecial = UUMF_SPECIAL_OCCASIONS.find(o => o.date === fourthISO && !o.standalone);

  // Any standalone occasion (e.g. a Renewal weekend) happening sooner than
  // that Fourth Monday — including one already in progress today?
  const standalone = UUMF_SPECIAL_OCCASIONS
    .filter(o => o.standalone)
    .map(o => ({ ...o, start: uumfParseISO(o.date), end: uumfParseISO(o.endDate || o.date) }))
    .find(o => o.end >= today && o.start <= fourth);

  const fmt = d => `${MONTHS[d.getMonth()]} ${d.getDate()}`;

  if (standalone && standalone.start <= fourth) {
    const inProgress = standalone.start <= today && today <= standalone.end;
    return {
      label: standalone.label,
      dateLine: inProgress ? 'Happening now' : `${fmt(standalone.start)}–${fmt(standalone.end)}, ${standalone.start.getFullYear()}`,
      detail: standalone.detail,
      icon: standalone.icon,
      isToday: inProgress,
    };
  }

  const isToday = fourth.getTime() === today.getTime();
  return {
    label: sameDaySpecial ? sameDaySpecial.label : 'Fourth Monday Gathering',
    dateLine: isToday ? 'Tonight' : `Monday, ${fmt(fourth)}`,
    detail: sameDaySpecial ? sameDaySpecial.detail : 'Potluck 6pm · Discussion 7–9pm · Hillcrest Campus, Common Room',
    icon: sameDaySpecial ? sameDaySpecial.icon : null,
    isToday,
  };
}

// Call on pages that have a .next-gathering-date element
document.addEventListener('DOMContentLoaded', () => {
  const dateEl  = document.querySelector('.next-gathering-date');
  const labelEl = document.querySelector('.next-gathering-label');
  const detailEl = document.querySelector('.next-gathering-detail');
  if (!dateEl) return;

  const g = nextGathering();
  dateEl.textContent = g.dateLine;
  if (detailEl) detailEl.textContent = g.detail;
  if (labelEl) {
    labelEl.textContent = (g.icon ? g.icon + ' ' : '') + g.label;
  }
  if (g.isToday) {
    const card = dateEl.closest('.next-gathering');
    if (card) card.classList.add('is-today');
  }
});

// ── DISPLAY MODE (Color / Minimal / B&W) ──
// Applied as early as possible via an inline script in each page's <head>
// (see UUMF_APPLY_THEME below) to avoid a flash of the wrong theme; this
// just wires up the toggle buttons once the nav partial has loaded.
function uumfSetTheme(mode) {
  if (mode === 'color') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', mode);
  }
  try { localStorage.setItem('uumf-theme', mode); } catch (e) {}
}

function initThemeToggle() {
  const group = document.getElementById('themeToggle');
  if (!group) return;
  const current = document.documentElement.getAttribute('data-theme') || 'color';
  const buttons = group.querySelectorAll('[data-theme-btn]');
  buttons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.themeBtn === current);
    btn.addEventListener('click', () => {
      uumfSetTheme(btn.dataset.themeBtn);
      buttons.forEach(b => b.classList.toggle('active', b === btn));
    });
  });
}

// ── NAV TOGGLE + ACTIVE LINK ──
function initNav() {
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  initThemeToggle();
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => links.classList.toggle('open'));

  links.querySelectorAll('a').forEach(a => {
    // Close mobile nav on link click
    a.addEventListener('click', () => links.classList.remove('open'));

    // Highlight active page
    const href = a.getAttribute('href');
    const path = window.location.pathname;
    const filename = path.split('/').pop() || 'index.html';
    if (href === filename || (href === 'index.html' && (filename === '' || filename === '/'))) {
      a.classList.add('active');
    }
  });
}

// ── SCROLL REVEAL ──
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ── SONG ACCORDION ──
// Called via onclick="toggleSong(this)" on .song-card-header elements
window.toggleSong = function(header) {
  const card = header.parentElement; // .song-card-full
  const isOpen = card.classList.contains('open');
  document.querySelectorAll('.song-card-full.open').forEach(c => c.classList.remove('open'));
  if (!isOpen) card.classList.add('open');
};

// ── PARTIAL LOADER ──
function loadPartials(navPath, footerPath) {
  navPath    = navPath    || 'assets/partials/nav.html';
  footerPath = footerPath || 'assets/partials/footer.html';

  const navEl    = document.getElementById('nav-placeholder');
  const footerEl = document.getElementById('footer-placeholder');

  if (navEl) {
    fetch(navPath)
      .then(r => r.text())
      .then(html => {
        navEl.innerHTML = html;
        initNav();
      })
      .catch(() => {
        // Fallback for environments where fetch of local files fails
        navEl.style.height = '64px';
      });
  }

  if (footerEl) {
    fetch(footerPath)
      .then(r => r.text())
      .then(html => { footerEl.innerHTML = html; });
  }
}

// ── AUTO-INIT ──
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
});
