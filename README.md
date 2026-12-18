# Simulatore di traffico

Simulatore interattivo, visto dall'alto, in cui auto, camion e treni rispettano limiti e regole del Codice della strada italiano.

## Mappe

- **Autostrada**: tre corsie per senso di marcia e corsia di emergenza. Auto a 130 km/h (110 con la pioggia), mezzi pesanti a 80; si tiene la destra e si sorpassa a sinistra.
- **Rotonda**: precedenza a chi è già nell'anello, senso antiorario, freccia a destra per uscire.
- **Incrocio con semafori**: due fasi, giallo e rosso rispettati, svolta a sinistra con precedenza a chi arriva di fronte.
- **Passaggio a livello**: doppio binario, luci lampeggianti e barriere, treni regionali e merci.

## Comandi

- **Spavaldo** (da 1 a 7): supera i limiti, sta attaccato a chi precede, sorpassa a destra, passa col rosso, non dà precedenza e fa frenare di colpo chi gli sta vicino. Ogni infrazione finisce nel registro.
- **Cantiere**: chiude una corsia. In autostrada e all'incrocio le auto si immettono alternandosi; in rotonda e al passaggio a livello diventa un senso unico alternato.
- Densità del traffico, quota di camion, velocità della simulazione, pioggia, telecamera che segue lo spavaldo.
- Trascina per spostarti, rotella per lo zoom, clic su un veicolo per vederne velocità e limite.

## Scarica l'app

Dalla pagina [Releases](https://github.com/RickEnWy/simulatore-traffico/releases/latest) scarica:

- **Mac**: il file `.dmg` (`arm64` per i Mac con chip Apple M, `x64` per i Mac Intel). Aprilo e trascina l'app in Applicazioni. La prima volta fai clic destro sull'app e scegli **Apri**: l'app non è firmata da uno sviluppatore Apple.
- **Windows**: il file `.exe`. Se compare l'avviso di Windows SmartScreen, scegli **Ulteriori informazioni** e poi **Esegui comunque**.

## Avvio dal codice

### Nel browser

Apri `index.html` con un browser qualsiasi: non serve installare nulla.

### Come app desktop (macOS e Windows)

Serve [Node.js](https://nodejs.org) 18 o successivo.

```bash
npm install
npm start
```

Per creare l'installer:

```bash
npm run dist:mac   # .dmg, da eseguire su un Mac
npm run dist:win   # .exe, da eseguire su Windows
```

I file finiscono nella cartella `dist/`.
