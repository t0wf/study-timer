# Study Timer

A small Pomodoro timer for study sessions. It runs in the browser with no build step and no libraries.

![Screenshot](screenshot.png)

## What it does

- Three modes: 25 minutes focus, 5 minute short break, 15 minute long break.
- Start, pause and reset, plus space bar to start or pause and \`R\` to reset.
- Counts how many focus sessions you finished today. The count is saved in \`localStorage\`, so it survives a page reload.
- Arabic and English interface. The page switches to right-to-left when you pick Arabic.

## Run it

Open \`index.html\` in any browser. That is all.

## Files

- \`index.html\` - the page
- \`style.css\` - the layout
- \`app.js\` - the timer logic and the two languages

## Notes

I wrote this to keep track of study sessions without installing an app. The timer uses \`setInterval\`, so a background tab can slow it down slightly; the count only moves when the tab is awake.

## Android app

There is a ready-to-install APK in this repo: [`StudyTimer-1.0.apk`](StudyTimer-1.0.apk).

1. Download it on the phone.
2. Open it and allow "install unknown apps" for the app that opens it. Play Protect may warn because the build is self-signed; choose "Install anyway".
3. Install and open.

The phone build is the same `index.html`, `style.css` and `app.js` inside a small WebView shell, so it runs offline. The only change is the hint line, which says "Tap Start to begin" instead of "Press space to start".

## License

MIT
