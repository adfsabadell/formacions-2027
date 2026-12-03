# Quiz Formacions · ADF Sabadell 247

Aplicació web pròpia (substitut gratuït de Kahoot) per a les formacions anuals de l'ADF Sabadell 247:
- **Mode Directe:** Projector amb QR + mòbils dels voluntaris sincronitzats en temps real.
- **Mode Refresc:** Autònom des del mòbil per practicar o repetir fins a assolir la nota de tall (**7/10**).
- **Base de dades:** Google Sheets (`Preguntes` i `Resultats`).

## Posada en marxa (3 minuts)

### 1. Activar el Backend al Google Sheet (`Code.gs`)
1. Obre el Google Sheet **Quiz Formacions ADF Sabadell 2027**.
2. Ves a **Extensions → Apps Script**.
3. Esborra el que hi hagi a `Codi.gs` i enganxa el contingut de **`Code.gs`**.
4. Desa (`Ctrl+S`) i clica **Implementa → Nova implementació**:
   - **Tipus:** Aplicació web
   - **Executa com a:** Jo
   - **Qui hi té accés:** Qualsevol persona
5. Copia la URL resultant (`https://script.google.com/macros/s/.../exec`).

> **Important:** NO pugis `Code.gs` al repositori públic de GitHub; així el PIN de ponent (`247`) queda privat dins del vostre Google Sheet.

### 2. Publicar el Frontend a GitHub Pages (`index.html`)
1. Crea un repositori públic a GitHub (ex. `quiz-adf247`).
2. Obre **`index.html`**, substitueix `"ENGANXA_AQUI_LA_URL_DEL_TEU_APPS_SCRIPT"` per la URL que has copiat al pas 1, i puja `index.html` al repositori.
3. Ves a **Settings → Pages** → **Source:** *Deploy from a branch* → branca `main` i carpeta `/ (root)` → **Save**.
4. En 1 minut tindràs l'app en línia a `https://elteuusuari.github.io/quiz-adf247/`.

### 3. Ús a sala
- **Voluntaris:** escanegen el QR de la teva URL de GitHub Pages.
- **Ponent / Projector:** obre `https://elteuusuari.github.io/quiz-adf247/?mode=admin` (o clica *Accés Ponent* dalt a la dreta) i posa el PIN (`247`).
