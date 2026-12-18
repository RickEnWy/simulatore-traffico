# Simulatore di traffico

Simulatore di traffico visto dall'alto, con le regole del Codice della strada italiano. Interfaccia e testi in italiano.

## Dove gira

- **Sito / app web installabile (PWA)**: https://rickenwy.github.io/simulatore-traffico/ — pubblicato da `.github/workflows/pages.yml` a ogni push su `main` (crea anche `icon-192.png` e `icon-512.png` da `icon.svg`).
- **App desktop Electron**: `main.js` carica `index.html`. `npm start` per provarla. `.github/workflows/release.yml` crea `.dmg` (Mac) ed `.exe` (Windows) quando si pubblica una release su GitHub. Gli installer non sono firmati, quindi macOS e Windows mostrano un avviso di sicurezza: per questo la via consigliata è l'app web.

## File

- `index.html` — tutto il simulatore: HTML, CSS e un unico `<script>` (nessuna dipendenza, nessun build).
- `pwa.js` — aggiunge manifest, icone, pulsante "Installa app" e service worker (solo su https).
- `sw.js` — cache per il funzionamento offline. Se cambi i file in cache, aumenta `CACHE` (`simulatore-traffico-v1`).
- `manifest.webmanifest`, `icon.svg` — app installabile.
- `test/smoke.js` — test di regressione in Node senza browser.

## Architettura dello script (index.html)

- Stato globale `S` (impostazioni e tempo), mondo corrente `W`, camera `cam`.
- Simulazione a passo fisso `DT = 0.05 s`; il disegno a 60 fps interpola le posizioni tra un passo e l'altro (`v.px/py/ph` → `v.rx/ry/rh`, `S.alpha`).
- Modello di guida IDM (`idm()`), accelerazione limitata a −9 m/s².
- **Autostrada** (`buildHighway`, `stepHighway`): modello a corsie, coordinate `p` lungo la carreggiata, corsie 0 (destra) … 2 (sinistra), −1 = corsia di emergenza (solo mezzi di soccorso). Cambi corsia stile MOBIL in `hwLaneChange`, obbligo di tenere la destra, niente sorpasso a destra. Il cantiere chiude la corsia `W.cant` con l'ostacolo a `W.cz.t0`.
- **Rotonda, incrocio, passaggio a livello** (`buildRot`, `buildInc`, `buildPL`, `pathStep`): ogni veicolo segue un percorso (`route.P`, polilinea) con distanza `d`. Chi precede si trova con `spatialLeader()` (campiona il percorso davanti e controlla gli altri veicoli). Le regole di ogni mappa stanno in `w.rules(v)`: precedenza in rotatoria (`rotConflict`), semafori a due fasi (`incLight`, ciclo `CYC`), passaggio a livello (`w.pl`), senso unico alternato dei cantieri (`strettoia`).
- **Spavaldo** (`makeSpav`): limiti +35-42 %, distanza ridotta, ignora alcune regole. Le infrazioni passano da `infr()` (o `danger()`, che fa frenare chi è vicino e può causare un incidente).
- **Polizia** (`spawnPolice`): parte dopo 2 infrazioni, insegue e fa accostare (`over`, `finishStop`).
- **Incidenti** (`crash`, `updateWrecks`, `updateIncidents`): veicoli `wreck` con sbandata, rotazione e ribaltamento (`rollK`), incendio (`fire`); arrivano ambulanza, vigili del fuoco e polizia (`spawnResponder`, `W.pend`); i veicoli normali si accostano (`pull`, `emerBehind`, `canPull`).
- **Effetti** (`updateFX`, `drawFX`): fuoco, fumo, detriti, acqua.
- **Disegno**: strade e paesaggio sono disegnati una volta in un canvas fuori schermo (`ensureStatic`, oggetto `SL`), ridisegnato solo quando cambiano zoom, mappa o inquadratura oltre il margine. Veicoli, treni, sbarre e segnali sono dinamici.
- Camera limitata ai bordi della mappa (`W.world`, `clampCam`).

## Come lavorare

- Dopo ogni modifica alla logica lancia `npm test` (oppure `node test/smoke.js 7` con 7 spavaldi). Sono segnali di problema: `maxStop` oltre 60 s (blocchi), `ov` alto e ricorrente (sovrapposizioni), `closureIn` diverso da 0 (auto nel cantiere in autostrada).
- Lo script deve restare dentro `<script>\n{ … \n}\n</script>`: il test lo estrae con questa forma.
- Per provare a vista: apri `index.html` nel browser oppure `npm start`.
- Pubblicare: push su `main` aggiorna il sito; per gli installer crea una nuova release (es. `v1.1.0`).
