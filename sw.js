// Keeps awnso on the phone, so it opens without internet. scripts/build-web.js fills in CACHE and FILES.
const CACHE = 'awnso-c90cdbb3cbb2';
const FILES = {
  "/_expo/static/js/web/__common-6e2e6409185ae7490437f79b56c901ad.js": "C526s167H3kQcbE4kkyL31y2z+PRiQw+vgpTtpip9HA=",
  "/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js": "btQoFBBw9jer+uLRwFvLQZXJSwOwY2hRNeK7xaX0mdA=",
  "/_expo/static/js/web/_layout-17935bd97726c6912667b7f7d00b6f60.js": "XRndQhekMuptwooba83XBj/Ztc7YxwcDNQ2GL/DpSbQ=",
  "/_expo/static/js/web/best-f269a2184c023c1637e461456e33ed43.js": "ytekHjfbxbD1b7g/C672LiPtS4hglOaLv8qfvGl6gxg=",
  "/_expo/static/js/web/brilliant-83666486c7fd31a149b5995f0ad78e74.js": "lzdrue/I9T1RBqZbypMCJbUXrk9ebbodVMMy5Af4eGY=",
  "/_expo/static/js/web/brilliants-360ca863f8278785f22483bed8819734.js": "fzJFtMPwDcCykWxcYg4DItdAH/r0K+avpJaQr+MBtLM=",
  "/_expo/static/js/web/chesscom-8f3605b99ab94784037178a9f810b686.js": "CbIDFjCdwQSDpsUWfIyFta1Dnw/XxJk+/BlWprlpJvU=",
  "/_expo/static/js/web/clock-a2aad5d1f36d19b645a3b6d330535b5d.js": "EJPaP+p4I2AlqE1/sByS4hN3hl7ig68KeZz9WUWM8xQ=",
  "/_expo/static/js/web/clocks-55d0de43e8862ec0b4aa31f387471d0d.js": "WnPNiCqlAGiWJseQqLxXugID6ir/zO3rzOQ0CUPJH14=",
  "/_expo/static/js/web/costs-dfccbb9156969d06d175e098c6263ff3.js": "k5r0ktO/hcHDmlCEcB319K1aMemmc6v8Ib+hyRFWhm8=",
  "/_expo/static/js/web/course-ddead6ad096b789eb56ab48ec7cb0576.js": "2Ri1lAmA+fO1/JCOqwcT1ENW+m3ZcERJ1IkSOphqm80=",
  "/_expo/static/js/web/drill-fd7c62c625ab5d500c7f9356c5e74f6d.js": "+k74Bl9rOMamThNknPTBxzI1dycwd40O/xRkDKgzm6g=",
  "/_expo/static/js/web/edit-clock-26698878a082fe99a089b81db4b24289.js": "Wa61DK6rucUD4SV6VBQusn2BB8sFszcIMhNqKbAqFk8=",
  "/_expo/static/js/web/entry-cfe47d148e83eaff823ac1189c41a261.js": "zF4X2aROVDoBQ6JrVT0t1Y8dDFvG9g4P6PJj75gf3Y8=",
  "/_expo/static/js/web/game-c9acc11fd2630cfec5488366f49b3454.js": "L0WxFMMapk1cE/orhbruTuNLnHzxTXRi25D/NEnUS9Q=",
  "/_expo/static/js/web/games-85b07f76fb28699c08d0af24d0e9ad81.js": "ILwpEtgr141w74UCkrrgfUl51QCLg6XyGsopaUOpMhg=",
  "/_expo/static/js/web/index-61712af68f6bc29887bf9073897fed74.js": "7Ho4KBW7slezV2gWoYnotktFJOFGCSH4c+DJNleyvTU=",
  "/_expo/static/js/web/learn-f44a71289a5196bc1c05cf530f41698b.js": "h8/ItznXq9UK9qNUSWLD6xMh7Dr5IG76a+VBqBEAzck=",
  "/_expo/static/js/web/openings-6b00dd4ab34cf10e33cc7c720ff393c8.js": "QEpe2uqyiR4zBhfR6Pv1efVuyt72qfNblSdzT+X8RHQ=",
  "/_expo/static/js/web/players-e1545bbfe39423b26a87bea8860bd59d.js": "fl9+pOgQCD2jolzyA20+ARsYO7mvx34H4+BinS6iqxE=",
  "/_expo/static/js/web/puzzles-c74c5088026f721d8708e2317734c4ac.js": "8KYbLTG+Hlin7hMx47xpy3xf2jj2YMb8RZ/xU/AMv0Q=",
  "/_expo/static/js/web/review-e61733bbd9ee98107fe87e0bd3b2e9ab.js": "emO7sIs80AUhSh3lcCpg/fPlU/8NZuFiP7OxyXHDJeQ=",
  "/_expo/static/js/web/settings-d00335107d308a12c466ef95cbe19137.js": "7VOcj/7+xZ1NEgEJamC5MJSfb3Qwwv5/XGwat36qwO0=",
  "/_expo/static/js/web/theme-f86cf92f365a97457b2f255edb557a0e.js": "c5Y6QI3J4cHtwBVnq8HI7Ox3jhZH4eWaAvokkLx+uyQ=",
  "/_expo/static/js/web/themes-e34bd5e2c00d96ae64a798d7c773a5f0.js": "sBaeboS6pl24YD6qgBp2fOHywCDmy76NqLx+9ElHoCs=",
  "/_expo/static/js/web/woodpecker-d5e12848559608d88fc40eb623dc0c58.js": "WReml2IL5krNDLWOppbQ/CJa/8lrrj+tWMtsppYOGDA=",
  "/assets/assets/board.f51ab3b3dad89f43008687a49374cc1d.jpg": "al2ta9GDABabh8p2Otn4+4TK0ArIvonhEol42qWfOeM=",
  "/assets/assets/glass-black.adc1cc2c8283272d1603ec87399d8065.jpg": "Gey0ltvdrOnT5q2MTzqD7dp/E8bNIocH7aL3+TfLzhE=",
  "/assets/assets/glass-green.bbae551ce0733005679c370a13492282.jpg": "klc3HzE6CGor+u8SxvroPW6tL0mKJEIv63oxnohLW7Q=",
  "/assets/assets/menu-king.a6950e3ac85c65f89ef844b9d4c6fee1.jpg": "yDGKBo/wBZm6JkkjzBnnhIjiJ9yNsxelknkI8KI4Q4Q=",
  "/assets/assets/pieces/bb.e670f906e895dee76b745aafc26051e6.png": "Z4T/PdzhWz3g15as5d1BJvMYOXCnsC+b7yg0bzxlCPk=",
  "/assets/assets/pieces/bk.a9d21b0ef8f52c37ba3eb8095a5289af.png": "4ehXSZemM7J1sR3DC1XuC6thr1qRVP3WrfKZq2X5hJs=",
  "/assets/assets/pieces/bn.b3baa1e5cea6ecff877d561478e84461.png": "YlLaSrp7u+l9q/xsfA/0URlhGg1g+E3MV7JtZ2oi7nE=",
  "/assets/assets/pieces/bp.71b0d841ac6273b1b578401b209fa2ac.png": "XDYtnKPomXCUGDECp6oRRPgM9fDrYcVDTmR8rDKUKqU=",
  "/assets/assets/pieces/bq.03c5a1dfabf6a9fc57874b503aae435c.png": "ndI3y/0DjinFSC1TLwA29hpT0hrS3I2+DtJE0W9x670=",
  "/assets/assets/pieces/br.7dd0a5cc96af45bdaef2631066eb3680.png": "9lBGm+bwbKSyNAdwnDffX6/0wOWENX+0kWEE2NtVDA8=",
  "/assets/assets/pieces/wb.a295fdd7c3b44d13436c39d845a52c48.png": "h4x/itRbuX9MPaRQ7Od44crgh2zpT0ZyZB+sWNEcYvI=",
  "/assets/assets/pieces/wk.95fdd6d6a8bd056eb5008dda39444f07.png": "dd3Wwtmfsfq4boIS6fuhfcp/0Bp5fM9zv8NC6UL5sno=",
  "/assets/assets/pieces/wn.55476229b35836de2478a6594d056961.png": "GVLD7+UXJ4Av/DEDeM8yVD3l9skKM9x83GbPv31s2W0=",
  "/assets/assets/pieces/wp.2068680ee1d4772738391a63160e424a.png": "o5VO5tKnq0T3UxwIYehsxI4Gh//sECM87RbrWdCcA/0=",
  "/assets/assets/pieces/wq.ee6cf68eb725759ac75347450749068a.png": "vwohZ7kKuVcHa+9NvQK1jboPMBG0wlzNu1H/rqyVfCE=",
  "/assets/assets/pieces/wr.d65b3a3530e57ed367697740ad07e493.png": "HjzKNUbUdEhCA87ZOF0VBVi+3nb+4+eXN1bEylBZJuU=",
  "/assets/assets/sounds/click.42edb3e9659b9f5901693274f3bfe645.wav": "1ZUMTBINsmb5RUFUV+LiOjYktVZLMJWWc6oYnuKzLmo=",
  "/assets/assets/sounds/tick.32dd3ebf9f5ee02ee214901180d85c37.wav": "CGdI2T7/selLGwze5/lyXWsqCuAKlfaBCZ8lCC107Fw=",
  "/assets/assets/sounds/tone.c2e57b1e258b3d16b96b658c650b529a.wav": "BE8TsAJsH2grdT3XEvJWEVdscUE4y/94X78sldNQVOw=",
  "/assets/assets/tabs/clock-dark.3a43eca28f6beb9518bdfeb4c2c330ae.png": "uY+2K7GCzBE5ZPhWHwTTn1IqD7I8ZpJtiNLKzRf8+3g=",
  "/assets/assets/tabs/clock-light.1ce6aa80b36335d401c4fcf7d1a52900.png": "fjJWRElHO15KA+6kQhQdJGNGk0CJTRlqAQpUoLZEO+4=",
  "/assets/assets/tabs/games-dark.2036f1f42bfb7f49dfccf6b7bb80af3f.png": "w3N7tMOF7hejq419vsvY2ahekn3pjeiUe58mv13wWNI=",
  "/assets/assets/tabs/games-light.4bf8c9077d39dfe67fd3fce53bcc8b96.png": "v1YD3HOdUVld/ETj8x60Yydak7Y/M6oHIvaSB5L9b9U=",
  "/assets/assets/tabs/openings-dark.89cb2436ac8c5194d7f4b2b29840830f.png": "686GumluAZ2TxF+I03kOdIS1z0jRh+WeiRIDtF0IKcw=",
  "/assets/assets/tabs/openings-light.faf4eaa147fea88b17ab318805593697.png": "ZhfL1SYPOKqn3xiRpUcu/lXLRWRKuZ3DAsUO2bUJKIw=",
  "/assets/assets/tabs/puzzles-dark.049af78421967374062bcee555eee2d5.png": "hwgHxgKOq9dtMzCGKVS674k+3jFNZQYzNldIDLlHB1w=",
  "/assets/assets/tabs/puzzles-light.6e4e2ea55e82db362a31c2eb5b690782.png": "oweebug8NxeEaI2M2ZaL9zPTaAyqEG96i4CNxLXOEig=",
  "/assets/assets/tabs/woodpecker-dark.dbbec45a164505a4079533f728e60d5d.png": "y6BFb/DkdQta5MrXOurBCT/5k4r7zZ+Y7o2AQxhgdQU=",
  "/assets/assets/tabs/woodpecker-light.5060f7adfc65201590729669aa7d3ee3.png": "52g6HohJf4X37wdTnq2LE08nl7vfMYA+V7SXFofQlL8=",
  "/assets/assets/walnut.192282c89548c8b63b215aad8d646399.jpg": "v/91rKPoH8Bzj8xx59lLKjtU9KPO7AAspeTAtd90vYk=",
  "/assets/assets/wordmark.63fb97ebc5862b3eb81ca7cd0029bf61.png": "sA9K/PmVbPzngMg2HHNLwTmWK6JgvxO70h7qqk2vPuY=",
  "/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png": "beyjK1a5f6H6h/rNaZa0bMRRkKVTQA5/698dIJMJm1c=",
  "/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png": "wV7HKnTROVchGAgxPVw13rf3YGxtItvdzrAADU4FR60=",
  "/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png": "ppou21tsYLhDPVttI8afUgzNimAvP2DnmW5Ilxi8F1w=",
  "/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png": "cIp5z1YbiipIUM4CVFhNOlIxBGvgj7f630tu39sxF4s=",
  "/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png": "J/TSKdRAklv3IS1d//pF1Zayx7O7KQXJa4ObIIGh2+s=",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png": "mtuMXvypMuK3MrKT2oE70uMZUiYwVrzp4lF/7A8LanY=",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png": "hM9es7ICUPaeDkczvrTaX0F/BoKJKlrRteYlcHU8IbE=",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png": "0Dpc16Zu8QxRR5FvnVh4stCgpa1G9AWjHNmWfvqlWv0=",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png": "q1YT0s5w+mfFkm6DE1NmSUUZn8GV+m/nbF/jzsRS4xo=",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png": "xOVOagp95jaqFTN4+8YupKQWlb/t+Af5Dfexj/1zP2c=",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png": "yGu0he7mh+BsUA/EI09RpnhLRTDCrhHQx2SBEQvOMQU=",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png": "sbwYEMoj4sOM12lxxDWR1yYWEGEkDYt5KwV1cZbdtSg=",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png": "y9+SE+VfZcSNB2rNhCO3ya7k8bgRAf9slaOMTNioZGE=",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png": "0FydMNefRaeOVYWi5+xnxqBqiD3ZE34dUFnoyHszznY=",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png": "IyXFOnPlTEOMu8YN/92LUT1HG6QuL1ZxPvQEuV4Mofw=",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png": "XQdeDCh8T0RBtbXI/H6lzSfBG7YX7OoJdVlVvLGIkIM=",
  "/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png": "rPaRlXo7zOfRlYVtzpilzxTc4QvqKKpcELNVDAeOI7U=",
  "/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png": "78edo8TJffsVcb/2IClYqwUpxaox6DkmAFeLPjWdFEc=",
  "/engine/COPYING.txt": "Czg9WmPaZE9ijZnDOXbqZIftiaqlnwsyV5kt6sEXHms=",
  "/engine/stockfish-19-lite-single.js": "Lsuod1DcTb1HCFwZdWEJgPDO26h+urLkepH0O6XDQEw=",
  "/engine/stockfish-19-lite-single.wasm": "7k8RW9stMsrflsraEEoFtewlfXrW9XWCGQtJvHHwlt4=",
  "/favicon.ico": "OjYV5ZJ5MklNx3yZgsilPaqgCbsCLSAc49ONxJ6A52E=",
  "/fonts/big-900.woff2": "BUiQyVX9eYaVyZPuz6jkZ4n6ap4H2nScf90Q0fio5mo=",
  "/fonts/big-license.txt": "M4+cBQ8Z2u2h1ZckP69586PUN8M4r1jLcEdhfQzgh3E=",
  "/fonts/code-license.txt": "w0Un47ZFzgZaX2LXsYyM+RFENS9kRNPqd2GDpY2nHKI=",
  "/fonts/code.woff2": "F01gPsI7gL0+CWiz4x1BbXZ8N22SiRP2SWbs/bvUmKA=",
  "/fonts/dial-license.txt": "cVunJpfhTaqbKaMzVF9pvefEl7n3fQoqTEpadS2WGAE=",
  "/fonts/dial.woff2": "vTMF03YcJ9DNZJQynzxhJ26l4RM8KZW7Oiw24FlnKsc=",
  "/fonts/gloock-license.txt": "Mh4o1FpDDgF9nR1qR+8f0mGq01RyOwFM8ZM6dlA2wxE=",
  "/fonts/gloock.woff2": "fOdqnkN5tBpBlI3bzc/mu90FEODbym2919IiCP9ddfg=",
  "/fonts/jost-300.woff2": "AqkTn7fM19IhSuNVh/SxD7FC8LJskeUilcn1JpirwEI=",
  "/fonts/jost-400.woff2": "GgPkm6TvVSO3p0TjRwkbpAoG4k94QQvOjTImYqGy4aY=",
  "/fonts/jost-700.woff2": "NMtijihukyaPawsENPa4q1S1wBe4HImnw4dDZheEKIU=",
  "/fonts/jost-license.txt": "GvNDik1fDtK9vFdRpaZ+v21TczQWEYS3+7aFA+8OoMU=",
  "/fonts/text-license.txt": "rKakKFgJZdIpfRtxgELdQnwqlEPs47DQLXWOFh4MQDA=",
  "/fonts/text.woff2": "/p2cFND8wk4MLTuEI0S9MppHsSVLK6yZTYbCknXX7yw=",
  "/icon-180.png": "KeAniH6SuzQJgjIDELvhuG10DZbmZAh0hgyR5/9QudA=",
  "/icon-192.png": "S+H22YiFXziPY8sCOj33bridjdgiWxC2lPmyPE6ndxM=",
  "/icon-512.png": "xU+CmVyb+nsWzlhuoBXZ7FHvAfUF12M9oNgnvqHMs5k=",
  "/": "tCT97ZhKiWX6LFXyJyV0cxP5i6vspVIwuMxDaO2RhN0=",
  "/manifest.json": "W0zgZ7wSpK4J23sXcG0KXviYzEMVNluETS5yMuzhdjE=",
  "/puzzles.json": "FoRJ8lgH5u7FNvEfBoo0Aeb3Ow19xS/JO1yjgLrfgQQ=",
  "/themes.json": "6vqrSDPRymAp0OKcGEcsSYnp9aBlNIqeq3FdXVoO070=",
  "/wordmark.png": "MiVBn1CAqyy2F2EcywzVqJfxLa3fFd0LxtRGWKz7R8w="
};

const same = async (response, hash) => {
  const bytes = await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer());
  return btoa(String.fromCharCode(...new Uint8Array(bytes))) === hash;
};

/** What the phone already has is used again, so an update only downloads what changed. */
async function keep(cache, address, hash) {
  for (const name of (await caches.keys()).reverse()) {
    const had = await (await caches.open(name)).match(address);
    if (had && (await same(had, hash))) return name === CACHE ? undefined : cache.put(address, had);
  }
  const response = await fetch(new Request(address, { cache: 'reload' }));
  // For some minutes after a release the site can answer with files of the version before. Two versions
  // mixed together don't open, so this gives up, and the phone tries again later.
  if (!response.ok || !(await same(response, hash))) throw new Error(`${address} isn't here yet`);
  return cache.put(address, response);
}

addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await Promise.all(Object.entries(FILES).map(([address, hash]) => keep(cache, address, hash)));
  // Takes over at once, so the next time awnso opens it's the new version. Until then the open one keeps running
  // on its own files, which stay in the cache and have other names.
  await skipWaiting();
})()));

addEventListener('activate', event => event.waitUntil((async () => {
  const others = (await caches.keys()).filter(name => name !== CACHE);
  await Promise.all(others.slice(0, -2).map(name => caches.delete(name)));
  await clients.claim();
})()));

addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  const wanted = request.mode === 'navigate' ? '/' : request;
  event.respondWith((async () =>
    (await (await caches.open(CACHE)).match(wanted, { ignoreSearch: true })) ?? (await caches.match(wanted, { ignoreSearch: true })) ?? fetch(request)
  )());
});
