# Formacions 2027 · ADF Sabadell 247

Aplicació web (PWA) desenvolupada per a la **Campanya Forestal 2027** de l'Agrupació de Defensa Forestal de Sabadell (**ADF 247**). Substitueix plataformes externes de qüestionaris per una eina pròpia, sense límit de participants, connectada directament al Google Sheet de control de l'agrupació i instal·lable al mòbil com a aplicació.

---

## Funcionalitats principals

### 1. Quiz en Directe (Projector + Mòbils)
* **Sala sincronitzada en temps real:** el ponent obre sessió, projecta el codi QR i veu en directe els voluntaris connectats (identificats per Carnet Verd o Carnet Groc).
* **Dinàmica de sala:** compte enrere sonor els últims 5 segons (amb botó de silenci), gràfic de barres per opció (A/B/C/D o Veritat/Fals), frase de reforç, ratxes d'encerts (3+ seguits) i **Pregunta Final ×2** (dobla punts sense alterar la nota real sobre 10).
* **Tancament àgil:** podi animat (3r → 2n → 1r) amb confeti, registre automàtic d'assistència i notes al Google Sheet, botó de **Copiar resum per WhatsApp** i botó de reinici segur a totes les pantalles.

### 2. Mode Refresc (Autònom)
* Pensat perquè els voluntaris que no hagin pogut assistir a una sessió o hagin quedat per sota del **7/10** puguin repassar al seu ritme des del mòbil.
* Pre-càrrega automàtica de preguntes per a una resposta immediata i explicació instantània després de cada pregunta.
* Nota de tall oficial **7/10** (`APTE` / `REPETIR`) amb registre automàtic a la pestanya `Resultats`.

### 3. Mini-valoració i Lliga Formacions 2027
* **Valoració ràpida (10 s):** en acabar qualsevol test (Directe o Refresc), el voluntari pot puntuar la sessió de l'1 al 5 i deixar dubtes o propostes (desat automàticament a la pestanya `Valoracions`).
* **Lliga 2027:** classificació acumulada de totes les formacions (F1 a F6), comptabilitzant el millor resultat de cada voluntari per sessió i amb filtre per veure la General o cada formació individualment.

### 4. Xuleta de guàrdia (consulta ràpida)
Accessible des de la barra inferior sense necessitat de càrrega externa, dividida en 4 blocs operatius:
* **Ràdio i Canals:** indicatius (`L247` / `L516`), taules de 150 MHz i 80 MHz, escala de control ràdio (`0/5` a `5/5`) i pautes PTT.
* **Alfabet i Vocabulari:** alfabet aeronàutic ICAO (A–Z) i vocabulari bàsic de ràdio.
* **Protocols de Guàrdia:** inici de servei, rols incompatibles, horaris habituals segons Pla Alfa (0–4) i fi de servei.
* **Bomba, Hidrant i Seguretat:** engegada de motobomba, ús de l'hidrant EDAR Sant Pau de Riu-sec, regla 30-30-30, LACES/OCEL i normes d'eines manuals.

---

## Arquitectura i privacitat

L'aplicació separa la part visual de les dades per mantenir la seguretat i facilitar el manteniment:

* **Frontend (aquest repositori · GitHub Pages):** serveix la interfície web, els estils, el manifest PWA i les icones.
* **Backend i Base de Dades (Google Apps Script + Google Sheets):** resideix exclusivament al Google Drive de l'ADF. Exposa una API JSON segura sense problemes de CORS i gestiona les pestanyes `Preguntes`, `Resultats` i `Valoracions`.

> **Important de seguretat:** El fitxer `Code.gs` **no s'ha de pujar mai** a aquest repositori públic. D'aquesta manera el PIN d'accés de ponent i l'estructura interna del servidor es mantenen privats dins del Google Sheet.

---

## Estructura del repositori

```text
.
├── index.html               # Aplicació completa (Voluntari, Ponent, Lliga i Xuleta)
├── manifest.json            # Configuració PWA ("Formacions") i icones adaptatives
├── logo.png                 # Escut ADF Sabadell 247 (capçalera i pantalla de benvinguda)
├── favicon.png              # Icona de pestanya del navegador (64×64)
├── apple-touch-icon.png     # Icona per a iOS / iPhone (180×180)
├── icon-192.png             # Icona estàndard Android (192×192)
├── icon-512.png             # Icona estàndard Android (512×512)
├── icon-maskable-192.png    # Icona adaptativa Android amb marge segur (192×192)
├── icon-maskable-512.png    # Icona adaptativa Android amb marge segur (512×512)
├── img/                     # (Opcional) Fotos per a preguntes visuals del quiz
└── README.md                # Aquesta documentació