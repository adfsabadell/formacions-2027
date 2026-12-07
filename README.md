# 🌲 ADF Sabadell 247 · App Operativa (v14.1)

**Aplicació Web Progressiva (PWA)** dissenyada a mida per al voluntariat, els Caps de Colla, els Caps Operatius i la Junta de l'**Agrupació de Defensa Forestal de Sabadell (L247)**.

Funciona com una app nativa instal·lable a Android i iPhone, amb **mode 100% offline** per a les eines crítiques de muntanya i sincronització en temps real amb **Google Sheets + Google Apps Script** (sense servidors de pagament).

---

## 🚀 Característiques Generals

* **PWA Instal·lable i Offline (`sw.js` v14.1):** Accés directe a la pantalla d'inici del mòbil. El Manual de guàrdia, el GPS UTM 31T, el Triangulador manual, el Temari i l'Entrenador funcionen **sense cobertura mòbil**.
* **Mode Nit (Pantalla Fosca):** Canvi ràpid entre *Dia* i *Nit* a la barra superior per no enlluernar dins la cabina dels vehicles en guàrdies o intervencions nocturnes.
* **Botó d'Emergència `112` (1 toc):** Sempre accessible a la barra superior. Obre una pantalla de lletra gegant amb:
  * Posició GPS actual en **ETRS89 UTM Fus 31T** i Lat/Lon (per dictar directament al 112).
  * Botó directe de trucada al **112** i còpia ràpida de coordenades.
  * Recordatori del **Protocol PAS** i criteris de **cremades greus**.
* **Seguretat per PIN:** Porta d'accés restringida per al voluntariat i PIN separat de comandament per al **Panell de Ponent / Projector**.

---

## 🧭 Mòduls de l'Aplicació

### 1. Cabina i Camp (Eines Operatives)

Dividit en 4 subpestanyes operatives + configuració privada local de telèfons WhatsApp (Cap Operatiu i Responsable de Manteniment, desats només al mòbil):

#### 📍 Camp i GPS
* **GPS ETRS89 UTM Fus 31T (Offline):** Càlcul matemàtic local de coordenades UTM, precisió en metres, altitud, còpia ràpida i obertura a Google Maps.
* **Mapa d'hidrants, accessos i cadenes:** Accés directe al mapa operatiu de l'ADF 247.
* **Meteo en directe + Regla 30-30-30:** Lectura automàtica de l'estació oficial **XEMA Sabadell - Parc Agrari** (temperatura, humitat relativa, vent i ratxes en hora local) amb semàfor automàtic de risc `0/3` a `3/3`.
* **Pla Alfa d'avui (Automàtic):** Consulta automàtica a la capa oficial d'Agents Rurals (ArcGIS `pla_alfa_municipal_avui_wgs84`, municipi `081878` Sabadell) pintant el nivell del dia (`Alfa 0` a `Alfa 4`) amb el color oficial i enllaç al mapa. Inclou pla B manual des del Panell de Ponent i actualització automàtica diària a les 08:15 h.
* **Assistent de Cant de Columna (Guia Bombers):** Formulari tàctil per generar el guió reglamentari (ubicació UTM, forma, densitat, color, focus, alineacions `0/3` a `3/3` i afectació) llest per cantar per ràdio o enviar per WhatsApp al Cap Operatiu.

#### 🚒 Vehicles i km (Flota 360º)
* **Formulari oficial de km:** Enllaç directe al registre de quilòmetres d'inici i fi de servei (`ja.cat/CampanyaADF247`).
* **Semàfor d'estat de la flota en temps real (`S-401`, `S-402`, `S-403`, `S-200`):**
  * **Avaries persistents (`Oberta` / `Resolta`):** Si un vehicle té una incidència o falta material, l'avís es manté visible al semàfor encara que es facin revisions posteriors, fins que Manteniment la tanca.
  * **Control de caducitats (`Flota_Caducitats`):** Alertes automàtiques en groc (<30 dies) o vermell (caducat) per a ITV, assegurances, extintors, farmacioles o revisions de motobomba.
* **Check-List complet per vehicle:** Integra íntegrament el **Check-List oficial del S-401 (0993 FVY)** en 9 blocs desplegables (*Zona Davantera/Motor, Interior, Laterals Dret/Esquerra amb danys previs documentats, Zona Darrera, Bomba i Aigua, Caixa d'Eines/Racords BCN, Eines Manuals, Eines Mecàniques/Motoserra i Altres*), més plantilles específiques per a **S-402**, **S-403** i **S-200**. Inclou botó *Marcar bloc OK*, registre directe al Google Sheet i enviament formatat a Manteniment per WhatsApp.
* **Registre ràpid d'Intervenció d'Incendi:** Alimenta la taula oficial de 18 columnes i el mapa de la Memòria anual (amb Pla Alfa autoomplert i botó *GPS aquí*).
* **Registre d'Activitat / Hores de Guàrdia:** Per anotar guàrdies forestals, operatius especials, preventius, actes divulgatius i formacions externes.

#### 🔺 Triangulació de Columnes
* **Integració TowerCat.cat:** Accés directe a la xarxa oficial de torres de guaita de Catalunya (pantalla completa o incrustat).
* **Triangulació Col·laborativa en Directe:**
  * Cada vehicle indica el seu indicatiu, captura **GPS** i **Brúixola** i prem *Enviar visual en directe*.
  * **Sincronització automàtica intel·ligent:** Refresca cada 6 segons només mentre la pestanya de Triangulació està oberta i la pantalla encesa (zero consum en segon pla).
  * Quan hi ha 2 o més dotacions actives, el mapa dibuixa automàticament les visuals, el punt **FUM (UTM 31T)** i el cercle d'incertesa sobre capes **ICGC Topogràfic**, **ICGC Satèl·lit (Ortofoto)** o **OpenStreetMap**.
  * Botó **Passar a Intervenció** que carrega directament les coordenades triangulades al formulari de la Memòria.
* **Triangulador Manual / Offline:** Permet creuar 2 o més punts sense cobertura (amb punts d'alta visibilitat predefinits del Vallès, importació ràpida de missatges de WhatsApp, modal de **Brúixola tàctica** compatible amb Android i iOS, i radar SVG de suport offline).

#### 📻 Entrenador Operatiu (Offline)
* Qüestionaris infinits sense connexió amb comptador de ratxa i rècord personal per practicar:
  * **Decisions tàctiques de camp** (posicionament vehicle, rols incompatibles, L.A.C.E.S., 30-30-30, cremades, fum/CO).
  * **Canals i indicatius** (150 MHz, 80 MHz, RESCAT).
  * **Alfabet aeronàutic ICAO** (lletres i codis reals com `L247`, `S401`, `SOC`).
  * **Control ràdio (0/5–5/5) i vocabulari PTT**.

---

### 2. Manual i Xuleta de Guàrdia (100% Offline)

Inclou un **cercador instantani offline** que filtra per tot el contingut i 7 pestanyes operatives:
1. **Ràdio i indicatius:** Indicatius interns (`Sabadell 10–80`), canalímetre 150 MHz, 80 MHz, RESCAT, indicatius comarcals (`FADFVOC`), control ràdio, pautes PTT, alfabet ICAO i vocabulari.
2. **Flota i material:** Estat en temps real + fitxes d'equipament de `S-200`, `S-401`, `S-402`, `S-403` i ús de tablets.
3. **Guàrdia i Pla Alfa:** Convocatòries (<48 h), inici/fi de vigilància, rols incompatibles, normes de base i operativa per nivell del Pla Alfa (`0–4`).
4. **Intervenció i fum:** Activació fora d'horari, cant de columnes, prioritaris (Hospital Parc Taulí, `AUX1`), posicionament segur, L.A.C.E.S. / OCEL i línies vermelles.
5. **Bomba, hidrant i fuel:** Mapa d'hidrants, engegada de motobomba en 8 passos, protocol de l'**hidrant EDAR Sant Pau de Riu-sec** (24 h, coordenades i volum per vehicle) i targetes de combustible.
6. **Primers auxilis:** Criteris de cremades greus (112), actuació en cremades lleus en 5 passos, cop de calor i monòxid de carboni (CO).
7. **Telèfons:** Accés directe de trucada als telèfons institucionals (112, Control Central ADF, FADFVOC, Agents Rurals, REMN Bombers).

---

### 3. Formacions, Quiz en Directe i Lliga 2027

* **Quiz en Directe (tipus Kahoot):**
  * El ponent obre sala i projecta el **codi QR** i codi de sala.
  * Preguntes amb temporitzador sincronitzat, sons natius (Web Audio API), suport per a fotografies ampliables, ratxes d'encerts, **Pregunta Final x2 punts**, gràfics de barres en directe, **podi animat amb confeti** i botó *Copiar resum WhatsApp*.
  * **Mini-valoració (10 segons):** Al final de cada test, el voluntari puntua la sessió (1–5) i pot anotar dubtes.
* **Mode Refresc (al meu ritme):** Controlat pel ponent (bloquejat fins passada la formació). Tall d'apte a **7/10** amb explicació immediata de cada resposta.
* **Lliga Formacions 2027 i «El meu progrés»:** Classificació general i per sessió, més un cercador individual amb el **semàfor F1–F6** per comprovar l'objectiu del **>51%** d'assistència/superació.
* **Temari F1–F6 i Calendari:** Resums d'estudi de les 6 formacions oficials amb integració de dates des del Google Sheet i descàrrega d'esdeveniments **`.ics`** per afegir al calendari del mòbil.

---

### 4. Panell de Ponent i Memòria d'Activitat en 1 Clic

Accessible amb el PIN de comandament:
* **Control de sala del Quiz** i **Radar de punts fluixos** (detecta les 3 preguntes més fallades de cada sessió).
* **Bloqueig / Desbloqueig del Mode Refresc** i **Selector manual del Pla Alfa**.
* **Flota 360º · Avaries obertes:** Llista d'incidències pendents amb botó **Marcar resolta** en 1 toc.
* **Memòria d'Activitat Anual en 1 clic (PDF oficial):**
  * Replica l'estructura institucional completa de la Memòria de l'ADF Sabadell 247: **Portada**, **1. Introducció (SFADF/Federacions)**, **2. Orígens i marc normatiu (INFOCAT, DUPROCIM, PPI 2023–2028)**, **3. Organigrama i cens de voluntariat**, **4. Vehicles**, **5. Comunicacions**, **6. Xarxes socials**, **7. Pla Alfa**, **8. Activitats realitzades (Sectors 1–3, Taula 01 Catalunya 2000–actual, Taula d'actuacions de 18 columnes, KPIs i jornades de 8 h, Mapa 03 interactiu, Gràfics històrics vectorials 2020–actual, Operatius especials, Preventives, Culturals i Formacions)**, **Noves activitats previstes**, **Galeria d'imatges** (compatible amb enllaços de Google Drive) i **Contraportada**.
  * Exportació directa a **PDF A4** net (`Imprimir / Desar PDF`) i còpia de resum executiu per a la Junta.

---

## 🗂️ Estructura del Projecte

### Fitxers Frontend (GitHub Pages)
* `index.html` — Aplicació completa (HTML, CSS i JS en un sol fitxer).
* `sw.js` — Service Worker per a funcionament offline i gestió de memòria cau (`v14.1`).
* `manifest.json` — Configuració PWA (nom, colors, icones i mode pantalla completa).
* `logo.png`, `favicon.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-*.png` — Identitat visual de l'ADF Sabadell 247.

### Backend (Google Apps Script + Google Sheets)
* `Code.gs` — API REST completa (`doGet` / `doPost`), memòria cau ràpida (`CacheService`), connectors externs (XEMA Dades Obertes i ArcGIS Pla Alfa) i menú personalitzat **`ADF 247 Quiz`** al Google Sheet.
* **Pestanyes del Google Sheet** (creades automàticament amb `ADF 247 Quiz → Verificar / crear pestanyes`):
  * `Preguntes`, `Resultats`, `Valoracions`, `Calendari` — Formacions, Quiz i Lliga.
  * `Incidencies`, `Flota_Caducitats` — Flota 360º, checklists, avaries obertes/resoltes i caducitats.
  * `Intervencions`, `Activitats`, `Historic_Anys`, `Memoria_Config`, `Memoria_Fotos`, `Memoria_Resum` — Dades operatives i generació de la Memòria anual.

---

## ⚙️ Guia Ràpida de Desplegament i Manteniment

1. **Google Apps Script (`Code.gs`):**
   * Enganxa `Code.gs` a **Extensions → Apps Script** del Google Sheet.
   * Assegura't que `appsscript.json` inclou els permisos `spreadsheets`, `script.external_request` i `script.scriptapp`.
   * Publica a **Implementar → Gestionar implementaciones → Nova versió** (accés: *Qualsevol usuari*).
   * Al Google Sheet, executa **`ADF 247 Quiz → Verificar / crear pestanyes`** i **`Activar actualització diària Pla Alfa (08:15 h)`**.
2. **GitHub Pages (`index.html` + `sw.js`):**
   * Verifica que `API_URL` dins d'`index.html` apunta a l'URL `/exec` de la implementació d'Apps Script.
   * Puja `index.html` i `sw.js` a l'arrel del repositori. En ~1 minut els mòbils actualitzaran el Service Worker automàticament.

---

*Desenvolupat per al voluntariat de l'**ADF Sabadell 247** · Campanya Forestal 2026–2027.*