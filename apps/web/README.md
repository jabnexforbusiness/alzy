# Alzy · Web dashboards (clickable prototype)

Built from the Alzy design canvas. Every screen is the designed layout, with the
brand styles, grain texture, motion and the animated Alzy mascot. Tap buttons,
tiles and tabs to move through the flow, or pick any screen from the list on the
left. Arrow keys also step through screens, and "Show tap areas" outlines what
can be tapped. Each screen has its own link, for example `#P07`.

## Run it in Google AI Studio
1. Open https://aistudio.google.com and go to **Build**.
2. Start a new app, then use the upload (or import) option and choose this zip,
   or drag these files into the code panel: `index.html`, `index.tsx`, `App.tsx`,
   `screens.ts`, `styles.ts`, `assets.ts`, `metadata.json`.
3. The preview runs straight away. No API key is needed, since the prototype
   makes no Gemini calls yet.

You can then ask Gemini in AI Studio to wire real features, for example
"make Talk to Alzy use the Gemini Live API" or "store medicines in local storage".

## Run it on your computer
Needs Node.js 18 or newer.
```
npm install
npm run dev
```
Then open the address it prints (usually http://localhost:5173).

## Files
- `App.tsx`: the prototype shell (screen list, tap navigation, scaling).
- `screens.ts`: all screens' markup plus the tap map (which button opens which screen).
- `styles.ts`: the shared Alzy stylesheet plus each board's own styles.
- `assets.ts`: the animated mascot, embedded.

To change where a button goes, edit `nav` at the bottom of `screens.ts`:
the key is the start of the button's label, the value is the screen code;
`*` is where any other tap on that screen goes.

Note: this is a front end prototype with sample data. Sign in, payments, the AI
companion, location tracking and alerts still need a real backend.
