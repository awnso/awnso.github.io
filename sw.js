const CACHE = 'awnso-51c5ddaf345d';
const FILES = [
  "/_expo/static/js/web/__common-c984cb93ccac84bdbbbe7c2437cffb3c.js",
  "/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js",
  "/_expo/static/js/web/_layout-35b3f0612d160df109067f832f8d9acb.js",
  "/_expo/static/js/web/clock-6b7537871e51876804d271cd7a13828c.js",
  "/_expo/static/js/web/clocks-4357bf88c2cc687a2202eed7bc128783.js",
  "/_expo/static/js/web/edit-clock-b7de61c5fa7eee3e610f65b3b49c946c.js",
  "/_expo/static/js/web/entry-a189f05c5f30c6a35cced632de869b6c.js",
  "/_expo/static/js/web/game-90e0dede4c9345d1ffbc37662875a931.js",
  "/_expo/static/js/web/games-dcb4fa08525b9cd3e89352a2bf52ef10.js",
  "/_expo/static/js/web/index-0f2cd0892c6f44112c09cd805655e663.js",
  "/_expo/static/js/web/players-9c7d261e44f8a05fe85db21567e410fc.js",
  "/_expo/static/js/web/settings-c096a01baf06469aa2ed93106a9a4b52.js",
  "/assets/assets/sounds/click.89cbb4887b4ddaec82816cd06eba0699.wav",
  "/assets/assets/sounds/tick.32dd3ebf9f5ee02ee214901180d85c37.wav",
  "/assets/assets/sounds/tone.c2e57b1e258b3d16b96b658c650b529a.wav",
  "/assets/assets/wordmark.63fb97ebc5862b3eb81ca7cd0029bf61.png",
  "/assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png",
  "/assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png",
  "/assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png",
  "/assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png",
  "/assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png",
  "/assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png",
  "/assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png",
  "/assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png",
  "/favicon.ico",
  "/icon-180.png",
  "/icon-192.png",
  "/icon-512.png",
  "/",
  "/manifest.json",
  "/wordmark.png"
];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const page = e.request.mode === 'navigate';
  e.respondWith(caches.match(page ? '/' : e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
