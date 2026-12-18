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

## Usa l'app (consigliato)

Apri **https://rickenwy.github.io/simulatore-traffico/** e installala:

- **Chrome o Edge** (Windows e Mac): clicca **Installa app** in alto a destra nella pagina, oppure l'icona di installazione nella barra degli indirizzi.
- **Safari su Mac** (macOS Sonoma o successivo): menu **File → Aggiungi al Dock**.

Si apre in una finestra tutta sua, con l'icona nel Dock o nel menu Start, e funziona anche senza connessione. Non compare nessun avviso di sicurezza, perché non è un programma da installare ma un'app web.

## Installer per Mac e Windows

In alternativa, dalla pagina [Releases](https://github.com/RickEnWy/simulatore-traffico/releases/latest) puoi scaricare:

- **Mac**: `Simulatore di traffico-1.0.0-arm64.dmg` per i Mac con chip Apple, `Simulatore di traffico-1.0.0.dmg` per i Mac Intel.
- **Windows**: `Simulatore di traffico Setup 1.0.0.exe`.

Questi installer non hanno una firma digitale a pagamento, quindi il sistema mostra un avviso:

- **Mac**: dopo il primo tentativo di apertura vai in **Impostazioni di Sistema → Privacy e sicurezza** e clicca **Apri comunque**.
- **Windows**: nella schermata di SmartScreen scegli **Ulteriori informazioni** e poi **Esegui comunque**.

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
