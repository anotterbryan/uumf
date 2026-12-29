// ── SHARED COMPONENTS ── UUMF Website
// Loaded on every page via <script src="assets/js/components.js"></script>

// ── SPECIAL OCCASIONS REGISTRY ──
// Keep this in sync with the "date-special" cards on gatherings.html.
// A special occasion REPLACES the detail line on a matching Fourth Monday,
// or (for Renewal weekends, which don't land on a Fourth Monday) can be
// surfaced on its own when it's the nearest upcoming thing.
// date: 'YYYY-MM-DD' of the occasion itself.
// startTime/endTime (optional, 'HH:MM' 24h local): the real schedule for the
// Add to Calendar event. Defaults to 18:00–21:00 (the standard Fourth Monday
// potluck + discussion window) when left out.
const UUMF_SPECIAL_OCCASIONS = [
  { date: '2026-02-23', icon: '🍽️', label: 'Annual Banquet',     detail: 'Catered banquet replaces the regular potluck — Hillcrest Campus' },
  { date: '2026-04-17', icon: '🌲', label: 'Spring Renewal Weekend', detail: 'Fri Apr 17 – Sun Apr 19 · Camp de Benneville Pines, Angelus Oak, CA', endDate: '2026-04-19', standalone: true, startTime: '18:00', endTime: '12:00', flyer: 'assets/archive/renewals/Spring_2026_Renewal_Flyer.pdf' },
  { date: '2026-12-28', icon: '🪵', label: 'Yule Log Ceremony',  detail: 'A seasonal tradition of reflection and release — Hillcrest Campus', startTime: '17:30', endTime: '20:30', flyer: 'assets/images/yule-log-flyer-2026.jpg' },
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
      flyer: standalone.flyer || null,
    };
  }

  const isToday = fourth.getTime() === today.getTime();
  return {
    label: sameDaySpecial ? sameDaySpecial.label : 'Fourth Monday Gathering',
    dateLine: isToday ? 'Tonight' : `Monday, ${fmt(fourth)}`,
    detail: sameDaySpecial ? sameDaySpecial.detail : 'Potluck at 6pm, discussion 7 to 9pm, Hillcrest Campus Common Room',
    icon: sameDaySpecial ? sameDaySpecial.icon : null,
    isToday,
    flyer: sameDaySpecial ? (sameDaySpecial.flyer || null) : null,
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
    labelEl.textContent = (g.icon && !document.body.classList.contains('uu') ? g.icon + ' ' : '') + g.label;
  }
  // Make the band tappable: a special occasion with a flyer opens the flyer,
  // anything else opens the calendar. Add `flyer: 'path'` to a special in
  // UUMF_SPECIAL_OCCASIONS to give it one.
  const linkEl = document.querySelector('.next-gathering-link');
  if (linkEl) {
    linkEl.href = g.flyer || 'gatherings.html#dates';
    if (g.flyer) { linkEl.target = '_blank'; linkEl.rel = 'noopener'; } else { linkEl.removeAttribute('target'); }
    linkEl.setAttribute('aria-label', (g.flyer ? 'Open the flyer: ' : 'See the full calendar: ') + g.label + ', ' + g.dateLine);
    const hint = linkEl.querySelector('.next-gathering-hint');
    if (hint) hint.textContent = g.flyer ? (/\.pdf$/i.test(g.flyer) ? 'Open the flyer (PDF)' : 'Open the flyer') : 'See the full calendar';
  }
  if (g.isToday) {
    const card = dateEl.closest('.next-gathering');
    if (card) card.classList.add('is-today');
  }

  // Drop an "Add to Calendar" button in next to the date, built from the
  // same computed event — so it's always the right date, with no manual
  // upkeep as months and special occasions roll by.
  const calSlot = document.querySelector('.next-gathering-cal-slot');
  if (calSlot) {
    // nextGathering() only gives us display strings, so recompute the
    // concrete start/end here the same way it derived the date itself.
    const today = uumfDateOnly(new Date());
    let y = today.getFullYear(), m = today.getMonth();
    const getFourthMonday = (y, m) => { const first = new Date(y, m, 1); const firstMon = 1 + (8 - first.getDay()) % 7; return new Date(y, m, firstMon + 21); };
    let fourth = getFourthMonday(y, m);
    if (fourth < today) { m++; if (m > 11) { m = 0; y++; } fourth = getFourthMonday(y, m); }
    const fourthISO = fourth.toISOString().slice(0,10);
    const sameDaySpecial = UUMF_SPECIAL_OCCASIONS.find(o => o.date === fourthISO && !o.standalone);
    const standalone = UUMF_SPECIAL_OCCASIONS
      .filter(o => o.standalone)
      .map(o => ({ ...o, start: uumfParseISO(o.date), end: uumfParseISO(o.endDate || o.date) }))
      .find(o => o.end >= today && o.start <= fourth);

    const pad = n => String(n).padStart(2,'0');
    const iso = (d, hm) => { const [h,mi] = hm.split(':').map(Number); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(h)}:${pad(mi)}`; };
    let start, end;
    if (standalone && standalone.start <= fourth) {
      start = iso(standalone.start, standalone.startTime || '18:00');
      end   = iso(standalone.end, standalone.endTime || '12:00');
    } else if (sameDaySpecial) {
      start = iso(fourth, sameDaySpecial.startTime || '18:00');
      end   = iso(fourth, sameDaySpecial.endTime || '21:00');
    } else {
      start = iso(fourth, '18:00');
      end   = iso(fourth, '21:00');
    }
    calSlot.appendChild(uumfBuildAddToCalendar({
      title: g.label,
      description: g.detail,
      location: 'Common Room, Hillcrest Campus, First Unitarian Universalist Church of San Diego, 4190 Front St, San Diego, CA 92103',
      start, end,
    }));
    calSlot.appendChild(uumfBuildScheduleButton());
  }
});

// ── ADD TO CALENDAR ──
// Builds a <details> dropdown with a Google Calendar link and a downloadable
// .ics (works for Apple Calendar / Outlook). No external libraries — just a
// client-side ICS file and a prefilled Google Calendar URL.
function uumfPad2(n) { return String(n).padStart(2, '0'); }

function uumfICSStamp(dateStr) {
  // dateStr: 'YYYY-MM-DDTHH:MM' in local time (floating time — correct for
  // a single-city event like ours, no timezone conversion needed).
  const [datePart, timePart] = dateStr.split('T');
  return datePart.replace(/-/g, '') + 'T' + timePart.replace(':', '') + '00';
}

function uumfBuildICS({ title, description, location, start, end }) {
  const esc = s => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const uid = 'uumf-' + Math.random().toString(36).slice(2) + '-' + Date.now() + '@anotterbryan.github.io';
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//UUMF//Website//EN', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:' + uid,
    'DTSTAMP:' + stamp,
    'DTSTART:' + uumfICSStamp(start),
    'DTEND:' + uumfICSStamp(end),
    'SUMMARY:' + esc(title),
    'DESCRIPTION:' + esc(description),
    'LOCATION:' + esc(location),
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
}

function uumfGoogleCalURL({ title, description, location, start, end }) {
  const fmt = s => uumfICSStamp(s);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title || '',
    dates: fmt(start) + '/' + fmt(end),
    details: description || '',
    location: location || '',
  });
  return 'https://calendar.google.com/calendar/render?' + params.toString();
}

function uumfDownloadICS(event) {
  const ics = uumfBuildICS(event);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = (event.title || 'event').replace(/[^a-z0-9]+/gi, '-').toLowerCase() + '.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

// Builds a ready-to-insert <details class="add-to-cal"> element for one event.
function uumfBuildAddToCalendar(event) {
  const details = document.createElement('details');
  details.className = 'add-to-cal no-print';
  const summary = document.createElement('summary');
  summary.textContent = '+ Add to Calendar';
  const menu = document.createElement('div');
  menu.className = 'add-to-cal-menu';

  const gLink = document.createElement('a');
  gLink.href = uumfGoogleCalURL(event);
  gLink.target = '_blank';
  gLink.rel = 'noopener';
  gLink.textContent = 'Google Calendar';

  const iBtn = document.createElement('button');
  iBtn.type = 'button';
  iBtn.textContent = 'Apple / Outlook (.ics)';
  iBtn.addEventListener('click', () => { uumfDownloadICS(event); details.open = false; });

  menu.appendChild(gLink);
  menu.appendChild(iBtn);
  details.appendChild(summary);
  details.appendChild(menu);

  // Close if a click lands outside this dropdown
  document.addEventListener('click', (e) => {
    if (details.open && !details.contains(e.target)) details.open = false;
  });

  return details;
}

// Wires up any Add-to-Calendar buttons declared directly in HTML via
// data-* attributes: <details class="add-to-cal" data-title="…"
// data-description="…" data-location="…" data-start="YYYY-MM-DDTHH:MM"
// data-end="YYYY-MM-DDTHH:MM"><summary>+ Add to Calendar</summary></details>
function initStaticAddToCalendar() {
  document.querySelectorAll('.add-to-cal[data-start]').forEach(el => {
    const event = {
      title: el.dataset.title,
      description: el.dataset.description,
      location: el.dataset.location,
      start: el.dataset.start,
      end: el.dataset.end,
    };
    const menu = document.createElement('div');
    menu.className = 'add-to-cal-menu';

    const gLink = document.createElement('a');
    gLink.href = uumfGoogleCalURL(event);
    gLink.target = '_blank';
    gLink.rel = 'noopener';
    gLink.textContent = 'Google Calendar';

    const iBtn = document.createElement('button');
    iBtn.type = 'button';
    iBtn.textContent = 'Apple / Outlook (.ics)';
    iBtn.addEventListener('click', () => { uumfDownloadICS(event); el.open = false; });

    menu.appendChild(gLink);
    menu.appendChild(iBtn);
    el.appendChild(menu);

    document.addEventListener('click', (e) => {
      if (el.open && !el.contains(e.target)) el.open = false;
    });
  });
}

// ── ADD THE WHOLE SCHEDULE ──
// One button that adds every Fourth Monday going forward (as a repeating
// event) plus each upcoming special occasion from UUMF_SPECIAL_OCCASIONS.
// Nothing to maintain: new dates added to that list appear automatically.
const UUMF_LOCATION = 'Common Room, Hillcrest Campus, First Unitarian Universalist Church of San Diego, 4190 Front St, San Diego, CA 92103';
const UUMF_REGULAR_DETAIL = 'Potluck at 6pm, check-in and discussion 7 to 9pm. Most meetings are also on Zoom.';

function uumfFourthMonday(y, m) { const first = new Date(y, m, 1); return new Date(y, m, 1 + (8 - first.getDay()) % 7 + 21); }
function uumfNextFourthMonday() {
  const today = uumfDateOnly(new Date());
  let y = today.getFullYear(), m = today.getMonth(), d = uumfFourthMonday(y, m);
  if (d < today) { m++; if (m > 11) { m = 0; y++; } d = uumfFourthMonday(y, m); }
  return d;
}
function uumfLocalISO(d, hm) { const [h, mi] = hm.split(':').map(Number); return d.getFullYear() + '-' + uumfPad2(d.getMonth() + 1) + '-' + uumfPad2(d.getDate()) + 'T' + uumfPad2(h) + ':' + uumfPad2(mi); }

function uumfBuildScheduleICS() {
  const esc = t => String(t || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const today = uumfDateOnly(new Date());
  const upcoming = UUMF_SPECIAL_OCCASIONS.filter(o => uumfParseISO(o.endDate || o.date) >= today);
  const sameDay = upcoming.filter(o => !o.standalone);
  // The series must not start on a day that is excluded, so begin at the first
  // Fourth Monday that isn't replaced by a special occasion.
  let first = uumfNextFourthMonday();
  while (sameDay.some(o => o.date === uumfLocalISO(first, '00:00').slice(0, 10))) first = uumfFourthMonday(first.getFullYear() + (first.getMonth() === 11 ? 1 : 0), (first.getMonth() + 1) % 12);
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//UUMF//Website//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:UU Men\u2019s Fellowship'];
  const ev = (uid, title, detail, start, end, extra) => lines.push('BEGIN:VEVENT', 'UID:' + uid + '@anotterbryan.github.io', 'DTSTAMP:' + stamp,
    'DTSTART:' + uumfICSStamp(start), 'DTEND:' + uumfICSStamp(end), ...(extra || []), 'SUMMARY:' + esc(title), 'DESCRIPTION:' + esc(detail), 'LOCATION:' + esc(UUMF_LOCATION), 'END:VEVENT');
  // Repeating series: every Fourth Monday, minus days a special occasion replaces it
  const ex = sameDay.map(o => 'EXDATE:' + uumfICSStamp(o.date + 'T18:00'));
  ev('uumf-fourth-monday', 'UUMF Fourth Monday Gathering', UUMF_REGULAR_DETAIL, uumfLocalISO(first, '18:00'), uumfLocalISO(first, '21:00'), ['RRULE:FREQ=MONTHLY;BYDAY=4MO', ...ex]);
  upcoming.forEach(o => {
    const s = uumfParseISO(o.date), e = uumfParseISO(o.endDate || o.date);
    ev('uumf-' + o.date, o.label, o.detail, uumfLocalISO(s, o.startTime || '18:00'), uumfLocalISO(e, o.endTime || (o.standalone ? '12:00' : '21:00')));
  });
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

function uumfBuildScheduleButton() {
  const first = uumfNextFourthMonday();
  const details = document.createElement('details');
  details.className = 'add-to-cal add-schedule no-print';
  const summary = document.createElement('summary');
  summary.textContent = '+ Add the whole schedule';
  const menu = document.createElement('div');
  menu.className = 'add-to-cal-menu';
  const g = document.createElement('a');
  g.target = '_blank'; g.rel = 'noopener';
  g.textContent = 'Google Calendar (every Fourth Monday)';
  g.href = uumfGoogleCalURL({ title: 'UUMF Fourth Monday Gathering', description: UUMF_REGULAR_DETAIL, location: UUMF_LOCATION, start: uumfLocalISO(first, '18:00'), end: uumfLocalISO(first, '21:00') })
    + '&recur=' + encodeURIComponent('RRULE:FREQ=MONTHLY;BYDAY=4MO') + '&ctz=America%2FLos_Angeles';
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = 'Apple / Outlook (.ics, with special dates)';
  b.addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([uumfBuildScheduleICS()], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'uumf-schedule.ics';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2000); details.open = false;
  });
  menu.append(g, b); details.append(summary, menu);
  document.addEventListener('click', e => { if (details.open && !details.contains(e.target)) details.open = false; });
  return details;
}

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
  if (!links) return;

  if (toggle) toggle.addEventListener('click', () => links.classList.toggle('open'));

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
  initStaticAddToCalendar();
});
