# Utsav Arcade

A responsive, festival-themed catch game built with plain HTML, CSS, and JavaScript. Choose a celebration, catch its themed treasures, and avoid obstacles. Every festival has its own game name, collectibles, colors, and illustrated scene—there are no quiz rounds.

## Festival games

Chhath Puja, Lohri, Pongal, Bohag Bihu, Hornbill Festival, Hemis Festival, Rath Yatra, Ganesh Chaturthi, Durga Puja, Diwali, Baisakhi, Vishu, Holi, and Onam.

## Play

Open `index.html` in a modern browser, or serve this folder locally:

```powershell
python -m http.server 5500
```

Then visit `http://localhost:5500`.

Move with the arrow keys, A/D, the on-screen buttons, or by tapping/dragging in the game area. The Chhath Puja game supports Hindi voice commands such as “बायें”, “दायें”, and “शुरू करो”; English voice commands are available by changing the language selector. Voice recognition depends on browser support and microphone permission. Keyboard and touch controls work without a microphone.

## Project files

- `index.html` — arcade layout and game controls
- `style.css` — responsive visual design
- `script.js` — festival scenes, game loop, controls, and voice support
