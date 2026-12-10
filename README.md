# ADF Sabadell 247 · App Operativa (v16.13)

Aplicació web progressiva (**PWA**) d'ús intern per al voluntariat de l'**Agrupació de Defensa Forestal de Sabadell (L247)**. Combina eines operatives de campanya **100% funcionals sense cobertura (offline)** amb gestió en temps real connectada a **Google Sheets / Drive** i notificacions **Push (OneSignal)**.

---

## Funcionalitats principals

### 1. Accés, Rols, Càrrecs i Seguretat
* **Inici de sessió individual:** accés amb usuari i contrasenya (xifrada amb `SHA-256` a Google Apps Script). Respecta exactament les majúscules i minúscules en desar el nom d'usuari (p. ex. `247/GI/105`), mentre que el login i el control de duplicats funcionen sense distinció de majúscules. Inclou caducitat automàtica per inactivitat (45 min) o temps màxim (8 h).
* **Etiquetes de càrrec operatiu:** identificació visual automàtica (per càrrec assignat o indicatiu) per a **Caps Operatius** en **blau** (`SBD 10/11`) i **Caps de Colla** en **vermell** (`SBD 20–60`), reflectida a la barra superior, a la targeta de sessió, al perfil de l'usuari i al llistat de gestió d'usuaris.
* **Accés general amb codi (Formació):** entrada ràpida amb el codi general (`ACCESS_PIN`) limitada exclusivament a **Quiz, Lliga, Entrenador i Temari / Formació Oberta**, mantenint protegida tota l'operativa interna (Manual, Arxius Operatius, Flota, GPS, Memòria, Notificacions i Gestió).
* **Control per rols:**
  * **Voluntari:** accés operatiu complet (Quiz, Lliga, Manual + Arxius Drive d'Informació Operativa, Cabina/Flota/Triangulació, pujada de fotos a Memòria, Temari + Formació Oberta de Drive i botó 112).
  * **Formacions:** projector i sala de Quiz en directe (QR, podi animat, sons, resum WhatsApp), bloqueig/desbloqueig del Mode Refresc i radar de punts fluixos.
  * **Manteniment:** panell **Flota 360º** amb semàfor de vehicles, gestió i tancament d'avaries obertes, edició de caducitats (**ITV i extintors**) i històric de check-lists.
  * **Administració:** supervisió del **Pla Alfa automàtic** (amb botó de sincronització directa amb Agents Rurals), gestió d'usuaris (altes, baixes, carnets, càrrec operatiu i rols), enviament i neteja de notificacions Push/in-app, caducitat automàtica d'avisos, registre d'incendis/guàrdies i generació oficial de la **Memòria Anual editable en Word (`.docx`)**.
* **Configuració recomanada (PWA + Push):** assistent inicial suau per instal·lar l'app a la pantalla d'inici i activar OneSignal, amb opció de continuar al navegador i avís de privacitat (RGPD) integrat.

### 2. Formacions 2027 (Quiz, Lliga, Temari i Formació Oberta)
* **Mode Directe (tipus Kahoot):** sala sincronitzada amb codi QR per a projector, compte enrere, pregunta final x2, ratxes, confeti i mini-valoració de 10 segons.
* **Mode Refresc:** test autònom al ritme de cada voluntari (bloquejable des del panell de Formacions).
* **Lliga Formacions 2027:** classificació general i per sessió (F1–F6) + semàfor individual *El meu progrés* (objectiu >51% i tall de 7/10).
* **Temari F1–F6:** resum operatiu offline i calendari de sessions amb exportació `.ics` al calendari del mòbil.
* **Formació Oberta (Google Drive en directe):** biblioteca integrada dins *Temari* i sincronitzada automàticament amb la carpeta **Formació Oberta** de Drive. Mostra subcarpetes desplegables, cercador instantani, etiqueta `Actualitzat` per a canvis recents, visor integrat dins l'app, accés directe a Drive i còpia local de l'índex per a consulta offline.

### 3. Manual i Xuleta de Guàrdia (100% Offline + Informació Operativa Drive)
* Cercador instantani offline i 7 blocs operatius: **Ràdio i indicatius** (150 MHz, 80 MHz, RESCAT, ICAO, control ràdio), **Flota i material** (S-200, S-401, S-402, S-403), **Guàrdia i Pla Alfa**, **Intervenció i cant de columnes**, **Bomba, hidrant EDAR i combustible**, **Primers auxilis** i **Telèfons institucionals**.
* **Arxius Drive (Informació Operativa):** 8a subpestanya sincronitzada automàticament amb la carpeta **Informació Operativa** de Google Drive (cercador, visor dins l'app, botó *Actualitzar ara* i còpia de l'índex offline). Accessible únicament per al voluntariat autenticat.

### 4. Cabina i Camp
* **GPS ETRS89 UTM Fus 31T:** càlcul exacte offline de coordenades UTM i Lat/Lon, còpia ràpida i obertura a Google Maps.
* **Meteo en directe i Pla Alfa automàtic:** lectura de l'estació XEMA Sabadell - Parc Agrari amb **Radar 30-30-30** i indicador del **Pla Alfa d'avui 100% automàtic** des de la capa oficial d'Agents Rurals (sense selecció manual).
* **Assistent de cant de columna:** generador de guió (Guia Bombers) llest per copiar o enviar per WhatsApp al Cap Operatiu.
* **Triangulació de columnes:** accés a TowerCat, **sala col·laborativa en directe** entre dotacions i triangulador manual/offline UTM 31T amb **brúixola en directe** i mapa interactiu (ICGC Topogràfic, Satèl·lit i OSM).
* **Flota 360º:** enllaç al formulari oficial de km, semàfor d'estat en temps real (avaries obertes i alertes d'ITV/extintors) i **Check-List per vehicle** amb fotografies de referència ampliables (S-401 oficial, S-402, S-403, S-200).
* **Entrenador operatiu offline:** pràctica de canals, alfabet ICAO, control ràdio i decisions tàctiques de camp.
* **Botó 112 (Emergència):** accés en 1 toc amb coordenades UTM en lletra gegant, trucada directa al 112 i protocol PAS / cremades greus.

### 5. Memòria d'Activitat (Word `.docx`) i Notificacions
* **Registre de campanya:** pujada de fotografies comprimides directament a Google Drive (`ADF247_Memoria_Fotos`) per a tots els voluntaris; registre d'intervencions d'incendi i hores de guàrdia/activitats reservat a **Administració**.
* **Generador de Memòria editable en Word (`.docx`) en 1 clic:** exportació nativa a document `.docx` editable (compatible amb Microsoft Word, Google Docs i LibreOffice Writer) en format **A4 Vertical o Horitzontal**. Inclou portada i contraportada, capçalera i numeració dinàmica de pàgines, títols estructurats, taules natives (intervencions, Catalunya, emissores, Pla Alfa, KPIs i formacions), Mapa 03 i gràfics 2020–actual en PNG i fotografies incrustades des de Drive amb peu editable.
* **Notificacions Push + Campaneta:** enviament segmentat per col·lectiu (tots, carnet groc, carnet verd, rols), neteja manual individual o total per a Administració i esborrat automàtic configurable (24 h per defecte).

---

## Estructura del repositori

```text
├── index.html               # Aplicació completa (HTML + CSS + JS + exportador .docx)
├── sw.js                    # Service Worker unificat (cau Offline PWA + OneSignal)
├── OneSignalSDKWorker.js    # Worker de compatibilitat OneSignal (delega a sw.js)
├── manifest.json            # Manifest PWA (nom, colors i icones)
├── s401_photos.js           # Fotografies integrades del Check-List S-401 (offline)
├── memoria_2025_photos.js   # Pack fotogràfic de la Memòria 2025 (càrrega sota demanda)
├── Code.gs                  # Backend Google Apps Script (NO s'executa a GitHub Pages)
├── logo.png / favicon.png   # Imatges i icones PWA (192, 512, maskable, apple-touch-icon)
└── README.md                # Aquesta documentació