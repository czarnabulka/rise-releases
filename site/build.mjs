// Writes docs/index.html (Polish) and docs/en/index.html (English). Run: node site/build.mjs
// With each release, add a line to `news` in both languages and drop the oldest one.
import { writeFileSync } from 'node:fs';
const SITE = 'https://czarnabulka.github.io/rise-releases/', REPO = 'https://github.com/czarnabulka/rise-releases', GET = REPO + '/raw/main/Rise-setup.exe';
const k = (t) => `<kbd>${t}</kbd>`;
const TEXT = {
  pl: {
    title: 'Rise, lekki odtwarzacz do Spotify na Windows', about: 'Rise odtwarza muzykę ze Spotify w osobnym, lekkim oknie. Ma kolejkę, teksty piosenek, podsumowanie słuchania i wspólne słuchanie ze znajomymi. Za darmo, na Windows, dla kont Premium.',
    nav: [['#funkcje', 'Funkcje'], ['#instalacja', 'Instalacja'], ['#zmiany', 'Zmiany']], other: ['English', 'en', 'en/index.html'],
    h1: 'Lekki odtwarzacz do Spotify na Windows', lead: 'Rise korzysta z Twojego konta Spotify Premium i pokazuje kolejkę, tekst i bibliotekę w jednym oknie. Jest darmowy.',
    get: 'Pobierz dla Windows', need: 'Windows 64-bit, 2,6 MB', version: 'Wersja',
    pick: 'Kolory okna pochodzą z okładki granego utworu. Zmień utwór, żeby zobaczyć różnicę.', covers: ['Paper Lanterns', 'Northbound', 'Warm Static', 'Slow Orbit'], home: 'Okno Rise: strona główna, tekst piosenki i kolejka',
    queue: ['Kolejka', 'Zawsze widoczna obok tego, co przeglądasz. Dodany utwór trafia do niej od razu, bez przechodzenia na inną stronę.', 'Kolejka z sześcioma utworami', [['Przeciąganie', 'Zmieniasz kolejność albo upuszczasz na listę cały album lub playlistę.'], ['Zaznaczanie kilku utworów', 'Przenosisz lub usuwasz je razem. Powtórki usuniesz jednym poleceniem.'], ['Odkładanie na bok', 'Zachowujesz całą kolejkę i wracasz do niej później.']]],
    full: ['Teksty piosenek', `Przewijają się razem z utworem, w panelu albo na pełnym ekranie (${k('F')}). Pochodzą z otwartej bazy LRCLIB, więc przy mniej znanych utworach może ich brakować.`, 'Pełny ekran z okładką i tekstem piosenki'],
    together: ['Wspólne słuchanie', 'W zakładce Znajomi widać, co gra u innych użytkowników Rise. Możesz dołączyć do kogoś i słuchać tego samego w tym samym momencie, ze wspólną kolejką. Każdy odtwarza muzykę z własnego konta Premium.', 'Zakładka Znajomi podczas wspólnego słuchania'],
    summary: ['Podsumowanie słuchania', 'Czas, wykonawcy, utwory i pory dnia za wybrany miesiąc, rok lub cały okres. Starsze lata wczytasz z plików z historią, które Spotify wysyła na prośbę.', 'Podsumowanie grudnia 2026 z wykresem dni'],
    keys: ['Skróty klawiszowe', [[k('Ctrl') + ' ' + k('K'), 'Szybkie wyszukiwanie i polecenia'], [k('F'), 'Pełny ekran'], [k('M'), 'Mały odtwarzacz na wierzchu innych okien'], [k('R'), 'Powtarzanie utworu'], [k('Q') + ' ' + k('L') + ' ' + k('I'), 'Kolejka, tekst, informacje o utworze'], [k('Ctrl') + ' ' + k('←') + ' ' + k('→'), 'Poprzedni i następny utwór'], ['Klawisze multimedialne', 'Działają też wtedy, gdy okno jest schowane']]],
    facts: ['Informacje techniczne', [['System', 'Windows, 64-bit. Nie ma wersji na Maca ani na telefon.'], ['Konto', 'Spotify Premium. Darmowe konto nie wystarczy, bo wymaga tego odtwarzacz Spotify.'], ['Pamięć', 'Około 115 MB podczas przewijania długiej playlisty, według licznika w oknie Rise (jeden komputer, grudzień 2026).'], ['Dźwięk', 'Odtwarza go Soloist, oficjalny odtwarzacz Spotify bez okna. Jakość wybierasz w ustawieniach.'], ['Aktualizacje', 'Rise sam proponuje nową wersję i odrzuca pliki, których podpis się nie zgadza.'], ['Prywatność', 'Zakładka Znajomi jest wyłączona, dopóki jej nie włączysz. Wiadomości są szyfrowane i przechodzą przez publiczną usługę ntfy.sh.'], ['Języki', 'Polski i angielski']]],
    steps: ['Instalacja', 'Robisz to raz. W ostatnim kroku przyda się zwykła aplikacja Spotify.', [['Uruchom pobrany plik', 'Windows może ostrzec przed nieznanym wydawcą, bo Rise nie ma płatnego certyfikatu. Wybierz „Więcej informacji”, a potem „Uruchom mimo to”.'], ['Wklej zaproszenie i zaloguj się do Spotify', 'Zaproszenie dostaniesz od znajomego, który ma Rise. Ta osoba musi też dodać Twój e-mail w panelu Spotify, więc dostęp może pojawić się po chwili.'], ['Wklej klucz odtwarzacza', 'Rise otworzy stronę Spotify, na której go wygenerujesz. Nie wysyłaj go nikomu.'], ['Połącz odtwarzacz', 'W aplikacji Spotify, w tej samej sieci, włącz dowolny utwór, otwórz listę urządzeń i wybierz „Rise”.']], '<b>Bez zaproszenia</b> wybierz w Rise „Nie mam zaproszenia” i załóż własną, darmową aplikację w panelu Spotify dla programistów. Kolejne kroki są opisane w oknie. Z jednego zaproszenia może skorzystać 5 osób, bo taki limit ustala Spotify.', 'Pierwsze okno konfiguracji Rise'],
    log: 'Zmiany', news: [['0.25.1', '2 stycznia 2027', 'Wspólne statystyki ze znajomymi: quiz, wyróżnienia, dopasowanie gustów i wspólna playlista.'], ['0.24.0', '2 stycznia 2027', 'Wygląd dopasowany do okładki: rozmyta okładka w tle i jej prawdziwe kolory w całym oknie.'], ['0.23.0', '2 stycznia 2027', 'Wysyłanie utworów, albumów i playlist do znajomych.'], ['0.22.0', '1 stycznia 2027', 'Powtarzanie jednego utworu z paska, z menu albo klawiszem R.'], ['0.21.0', '31 grudnia 2026', 'Wspólne słuchanie ze znajomymi i jedna kolejka dla wszystkich.'], ['0.20.0', '31 grudnia 2026', 'Jedno zaproszenie do pobrania, konfiguracji i dodania do znajomych. Dodawanie do biblioteki z menu.']],
    legal: 'Rise to niezależny projekt, niezwiązany ze Spotify AB. Spotify jest znakiem towarowym Spotify AB. Utwory, wykonawcy i okładki na obrazkach są zmyślone.',
  },
  en: {
    title: 'Rise, a light Spotify player for Windows', about: 'Rise plays your Spotify music in its own light window, with a queue, lyrics, a listening summary and listening together with friends. Free, for Windows and Premium accounts.',
    nav: [['#features', 'Features'], ['#install', 'Install'], ['#changes', 'Changes']], other: ['Polski', 'pl', '../index.html'],
    h1: 'A light Spotify player for Windows', lead: 'Rise uses your Spotify Premium account and shows the queue, lyrics and your library in one window. It is free.',
    get: 'Download for Windows', need: '64-bit Windows, 2.6 MB', version: 'Version',
    pick: 'The window takes its colors from the cover of the song. Change the song to see the difference.', covers: ['Paper Lanterns', 'Northbound', 'Warm Static', 'Slow Orbit'], home: 'The Rise window: home page, lyrics and the queue',
    queue: ['Queue', 'Always in view next to whatever you browse. A song you add lands in it at once, without going to another page.', 'The queue with six songs', [['Dragging', 'Change the order, or drop a whole album or playlist onto the list.'], ['Selecting several songs', 'Move or remove them together. One command removes repeats.'], ['Setting it aside', 'Keep the whole queue and come back to it later.']]],
    full: ['Lyrics', `They scroll with the song, in a panel or on the full screen (${k('F')}). They come from the open LRCLIB database, so less known songs may have none.`, 'Full screen with the cover and lyrics'],
    together: ['Listening together', 'The Friends tab shows what other people who use Rise are playing. You can join someone and hear the same thing at the same moment, with a shared queue. Everyone plays the music from their own Premium account.', 'The Friends tab while listening together'],
    summary: ['Listening summary', 'Time, artists, songs and hours of the day for a month, a year or the whole period. Earlier years load from the history files Spotify sends on request.', 'Summary of December 2026 with a chart of days'],
    keys: ['Keyboard shortcuts', [[k('Ctrl') + ' ' + k('K'), 'Quick search and commands'], [k('F'), 'Full screen'], [k('M'), 'Small player on top of other windows'], [k('R'), 'Repeat the song'], [k('Q') + ' ' + k('L') + ' ' + k('I'), 'Queue, lyrics, song info'], [k('Ctrl') + ' ' + k('←') + ' ' + k('→'), 'Previous and next song'], ['Media keys', 'Work even when the window is hidden']]],
    facts: ['Technical details', [['System', '64-bit Windows. There is no version for Mac or phones.'], ['Account', 'Spotify Premium. A free account is not enough, because Spotify’s player requires Premium.'], ['Memory', 'About 115 MB while scrolling a long playlist, by the counter in the Rise window (one computer, December 2026).'], ['Sound', 'Played by Soloist, Spotify’s official windowless player. You choose the quality in the settings.'], ['Updates', 'Rise offers new versions by itself and refuses files whose signature is wrong.'], ['Privacy', 'The Friends tab is off until you turn it on. Messages are encrypted and travel through the public service ntfy.sh.'], ['Languages', 'English and Polish']]],
    steps: ['Installation', 'You do this once. Keep the normal Spotify app at hand for the last step.', [['Run the downloaded file', 'Windows may warn about an unknown publisher, because Rise has no paid certificate. Choose “More info”, then “Run anyway”.'], ['Paste the invitation and sign in to Spotify', 'You get the invitation from a friend who has Rise. They also have to add your email in Spotify’s dashboard, so access may take a moment.'], ['Paste the player key', 'Rise opens the Spotify page where you generate it. Do not send it to anyone.'], ['Link the player', 'In the Spotify app, on the same network, play any song, open the list of devices and choose “Rise”.']], '<b>Without an invitation</b>, choose “I have no invitation” in Rise and create your own free app in Spotify’s developer dashboard. The window describes the steps. One invitation works for 5 people, a limit set by Spotify.', 'The first setup window of Rise'],
    log: 'Changes', news: [['0.25.1', '2 January 2027', 'Shared stats with friends: a quiz, awards, how well tastes match and a shared playlist.'], ['0.24.0', '2 January 2027', 'A look that matches the cover: the blurred cover as the background and its real colors in the whole window.'], ['0.23.0', '2 January 2027', 'Sending songs, albums and playlists to friends.'], ['0.22.0', '1 January 2027', 'Repeat one song from the bar, from a menu or with the R key.'], ['0.21.0', '31 December 2026', 'Listening together with friends, with one queue for everybody.'], ['0.20.0', '31 December 2026', 'One invitation for downloading, setup and becoming friends. Adding to the library from menus.']],
    legal: 'Rise is an independent project, not affiliated with Spotify AB. Spotify is a trademark of Spotify AB. The songs, artists and covers in the pictures are made up.',
  },
};
const ART = {
  0: '<path d="M0 0H100V100H0Z" fill="#ff8f7a"/><circle cx="60" cy="40" r="22" fill="#ffe0b8"/><path d="M0 60Q30 46 60 60T100 56V100H0Z" fill="#1f6f78"/>',
  1: '<path d="M0 0H100V100H0Z" fill="#24407a"/><circle cx="50" cy="54" r="24" fill="#f3d9e4"/><ellipse cx="50" cy="54" rx="42" ry="9" fill="none" stroke="#7fb4f0" stroke-width="4" transform="rotate(-18 50 54)"/><path d="M26 54a24 24 0 0 1 48 0" fill="#f3d9e4" transform="rotate(-18 50 54)"/>',
  2: '<path d="M0 0H100V100H0Z" fill="#dff0c8"/><path d="M50 100V18" stroke="#2f7d4f" stroke-width="3"/><path d="M50 82C22 82 14 62 14 52C38 50 50 64 50 82ZM50 60C78 60 86 40 86 30C62 28 50 42 50 60ZM50 42C32 42 26 28 26 20C42 20 50 30 50 42Z" fill="#2f7d4f"/><circle cx="74" cy="72" r="9" fill="#f29ab0"/>',
  6: '<path d="M0 0H100V100H0Z" fill="#f08a24"/><path d="M22 100V44a28 28 0 0 1 56 0V100Z" fill="#ffd9a0"/><path d="M36 100V48a14 14 0 0 1 28 0V100Z" fill="#8c2f1b"/>',
};
const page = (l) => {
  const t = TEXT[l], up = l === 'pl' ? '' : '../', [f, i, c] = t.nav.map(([id]) => id.slice(1)), here = SITE + (l === 'pl' ? '' : 'en/');
  const pic = (n, alt, w, h) => `<img src="${up}img/${n}-${l}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy">`;
  const row = (h, p, body) => `<div class="row"><div><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div><div>${body}</div></div>`;
  const list = (l) => l.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`);
  const table = (l, c = "") => `<dl class="table${c}">${list(l).map((r) => `<div>${r}</div>`).join('')}</dl>`;
  return `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${t.title}</title>
<meta name="description" content="${t.about}">
<link rel="canonical" href="${here}">
<link rel="alternate" hreflang="pl" href="${SITE}"><link rel="alternate" hreflang="en" href="${SITE}en/">
<meta property="og:type" content="website"><meta property="og:url" content="${here}"><meta property="og:title" content="${t.title}"><meta property="og:description" content="${t.about}"><meta property="og:image" content="${SITE}img/card-${l}.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}rise.svg" type="image/svg+xml">
<link rel="stylesheet" href="${up}style.css">
</head>
<body>
<header class="in">
  <nav class="bar">
    <a class="logo" href="#"><svg viewBox="117 122 286 262" aria-hidden="true"><path d="M118 162a34 34 0 0 1 34-34h28a34 34 0 0 1 34 34v188a34 34 0 0 1-34 34h-28a34 34 0 0 1-34-34z"/><path d="M234 206a84 84 0 0 1 168 0a14 14 0 0 1-14 14h-140a14 14 0 0 1-14-14z"/></svg>Rise</a>
    ${t.nav.map(([h, n]) => `<a class="hide" href="${h}">${n}</a>`).join('')}<a href="${REPO}">GitHub</a><a href="${t.other[2]}" lang="${t.other[1]}" hreflang="${t.other[1]}">${t.other[0]}</a>
  </nav>
  <div class="intro"><h1>${t.h1}</h1><div><p>${t.lead}</p><div class="get"><a class="btn" href="${GET}">${t.get}</a><small>${t.version} <span id="ver">${t.news[0][0]}</span><br>${t.need}</small></div></div></div>
  <picture class="win" style="display:block"><source id="small" media="(max-width:700px)" srcset="${up}img/narrow0-${l}.webp" width="800" height="1391"><img id="big" src="${up}img/home0-${l}.webp" alt="${t.home}" width="2200" height="1375" fetchpriority="high"></picture>
  <div class="pick"><p>${t.pick}</p><div>${[0, 1, 2, 6].map((n, x) => `<button type="button" data-n="${n}" aria-pressed="${!x}" aria-label="${t.covers[x]}" title="${t.covers[x]}"><svg viewBox="0 0 100 100" aria-hidden="true">${ART[n]}</svg></button>`).join('')}</div></div>
</header>
<main class="in">
<section id="${f}">
${row(t.queue[0], t.queue[1], `<div class="half">${pic('queue', t.queue[2], 836, 994)}<dl>${list(t.queue[3]).join('')}</dl></div>`)}
${row(t.full[0], t.full[1], pic('full', t.full[2], 1800, 1125))}
${row(t.together[0], t.together[1], pic('together', t.together[2], 1500, 1124))}
${row(t.summary[0], t.summary[1], pic('summary', t.summary[2], 1500, 1112))}
${row(t.keys[0], '', table(t.keys[1], ' keys'))}
${row(t.facts[0], '', table(t.facts[1]))}
</section>
<section id="${i}">
${row(t.steps[0], t.steps[1], `<ol class="steps">${t.steps[2].map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>${pic('setup', t.steps[4], 1500, 918)}<p class="note">${t.steps[3]}</p>`)}
</section>
<section id="${c}">
${row(t.log, '', `<dl class="table">${t.news.map(([v, d, p]) => `<div><dt>${v}</dt><dd>${p}<br><small>${d}</small></dd></div>`).join('')}</dl>`)}
</section>
</main>
<footer><div class="in"><p>${t.legal}</p><a href="${REPO}">GitHub</a></div></footer>
<script>
{
  const big = document.getElementById('big'), small = document.getElementById('small'), set = document.querySelectorAll('.pick button');
  set.forEach((b) => b.onclick = () => {
    big.src = '${up}img/home' + b.dataset.n + '-${l}.webp'; small.srcset = '${up}img/narrow' + b.dataset.n + '-${l}.webp';
    set.forEach((o) => o.setAttribute('aria-pressed', o === b));
  });
  // The version on offer, from the file Rise itself reads.
  fetch('https://raw.githubusercontent.com/czarnabulka/rise-releases/main/latest.json').then((r) => r.json()).then((v) => { if (/^[\\d.]+$/.test(v.version)) document.getElementById('ver').textContent = v.version; }).catch(() => {});
}
</script>
</body>
</html>
`;
};
const docs = import.meta.dirname + '/../docs/';
writeFileSync(docs + 'index.html', page('pl')); writeFileSync(docs + 'en/index.html', page('en'));
