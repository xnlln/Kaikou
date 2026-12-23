# Kaikou (开口)

Learn Mandarin by speaking it, from HSK 1 to daily conversation. 24 units, 326 words, 24 conversations you talk your way through, and 7 minigames. It runs on your own computer.

## Start

You need [Node.js](https://nodejs.org) 20 or newer.

**Windows:** double-click `start.bat`. The first start installs everything, including a 78 MB speech model.

**Mac or Linux:**

```
npm install
npm run model
npm start
```

Then open http://localhost:5178.

## Good to know


- `public/js/course-data.js` holds every word, sentence and conversation. Edit it to add your own.
- `data/progress.json` is your progress. Copy it to back it up.
- After editing the course, run `npm run check`. New lines use the Windows Chinese voice until you record clips with `tools/make-audio.py`.
- Speech recognition runs locally (sherpa-onnx, Paraformer model in `models/`). Your voice never leaves your computer.

Uses: hanzi-writer (MIT) and its stroke data (Arphic Public License), pinyin-pro (MIT), sherpa-onnx (Apache 2.0).
