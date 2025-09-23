# Eive Frontend 0.1

Frontend Vue 3 con layout “fullpage” a scatti (uno scroll = una pagina), routing sincronizzato con la sezione visibile, Bootstrap locale e proxy API per backend Laravel.

Questo README spiega:
- Obiettivi e architettura
- Come avviare in locale
- Come funziona lo scroll-snap “a scatti”
- Routing e deep-link
- Bootstrap e stili
- Proxy API / variabili d’ambiente
- Risoluzione problemi comuni
- TODO / prossimi passi

---

## Requisiti

- Node.js: ^20.19.0 o >=22.12.0 (vedi [package.json](package.json))
- npm (viene con Node)

Controllo veloce:
- node -v
- npm -v

---

## Installazione e avvio locale

1) Installa le dipendenze (root del progetto)
- cd /Users/Julio/eive.frontend.0.1
- npm install

2) Avvio in sviluppo
- npm run dev
- Apri l’URL mostrato in console (es. http://localhost:5173)

3) Se vedi “You did it!” (template Vite) stai avviando la cartella sbagliata:
- Assicurati di avviare dalla root /Users/Julio/eive.frontend.0.1
- In caso di dubbio avvia su porta diversa: npm run dev -- --port 5174 e apri http://localhost:5174

4) Build produzione e preview
- Build: npm run build
- Preview: npm run preview

---

## Architettura

- Entry app: [src/main.js](src/main.js)
- Layout snap: [src/layouts/SnapLayout.vue](src/layouts/SnapLayout.vue)
- Pagina che compone le sezioni: [src/views/SnapPage.vue](src/views/SnapPage.vue)
- Sezioni (viste): 
  - [src/views/HomeView.vue](src/views/HomeView.vue)
  - [src/views/ServiziView.vue](src/views/ServiziView.vue)
  - [src/views/ContattiView.vue](src/views/ContattiView.vue)
- Router: [src/router/index.js](src/router/index.js)
- Stili globali: [src/assets/main.css](src/assets/main.css)
- Layout app (header/footer fissi): [src/App.vue](src/App.vue)
- API client Axios: [src/lib/api.js](src/lib/api.js)
- Form contatti (demo): [src/components/ContactForm.vue](src/components/ContactForm.vue)
- Config Vite (alias @ e proxy): [vite.config.js](vite.config.js)

---

## Layout “fullpage” a scatti (uno scroll = una pagina)

La UX richiesta è:
- Ogni “schermata” occupa lo spazio tra header e footer (100vh adattato).
- Uno scroll (rotellina o swipe breve) fa avanzare di UNA sezione.
- Rimane fermo finché non scrolli di nuovo.
- L’URL si aggiorna mentre scorri, senza ricaricare la pagina (router.replace).
- Rispetto di prefers-reduced-motion: disattiva l’animazione se l’utente lo chiede.

Implementazione:
- Il container scrollabile è [src/layouts/SnapLayout.vue](src/layouts/SnapLayout.vue).
  - CSS: `scroll-snap-type: y mandatory`, altezza `calc(100svh - 64px - 40px)` per tenere conto di header (64px) e footer (40px).
  - JavaScript:
    - “Uno scroll = una pagina” con soglie e un lock anti-inerzia (WHEEL_THRESHOLD/TOUCH_THRESHOLD).
    - IntersectionObserver (soglia 0.6) per aggiornare l’URL alla sezione più visibile usando `router.replace(...)`.
    - Rispetto di `prefers-reduced-motion` (se attivo: `behavior: 'auto'`).
    - Supporto touch (uno swipe breve = una pagina).

Parametri principali (tweak):
- In [src/layouts/SnapLayout.vue](src/layouts/SnapLayout.vue)
  - WHEEL_THRESHOLD = 30 (sensibilità gesture mouse/trackpad)
  - TOUCH_THRESHOLD = 40 (sensibilità swipe)
  - IO threshold = 0.6 (percentuale di sezione visibile per aggiornare l’URL)
  - Lock/cooldown ~600–900ms (evita salti multipli nella stessa gesture)

Composizione pagine:
- [src/views/SnapPage.vue](src/views/SnapPage.vue) include nell’ordine le tre sezioni:
  - Home (rosso), Servizi (azzurro), Contatti (verde).
- Il router punta sempre alla stessa “SnapPage”, ma cambia la route/URL per deep-link e sincronizzazione.

---

## Routing e deep-link

Definizione route: [src/router/index.js](src/router/index.js)
```js
export default [
  { path: '/',        name: 'home',     component: () => import('../views/SnapPage.vue') },
  { path: '/servizi', name: 'servizi',  component: () => import('../views/SnapPage.vue') },
  { path: '/contatti',name: 'contatti', component: () => import('../views/SnapPage.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]
```

- Aprendo “/servizi” o “/contatti”, lo SnapLayout si posiziona alla sezione corretta subito (senza animazione al primo mount).
- Scorrendo, quando una sezione è >60% visibile, l’URL viene aggiornato con `router.replace({ name: '...' })`, senza sporcare la history con tanti step ravvicinati.
- Clic sul menu (header) → SnapLayout scrolla alla sezione corrispondente.

Comportamento scroll del router:
- In [src/main.js](src/main.js) `scrollBehavior` restituisce `savedPosition ?? false` per evitare salti bruschi; lo scroll è gestito dal layout.

Accessibilità:
- Rispetta `prefers-reduced-motion`.
- Focus management minimo (header è navigabile, contenuto leggibile); da arricchire in seguito (annunci ARIA, focus sul titolo sezione alla navigazione via tastiera, ecc.).

---

## Stili e Bootstrap

Bootstrap è installato localmente e importato nel bundle: vedi [src/main.js](src/main.js).
- CSS: `import 'bootstrap/dist/css/bootstrap.min.css'`
- Icone: `import 'bootstrap-icons/font/bootstrap-icons.css'`
- JS: `import 'bootstrap'` (dropdown, tooltip, ecc.)

Stili nostri:
- [src/assets/main.css](src/assets/main.css): regole globali, layout pagine, colori distintivi:
  - Home: rosso
  - Servizi: azzurro
  - Contatti: verde
- Header e footer fissi in [src/App.vue](src/App.vue). Il body ha `padding-top/bottom` coerente.

---

## Proxy API e variabili d’ambiente

API client: [src/lib/api.js](src/lib/api.js)
- In dev, tutte le chiamate vanno su “/api” e vengono proxate a Laravel (http://127.0.0.1:8000) da [vite.config.js](vite.config.js).
- In build/prod, baseURL = `${VITE_API_BASE_URL}/api` (vedi [.env](.env)).

Imposta backend in locale:
- Avvia Laravel su http://127.0.0.1:8000
- Il proxy in dev è già configurato.

---

## Troubleshooting

- Vedo “You did it!” (pagina Vite template):
  - Stai avviando la cartella duplicata. Chiudi il server, va nella root del progetto e riavvia.
  - Suggerimento: avvia su porta diversa per sicurezza: `npm run dev -- --port 5174`.

- Import Bootstrap fallisce (Failed to resolve import 'bootstrap/...'):
  - Assicurati di aver installato i pacchetti nella root corretta:
    - `npm i bootstrap @popperjs/core bootstrap-icons`
  - Se serve, pulisci e reinstalla:
    - `rm -rf node_modules package-lock.json`
    - `npm install`

- Pagina bianca o scroll “impazzito”:
  - Verifica che [src/layouts/SnapLayout.vue](src/layouts/SnapLayout.vue) sia esattamente come in repo.
  - Tieni gli event listener su `wrap` (non su `window`) per evitare conflitti con l’header.
  - Riduci temporaneamente le soglie (WHEEL_THRESHOLD/TOUCH_THRESHOLD) per provare su touch/trackpad.

- Deep-link non allinea la sezione:
  - Verifica che le sezioni abbiano classi `.page` e classi-sezione (`.home`, `.servizi`, `.contatti`) come in [HomeView.vue](src/views/HomeView.vue), [ServiziView.vue](src/views/ServiziView.vue), [ContattiView.vue](src/views/ContattiView.vue).

---

## Struttura cartelle (parziale)

- src/
  - assets/
    - main.css
  - components/
    - ContactForm.vue
  - layouts/
    - SnapLayout.vue
  - lib/
    - api.js
  - router/
    - index.js
  - views/
    - SnapPage.vue
    - HomeView.vue
    - ServiziView.vue
    - ContattiView.vue
  - App.vue
  - main.js
- index.html
- vite.config.js
- .env (VITE_API_BASE_URL)
- package.json

---

## TODO / prossimi passi

- Migliorare accessibilità:
  - Spostare focus al titolo sezione quando cambia con tastiera/menu.
  - Annunci ARIA al cambio sezione.
- SEO: titoli/descrizioni/JSON-LD specifici per sezione (dinamici in base alla route).
- Ottimizzare performance:
  - Lazy-load contenuto secondario nelle sezioni non attive.
- Personalizzazione tema Bootstrap (SCSS variabili dedicate).
- Test E2E su gesture touch/trackpad (soglie differenti per device).

---

## Script npm

- `npm run dev` — Sviluppo con HMR
- `npm run build` — Build produzione
- `npm run preview` — Preview della build

---

## Licenza

Proprietario. Tutti i diritti riservati.
