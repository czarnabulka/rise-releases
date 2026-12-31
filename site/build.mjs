// Writes docs/index.html (Polish) and docs/en/index.html (English). Run: node site/build.mjs
import { writeFileSync } from 'node:fs';
const SITE = 'https://czarnabulka.github.io/rise-releases/', REPO = 'https://github.com/czarnabulka/rise-releases', GET = REPO + '/raw/main/Rise-setup.exe';
const TEXT = {
  pl: {
    title: 'Rise, lekki odtwarzacz do Spotify na Windows', about: 'Rise odtwarza muzykę ze Spotify w lekkim, płynnym oknie: z kolejką, tekstami piosenek i słuchaniem razem ze znajomymi. Za darmo, na Windows, dla kont Premium.',
    nav: [['#funkcje', 'Funkcje'], ['#instalacja', 'Instalacja'], ['#pytania', 'Pytania']], other: ['English', 'en', 'en/index.html'],
    h1: 'Lekki odtwarzacz do Spotify na Windows', lead: 'Cała Twoja muzyka ze Spotify w płynnym oknie, które przybiera kolory okładki. Z kolejką pod ręką, tekstami piosenek i słuchaniem razem ze znajomymi.',
    get: 'Pobierz Rise', need: 'Za darmo, na 64-bitowy Windows.<br>Potrzebujesz Spotify Premium.', version: 'Wersja',
    pick: 'Kolory biorą się z okładki. Włącz inną:', covers: ['Zachód słońca', 'Planeta', 'Roślina', 'Brama'], home: 'Okno Rise: strona główna z playlistami, tekst piosenki i kolejka',
    queue: ['Kolejka ułożona po Twojemu', 'Dodajesz utwór jednym kliknięciem, zmieniasz kolejność przeciąganiem i zaznaczasz kilka naraz. Całą kolejkę możesz odłożyć na bok i wrócić do niej później.', 'Kolejka w Rise z sześcioma utworami'],
    full: ['Tekst na cały ekran', 'Słowa przesuwają się razem z piosenką, obok dużej okładki. Teksty pochodzą z otwartej bazy LRCLIB, więc przy części utworów może ich nie być.', 'Widok pełnoekranowy: okładka i tekst piosenki'],
    together: ['Słuchajcie razem', 'Widzisz, co gra u znajomych, i dołączasz jednym kliknięciem. Ta sama piosenka w tym samym momencie i jedna kolejka, do której każdy może dodawać. Każdy słucha z własnego konta Premium.', 'Zakładka Znajomi podczas wspólnego słuchania'],
    summary: ['Podsumowanie, kiedy chcesz', 'Miesiąc, rok albo cały czas: ile słuchasz, kogo i o jakiej porze. Możesz też wczytać wcześniejsze lata z plików, które wysyła Ci Spotify.', 'Podsumowanie słuchania z wykresem miesiąca'],
    mb: ['Tyle pamięci i ani kroku więcej w tle', 'Około 115 MB pokazał licznik Rise na naszym komputerze podczas przewijania długiej playlisty, w grudniu 2026. U Ciebie może być trochę inaczej. Licznik jest zawsze w rogu okna, więc łatwo sprawdzisz.'],
    more: ['I to, czego używasz codziennie', [['Mały odtwarzacz', 'Wąski pasek, który zostaje nad innymi oknami.'], ['Szybkie okno', 'Ctrl+K i kilka liter wystarczy, żeby coś znaleźć i włączyć.'], ['Klawisze multimedialne', 'Pauza i zmiana utworu z klawiatury, także gdy Rise jest schowany.'], ['Jakość dźwięku', 'Wybierasz ją w ustawieniach, razem z pauzą albo płynnym przejściem między utworami.'], ['Wyłącznik czasowy', 'Muzyka ucichnie sama po wybranym czasie.'], ['Własny wygląd', 'Przezroczystość szkła, kolory, wielkość okładek i animacje. Po polsku i po angielsku.']]],
    steps: ['Instalacja w czterech krokach', 'Robisz to tylko raz. Miej pod ręką zwykłą aplikację Spotify, przyda się w ostatnim kroku.', [['Uruchom pobrany plik', 'Windows może ostrzec przed nieznanym wydawcą. Wybierz „Więcej informacji”, a potem „Uruchom mimo to”.'], ['Wklej zaproszenie', 'Dostaniesz je od znajomego, który ma Rise. Potem zaloguj się do Spotify w przeglądarce.'], ['Wklej klucz odtwarzacza', 'Rise otworzy stronę Spotify, na której go wygenerujesz. Klucz jest tylko Twój, nikomu go nie wysyłaj.'], ['Połącz odtwarzacz', 'W aplikacji Spotify, w tej samej sieci, włącz utwór, otwórz listę urządzeń i wybierz „Rise”.']], 'Nie masz zaproszenia? Wybierz w Rise „Nie mam zaproszenia”. Założysz wtedy własną, darmową aplikację w panelu Spotify dla programistów, a Rise poprowadzi Cię krok po kroku.'],
    faq: ['Pytania', [['Czy zadziała z darmowym Spotify?', 'Nie. Dźwięk odtwarza oficjalny odtwarzacz Spotify, który wymaga konta Premium.'], ['Dlaczego Windows ostrzega przed instalacją?', 'Rise nie ma płatnego certyfikatu wydawcy, więc Windows go nie rozpoznaje. Aktualizacje są podpisane, a Rise odrzuca każdą, której podpis się nie zgadza.'], ['Ile osób może skorzystać z jednego zaproszenia?', 'Pięć, bo tyle pozwala Spotify. Osoba, która zaprasza, musi też dodać Twój e-mail w panelu Spotify, więc wpuszczenie może chwilę potrwać. Kolejne osoby zakładają własną darmową aplikację w tym panelu.'], ['Czy znajomi zawsze widzą, czego słucham?', 'Nie. Zakładka Znajomi jest wyłączona, dopóki jej nie włączysz, a udostępnianie możesz w każdej chwili zatrzymać. Wiadomości między znajomymi są szyfrowane i przechodzą przez publiczną usługę ntfy.sh.'], ['Czy jest wersja na Maca albo telefon?', 'Nie, Rise działa tylko na 64-bitowym Windowsie.'], ['Jak zaktualizować Rise?', 'Rise sam zaproponuje nową wersję. Wystarczy kliknąć „Aktualizuj” u góry okna.']]],
    end: 'Włącz coś dobrego', legal: 'Rise to niezależny projekt, niezwiązany ze Spotify AB. Spotify jest znakiem towarowym Spotify AB. Piosenki, wykonawcy i okładki na obrazkach są zmyślone.',
  },
  en: {
    title: 'Rise, a light Spotify player for Windows', about: 'Rise plays your Spotify music in a light, smooth window with a queue, lyrics and listening together with friends. Free, for Windows and Premium accounts.',
    nav: [['#features', 'Features'], ['#install', 'Install'], ['#questions', 'Questions']], other: ['Polski', 'pl', '../index.html'],
    h1: 'A light Spotify player for Windows', lead: 'All your Spotify music in a smooth window that takes its colors from the cover. With the queue at hand, lyrics, and listening together with friends.',
    get: 'Download Rise', need: 'Free, for 64-bit Windows.<br>You need Spotify Premium.', version: 'Version',
    pick: 'The colors come from the cover. Play another:', covers: ['Sunset', 'Planet', 'Plant', 'Gate'], home: 'The Rise window: home page with playlists, lyrics and the queue',
    queue: ['A queue you arrange yourself', 'Add a song with one click, drag to reorder and select several at once. You can set the whole queue aside and come back to it later.', 'The queue in Rise with six songs'],
    full: ['Lyrics on the whole screen', 'The words move with the song, next to a large cover. Lyrics come from the open LRCLIB database, so some songs may have none.', 'Full screen view: cover and lyrics'],
    together: ['Listen together', 'See what your friends are playing and join with one click. The same song at the same moment, and one queue that everybody can add to. Everyone listens on their own Premium account.', 'The Friends tab while listening together'],
    summary: ['A summary whenever you want it', 'A month, a year or all time: how much you listen, to whom and at what hour. You can also load earlier years from the files Spotify sends you.', 'Listening summary with a chart of the month'],
    mb: ['', 'Rise’s own counter showed about 115 MB on our computer while scrolling a long playlist, in December 2026. Yours may differ a little. The counter is always in the corner of the window, so it is easy to check.'],
    more: ['And the things you use every day', [['Small player', 'A slim bar that stays above other windows.'], ['Quick window', 'Ctrl+K and a few letters are enough to find something and play it.'], ['Media keys', 'Pause and change songs from the keyboard, even when Rise is hidden.'], ['Sound quality', 'Choose it in the settings, along with a pause or a smooth change between songs.'], ['Sleep timer', 'The music stops by itself after the time you choose.'], ['Your own look', 'Glass transparency, colors, cover size and animations. In English and Polish.']]],
    steps: ['Installed in four steps', 'You do this once. Keep the normal Spotify app at hand, you need it for the last step.', [['Run the downloaded file', 'Windows may warn about an unknown publisher. Choose “More info”, then “Run anyway”.'], ['Paste the invitation', 'You get it from a friend who has Rise. Then sign in to Spotify in your browser.'], ['Paste the player key', 'Rise opens the Spotify page where you generate it. The key is yours alone, so never send it to anyone.'], ['Link the player', 'In the Spotify app, on the same network, play a song, open the list of devices and choose “Rise”.']], 'No invitation? Choose “I have no invitation” in Rise. You then create your own free app in Spotify’s developer dashboard, and Rise guides you step by step.'],
    faq: ['Questions', [['Does it work with free Spotify?', 'No. The sound comes from Spotify’s official player, which needs a Premium account.'], ['Why does Windows warn me during installation?', 'Rise has no paid publisher certificate, so Windows does not recognize it. Updates are signed, and Rise refuses any whose signature is wrong.'], ['How many people can use one invitation?', 'Five, because that is what Spotify allows. The person who invites you also has to add your email in Spotify’s dashboard, so getting in may take a moment. Anyone beyond that creates their own free app in the same dashboard.'], ['Do friends always see what I listen to?', 'No. The Friends tab is off until you turn it on, and you can stop sharing at any time. Messages between friends are encrypted and travel through the public service ntfy.sh.'], ['Is there a version for Mac or phones?', 'No, Rise runs only on 64-bit Windows.'], ['How do I update Rise?', 'Rise offers new versions by itself. Just press “Update” at the top of the window.']]],
    end: 'Play something good', legal: 'Rise is an independent project, not affiliated with Spotify AB. Spotify is a trademark of Spotify AB. The songs, artists and covers in the pictures are made up.',
  },
};
TEXT.pl.mb[0] = 'Tyle pamięci zajmuje podczas słuchania'; TEXT.en.mb[0] = 'The memory it takes while you listen';
const ART = {
  0: '<path d="M0 0H100V100H0Z" fill="#ff8f7a"/><circle cx="60" cy="40" r="22" fill="#ffe0b8"/><path d="M0 60Q30 46 60 60T100 56V100H0Z" fill="#1f6f78"/>',
  1: '<path d="M0 0H100V100H0Z" fill="#24407a"/><circle cx="50" cy="54" r="24" fill="#f3d9e4"/><ellipse cx="50" cy="54" rx="42" ry="9" fill="none" stroke="#7fb4f0" stroke-width="4" transform="rotate(-18 50 54)"/><path d="M26 54a24 24 0 0 1 48 0" fill="#f3d9e4" transform="rotate(-18 50 54)"/>',
  2: '<path d="M0 0H100V100H0Z" fill="#dff0c8"/><path d="M50 100V18" stroke="#2f7d4f" stroke-width="3"/><path d="M50 82C22 82 14 62 14 52C38 50 50 64 50 82ZM50 60C78 60 86 40 86 30C62 28 50 42 50 60ZM50 42C32 42 26 28 26 20C42 20 50 30 50 42Z" fill="#2f7d4f"/><circle cx="74" cy="72" r="9" fill="#f29ab0"/>',
  6: '<path d="M0 0H100V100H0Z" fill="#f08a24"/><path d="M22 100V44a28 28 0 0 1 56 0V100Z" fill="#ffd9a0"/><path d="M36 100V48a14 14 0 0 1 28 0V100Z" fill="#8c2f1b"/>',
};
const page = (l) => {
  const t = TEXT[l], up = l === 'pl' ? '' : '../', [f, i, q] = t.nav.map(([id]) => id.slice(1)), here = SITE + (l === 'pl' ? '' : 'en/');
  const pic = (n, alt, w, h) => `<img src="${up}img/${n}-${l}.webp" alt="${alt}" width="${w}" height="${h}" loading="lazy">`;
  const get = `<div class="get"><a class="btn" href="${GET}">${t.get}</a><small>${t.need}<span class="ver"></span></small></div>`;
  const text = ([h, p]) => `<div><h2>${h}</h2><p>${p}</p></div>`;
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
<meta name="theme-color" content="#b7c4ff">
<link rel="icon" href="${up}rise.svg" type="image/svg+xml">
<link rel="stylesheet" href="${up}style.css">
</head>
<body>
<header class="sky"><div class="in">
  <nav class="bar">
    <a class="logo" href="#"><svg viewBox="117 122 286 262" aria-hidden="true"><path d="M118 162a34 34 0 0 1 34-34h28a34 34 0 0 1 34 34v188a34 34 0 0 1-34 34h-28a34 34 0 0 1-34-34z" fill="#2a3154"/><path d="M234 206a84 84 0 0 1 168 0a14 14 0 0 1-14 14h-140a14 14 0 0 1-14-14z" fill="#ffb27a"/></svg>Rise</a>
    ${t.nav.map(([h, n]) => `<a class="hide" href="${h}">${n}</a>`).join('')}<a href="${REPO}">GitHub</a><a href="${t.other[2]}" lang="${t.other[1]}" hreflang="${t.other[1]}">${t.other[0]}</a>
  </nav>
  <div class="lead"><h1>${t.h1}</h1><p>${t.lead}</p>${get}</div>
  <div class="stage"><i class="sun" aria-hidden="true"></i>
    <picture class="win phone" style="display:block"><source id="small" media="(max-width:700px)" srcset="${up}img/narrow0-${l}.webp" width="800" height="1391"><img id="big" src="${up}img/home0-${l}.webp" alt="${t.home}" width="1920" height="1200" fetchpriority="high"></picture>
  </div>
  <div class="pick"><p>${t.pick}</p><div>${[0, 1, 2, 6].map((n, k) => `<button type="button" data-n="${n}" aria-pressed="${!k}" aria-label="${t.covers[k]}"><svg viewBox="0 0 100 100" aria-hidden="true">${ART[n]}</svg></button>`).join('')}</div></div>
</div></header>
<main>
<section class="band night" id="${f}"><div class="in">
  <div class="two">${text(t.queue)}<div class="crop">${pic('queue', t.queue[2], 800, 960)}</div></div>
  <div class="over"><header><h2>${t.full[0]}</h2><p>${t.full[1]}</p></header><div class="win">${pic('full', t.full[2], 1920, 1200)}</div></div>
  <div class="two" style="margin-top:clamp(72px,10vw,140px)">${text(t.together)}<div class="crop">${pic('together', t.together[2], 1920, 1200)}</div></div>
  <div class="two flip">${text(t.summary)}<div class="crop">${pic('summary', t.summary[2], 1920, 1200)}</div></div>
</div></section>
<section class="band sunny"><div class="in"><div class="big">115<small>MB</small></div>${text(t.mb)}</div></section>
<section class="band"><div class="in"><h2>${t.more[0]}</h2><ul class="more">${t.more[1].map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul></div></section>
<section class="band dusk" id="${i}"><div class="in"><h2>${t.steps[0]}</h2><p class="need">${t.steps[1]}</p><ol class="steps">${t.steps[2].map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol><p class="after">${t.steps[3]}</p></div></section>
<section class="band faq" id="${q}"><div class="in"><h2>${t.faq[0]}</h2><div>${t.faq[1].map(([h, p], k) => `<details${k ? '' : ' open'}><summary>${h}</summary><p>${p}</p></details>`).join('')}</div></div></section>
</main>
<footer class="end"><div class="in"><h2>${t.end}</h2>${get}<div class="foot"><p>${t.legal}</p><a href="${REPO}">GitHub</a></div></div></footer>
<script>
{
  const big = document.getElementById('big'), small = document.getElementById('small'), set = document.querySelectorAll('.pick button');
  set.forEach((b) => b.onclick = () => {
    big.src = '${up}img/home' + b.dataset.n + '-${l}.webp'; small.srcset = '${up}img/narrow' + b.dataset.n + '-${l}.webp';
    set.forEach((o) => o.setAttribute('aria-pressed', o === b));
  });
  // The version on offer, from the file Rise itself reads.
  fetch('https://raw.githubusercontent.com/czarnabulka/rise-releases/main/latest.json').then((r) => r.json()).then((v) => {
    if (/^[\\d.]+$/.test(v.version)) document.querySelectorAll('.ver').forEach((e) => { e.textContent = ' ${t.version} ' + v.version + '.'; });
  }).catch(() => {});
}
</script>
</body>
</html>
`;
};
const docs = import.meta.dirname + '/../docs/';
writeFileSync(docs + 'index.html', page('pl')); writeFileSync(docs + 'en/index.html', page('en'));
