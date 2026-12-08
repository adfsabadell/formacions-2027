# ADF Sabadell 247 · App Operativa (v16.7)

Aplicació web progressiva (**PWA**) d'ús intern per al voluntariat de l'**Agrupació de Defensa Forestal de Sabadell (L247)**. Combina eines operatives de campanya **100% funcionals sense cobertura (offline)** amb gestió en temps real connectada a **Google Sheets / Drive** i notificacions **Push (OneSignal)**.

---

## Funcionalitats principals

### 1. Accés, Rols i Seguretat
* **Inici de sessió individual:** accés amb usuari i contrasenya (xifrada amb `SHA-256` a Google Apps Script) i gestió de sessió amb caducitat automàtica per inactivitat (45 min) o temps màxim (8 h).
* **Accés general amb codi (Formació):** entrada ràpida amb el codi general (`ACCESS_PIN`) limitada exclusivament a **Quiz, Lliga, Entrenador i Temari**, mantenint protegida tota l'operativa interna (Manual, Flota, GPS, Memòria, Notificacions i Gestió).
* **Control per rols:**
  * **Voluntari:** accés operatiu complet (Quiz, Lliga, Manual, Cabina/Flota/Triangulació, pujada de fotos a Memòria, Temari i botó 112).
  * **Formacions:** projector i sala de Quiz en directe (QR, podi animat, sons, resum WhatsApp), bloqueig/desbloqueig del Mode Refresc i radar de punts fluixos.
  * **Manteniment:** panell **Flota 360º** amb semàfor de vehicles, gestió i tancament d'avaries obertes, edició de caducitats (ITV, assegurança, extintors) i històric de check-lists.
  * **Administració:** control del Pla Alfa diari, gestió d'usuaris (altes, baixes, carnets i rols), enviament i neteja de notificacions Push/in-app, caducitat automàtica d'avisos, registre d'incendis/guàrdies i generació oficial de la **Memòria Anual en PDF**.
* **Configuració recomanada (PWA + Push):** assistent inicial suau per instal·lar l'app a la pantalla d'inici i activar OneSignal, amb opció de continuar al navegador i avís de privacitat (RGPD) integrat.

### 2. Formacions 2027 (Quiz, Lliga i Temari)
* **Mode Directe (tipus Kahoot):** sala sincronitzada amb codi QR per a projector, compte enrere, pregunta final x2, ratxes, confeti i mini-valoració de 10 segons.
* **Mode Refresc:** test autònom al ritme de cada voluntari (bloquejable des del panell de Formacions).
* **Lliga Formacions 2027:** classificació general i per sessió (F1–F6) + semàfor individual *El meu progrés* (objectiu >51% i tall de 7/10).
* **Temari F1–F6:** resum operatiu offline i calendari de sessions amb exportació `.ics` al calendari del mòbil.

### 3. Manual i Xuleta de Guàrdia (100% Offline)
* Cercador instantani offline i 7 blocs operatius: **Ràdio i indicatius** (150 MHz, 80 MHz, RESCAT, ICAO, control ràdio), **Flota i material** (S-200, S-401, S-402, S-403), **Guàrdia i Pla Alfa**, **Intervenció i cant de columnes**, **Bomba, hidrant EDAR i combustible**, **Primers auxilis** i **Telèfons institucionals**.

### 4. Cabina i Camp
* **GPS ETRS89 UTM Fus 31T:** càlcul exacte offline de coordenades UTM i Lat/Lon, còpia ràpida i obertura a Google Maps.
* **Meteo en directe i Pla Alfa:** lectura de l'estació XEMA Sabadell - Parc Agrari amb **Radar 30-30-30** i indicador del **Pla Alfa d'avui** (Agents Rurals).
* **Assistent de cant de columna:** generador de guió (Guia Bombers) llest per copiar o enviar per WhatsApp al Cap Operatiu.
* **Triangulació de columnes:** accés a TowerCat, **sala col·laborativa en directe** entre dotacions i triangulador manual/offline UTM 31T amb **brúixola en directe** i mapa interactiu (ICGC Topogràfic, Satèl·lit i OSM).
* **Flota 360º:** enllaç al formulari oficial de km, semàfor d'estat en temps real i **Check-List per vehicle** amb fotografies de referència ampliables (S-401 oficial, S-402, S-403, S-200).
* **Entrenador operatiu offline:** pràctica de canals, alfabet ICAO, control ràdio i decisions tàctiques de camp.
* **Botó 112 (Emergència):** accés en 1 toc amb coordenades UTM en lletra gegant, trucada directa al 112 i protocol PAS / cremades greus.

### 5. Memòria d'Activitat i Notificacions
* **Registre de campanya:** pujada de fotografies comprimides directament a Google Drive (`ADF247_Memoria_Fotos`) per a tots els voluntaris; registre d'intervencions d'incendi i hores de guàrdia/activitats reservat a **Administració**.
* **Generador de Memòria en 1 clic:** document institucional complet (portada, KPIs, taula d'intervencions, mapa estàtic, gràfics 2020–actual, activitats, formacions i galeria) llest per imprimir o desar en **PDF A4** (vertical o horitzontal).
* **Notificacions Push + Campaneta:** enviament segmentat per col·lectiu (tots, carnet groc, carnet verd, rols), neteja manual individual o total per a Administració i esborrat automàtic configurable (24 h per defecte).

---

## Estructura del repositori

```text
├── index.html               # Aplicació completa (HTML + CSS + JS)
├── sw.js                    # Service Worker unificat (cau Offline PWA + OneSignal)
├── OneSignalSDKWorker.js    # Worker de compatibilitat OneSignal (delega a sw.js)
├── manifest.json            # Manifest PWA (nom, colors i icones)
├── s401_photos.js           # Fotografies integrades del Check-List S-401 (offline)
├── memoria_2025_photos.js   # Pack fotogràfic de la Memòria 2025 (càrrega sota demanda)
├── Code.gs                  # Backend Google Apps Script (NO s'executa a GitHub Pages)
├── logo.png / favicon.png   # Imatges i icones PWA (192, 512, maskable, apple-touch-icon)
└── README.md                # Aquesta documentació
```

---

## Desplegament i actualització

### 1. Backend (Google Sheets + Apps Script)
1. Obre el Google Sheet de control de l'ADF Sabadell 247 i ves a **Extensions → Apps Script**.
2. Enganxa el contingut de **`Code.gs`** i desa el projecte.
3. Ves a **Implementa → Gestiona les implementacions → Edita → Nova versió → Implementa** (accés: *Qualsevol usuari*).
4. Verifica que la constant `API_URL` dins d'`index.html` apunta a la URL `/exec` de la implementació activa.

### 2. Frontend (GitHub Pages)
1. Puja a l'arrel del repositori (branca `main`) els fitxers **`index.html`**, **`sw.js`**, **`OneSignalSDKWorker.js`**, **`s401_photos.js`** i **`memoria_2025_photos.js`** (juntament amb `manifest.json` i les icones).
2. Assegura't que **GitHub Pages** està activat en HTTPS (requisit per al Service Worker, GPS, brúixola i notificacions Push).
3. En actualitzar de versió, el `CACHE_NAME` dins `sw.js` renova automàticament la memòria cau dels mòbils.

### 3. Notificacions Push (OneSignal)
1. Al panell d'OneSignal (Web Push), configura el domini de GitHub Pages i el Service Worker apuntant a `sw.js`.
2. Dins l'app, entra com a **Administració → Configuració OneSignal** i introdueix l'**App ID** i la **REST API Key** (la clau privada es desa exclusivament a `ScriptProperties` de Google Apps Script, mai al repositori públic).

---

## Privacitat i ús intern (RGPD)

* Aquesta aplicació és d'ús exclusiu per al voluntariat de l'**ADF Sabadell (L247)** amb finalitats operatives, formatives i de prevenció d'incendis forestals.
* Les dades operatives s'emmagatzemen a **Google Workspace / Drive** i les notificacions Push es gestionen mitjançant **OneSignal** (únicament per a avisos interns).
* Els telèfons de WhatsApp del Cap Operatiu i de Manteniment configurables a *Cabina* es guarden **exclusivament en local al dispositiu del voluntari** (`localStorage`) i mai s'envien a cap servidor.
* Les notificacions Push són opcionals i es poden silenciar o desactivar en qualsevol moment des dels ajustos del telèfon.