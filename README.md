# ADF Sabadell 247 · App Operativa (PWA)

Aplicació web progressiva (**PWA**) d'ús intern per al voluntariat de l'**Agrupació de Defensa Forestal (ADF) de Sabadell (indicatiu L247)**. Combina eines operatives de guàrdia i cabina **100% funcionals offline** amb el sistema interactiu de **Formacions 2027** (Mode Directe tipus Kahoot, Mode Refresc i Lliga).

---

## Funcionalitats principals

### 1. Experiència d'app mòbil (PWA), Mode Offline i Mode Nit
* **Instal·lació directa (`manifest.json` + botó a l'inici):** s'instal·la a la pantalla d'inici amb el nom **ADF 247** (instal·lació nativa en 1 toc a Android i guia visual integrada per a Safari/iOS, amb avís si s'obre des de WhatsApp).
* **Mode 100% offline real (`sw.js`):** el Service Worker desa l'aplicació al mòbil perquè el **Manual**, **Cabina**, **GPS**, **Triangulador**, **Entrenador de ràdio** i **Temari** funcionin sense cobertura o en Mode Avió.
* **Mode Nit (`Nit` / `Dia`):** tema fosc per evitar enlluernaments en cabina nocturna (mantenint el fons blanc al codi QR del projector).

### 2. Pestanya «Quiz» (Formacions 2027)
* **Mode Directe (Projector + Mòbils):** connexió per QR o codi de sala, pregunta final amb puntuació **×2**, ratxes d'encerts, suport de fotografies ampliables i mini-valoració post-sessió (10 segons).
* **Mode Refresc (al meu ritme):** tests autònoms amb nota de tall **7/10**, bloquejats per defecte fins que el ponent els activa.

### 3. Pestanya «Lliga» i «El meu progrés»
* **El meu progrés 2027:** cercador per nom amb semàfor visual de les 6 formacions (`F1`–`F6`) i seguiment del llindar d'assistència **>51%** (4 de 6 aptes).
* **Lliga Formacions 2027:** classificació general acumulada i per sessió (comptabilitza el millor resultat de cada voluntari entre Directe i Refresc).

### 4. Pestanya «Manual» (Xuleta de guàrdia offline)
* **Cercador instantani offline** per paraules clau sobre tot el contingut operatiu.
* **7 blocs operatius:**
  1. **Ràdio i indicatius:** `L247`, Control Vallès (`Vallès 10` / `L516`), canalímetre `150 MHz` (`C16`, `SBD 1`, directes `C4`/`C7`), `80 MHz`, xarxa `RESCAT` (TETRA), control ràdio `0/5–5/5`, pautes PTT, alfabet ICAO i vocabulari.
  2. **Flota i material:** fitxes operatives de `S-200`, `S-401`, `S-402` i `S-403`, equipament i gestió de tablets.
  3. **Guàrdia i Pla Alfa:** convocatòries (<48 h), pas a pas d'inici/fi de vigilància, rols incompatibles i nivells Pla Alfa (`0` a `4`).
  4. **Intervenció i fum:** activació fora d'horari (prealerta/alerta), guia de cant de columnes, posicionament segur del vehicle, `L.A.C.E.S. / OCEL` i regla `30-30-30`.
  5. **Bomba, hidrant i fuel:** engegada de motobomba (8 passos), hidrant EDAR Sant Pau de Riu-sec (amb enllaç a Google Maps) i protocol de targetes de combustible.
  6. **Primers auxilis:** criteris de cremades greus (112), actuació en cremades lleus (5 passos), cop de calor i inhalació de fum (CO).
  7. **Telèfons institucionals:** 112, Control Central ADF, FADFVOC, Control Vallès, Agents Rurals i REMN Bombers.

### 5. Pestanya «Cabina» (Eines operatives de camp)
* **GPS i fum:** conversió directa del GPS del mòbil (sense dades) a coordenades **ETRS89 UTM Fus 31T** + assistent de **cant de columna** llest per ràdio o per enviar per WhatsApp al **Cap Operatiu**.
* **Triangulació de columnes:**
  * Accés directe a **[TowerCat.cat](https://towercat.cat/)** (xarxa oficial de torres de guaita de Catalunya) en pantalla completa o incrustat.
  * **Triangulador natiu de voluntaris (UTM 31T):** creua 2, 3 o més visuals (intersecció exacta o mínims quadrats amb radi d'incertesa ±m), amb punts predefinits d'alta visibilitat (**Bon Vilar**, **Turó de Sant Pau** i **Serra Sant Iscle / Espartanos**), lectura de GPS, **brúixola tàctica en directe** (multi-motor Android/iOS), mapa interactiu **Leaflet** amb 3 capes (**Topogràfic ICGC**, **Satèl·lit ICGC** i **Mapa carrers OSM** + radar esquemàtic offline) i enviament al **Cap Operatiu**.
* **Checklist de vehicle:** revisió de 8 punts (`S-200`, `S-401`, `S-402`, `S-403`) per a inici, durant la guàrdia, fi de servei o post-intervenció. Registra les revisions a la pestanya `Incidencies` del Google Sheet i permet avisar per WhatsApp el **Responsable de Manteniment**.
* **Entrenador de ràdio (offline):** pràctiques ràpides de canals, indicatius, escala `0/5–5/5`, vocabulari i deletreig **ICAO** amb ratxa i rècord local.

### 6. Pestanya «Temari»
* Resum estructurat de les 6 sessions oficials (`F1` a `F6`):
  * **F1:** ADF, incendis forestals, eines i EPIs
  * **F2:** Comunicacions, cartografia i primers auxilis
  * **F3:** Combustibles i atac indirecte + pràctica d'eines
  * **F4:** Meteorologia, orientació i Pla Alfa
  * **F5:** Conducció 4×4 i atac directe + pràctica
  * **F6:** Protocols i simulacre final
* Sincronització automàtica amb la pestanya `Calendari` del Google Sheet i descàrrega d'esdeveniments **`.ics`** (Android i iPhone, amb recordatori 24 h abans).

### 7. Panell de Ponent / Projector
* Obertura de sala amb QR, llista de voluntaris connectats, control de temps amb sons Web Audio, gràfic de respostes en directe, podi animat amb confeti i resum preparat per a WhatsApp.
* Control en 1 clic per **Bloquejar / Desbloquejar el Mode Refresc**.
* **Radar de punts fluixos:** mostra automàticament les 3 preguntes més fallades en acabar la sessió i permet consultar l'històric acumulat per formació.

---

## Arquitectura i fitxers

### Frontend (GitHub Pages)
```text
├── index.html             # Aplicació principal (HTML + CSS + JS)
├── manifest.json          # Configuració PWA (nom "ADF 247" i icones)
├── sw.js                  # Service Worker per a funcionament offline (v6)
├── logo.png               # Escut ADF Sabadell 247
├── favicon.png            # Icona del navegador (64×64)
├── apple-touch-icon.png   # Icona iOS (180×180)
├── icon-192.png           # Icona PWA estàndard (192×192)
├── icon-512.png           # Icona PWA alta resolució (512×512)
├── icon-maskable-192.png  # Icona adaptativa Android (192×192)
├── icon-maskable-512.png  # Icona adaptativa Android (512×512)
└── README.md              # Aquesta documentació
```

### Backend (Google Apps Script + Google Sheets)
El fitxer **`Code.gs`** s'executa com a Aplicació Web dins del Google Sheet de control (**Extensions → Apps Script**) i gestiona 6 pestanyes:

| Pestanya | Funció |
| :--- | :--- |
| `Preguntes` | Banc de preguntes per sessió (`QUIZ` o `VF`, temps, explicació i URL d'imatge opcional a la columna L). |
| `Resultats` | Registre automàtic de totes les notes i puntuacions (Directe i Refresc) que alimenta la Lliga i El meu progrés. |
| `Valoracions` | Puntuacions (1–5) i comentaris post-sessió dels voluntaris. |
| `Incidencies` | Registre de checklists de vehicles, quilometratge i avaries comunicades des de Cabina. |
| `Calendari` | Dates oficials (`YYYY-MM-DD`), horaris i ubicació de les sessions `F1`–`F6` per generar els arxius `.ics`. |
| `Estadistiques` | Percentatge d'encert per pregunta que alimenta el Radar de punts fluixos del ponent. |

---

## Seguretat i privacitat

* **Zero credencials ni PINs al repositori públic:** tant el PIN d'accés del voluntariat (`CONFIG.ACCESS_PIN`) com el PIN de ponent (`CONFIG.ADMIN_PIN`) es verifiquen exclusivament al servidor (`Code.gs`).
* **Canvi remot de PIN:** modificant `CONFIG.ACCESS_VERSION` a `Code.gs` es força el tancament de sessió a tots els dispositius per demanar el nou PIN.
* **Telèfons personals només en local:** l'app pública no inclou cap telèfon mòbil personal. Cada voluntari pot desar opcionalment el telèfon del **Cap Operatiu** i del **Responsable de Manteniment** dins el seu propi mòbil (`localStorage`) per agilitzar els avisos per WhatsApp.

---

## Desplegament i actualitzacions

1. **Actualitzar el frontend (GitHub Pages):** pujar els canvis de `index.html`, `manifest.json` o `sw.js` a la branca `main`. Si es modifiquen arxius estàtics, incrementar la versió de `CACHE_NAME` dins de `sw.js` per forçar l'actualització de la memòria cau offline.
2. **Actualitzar el backend (Google Apps Script):** enganxar el codi a `Code.gs`, desar i anar a **Implementa → Gestiona les implementacions → Edita → Nova versió → Implementa** (mantenint la mateixa URL `/exec` configurada a `API_URL` dins de `index.html`).
3. **Control ràpid des del Google Sheet:** el menú superior **`ADF 247 Quiz`** permet reiniciar una sala en directe, bloquejar/desbloquejar el Mode Refresc, recarregar les preguntes a la memòria cau i verificar totes les pestanyes.