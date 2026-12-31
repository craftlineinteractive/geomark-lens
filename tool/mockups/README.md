# Mockup source

The images are in `geomarklens_mockups/`, which holds only PNG files. This folder makes them.

```
node tool/mockups/_tools/render.mjs --only=camera,settings   # leave out --only for all
node tool/mockups/_tools/check.mjs --only=camera,settings
node tool/mockups/_tools/check.mjs --fit                      # small phone, text at 130%
```

To see every image on one page, open `index.html` here with a double click.

Needs Node 24 and Chrome. Nothing to install. Any page here also opens in a browser with a double click; add `?theme=dark&state=recording` for other versions.

To change the look, edit `_shared/tokens.css` and render again. The font is Manrope from Google Fonts, under the licence in `_shared/fonts/OFL.txt`. Scripts it lacks use the system fonts listed in `_shared/components.css`.

## Stamp layouts compared with the reference app

| Ours | Closest reference template | What is different |
|---|---|---|
| Survey Card | Universal | Map on the other side inside one card, green rule, credit and logo in a footer |
| Clock | Time Stamp | Date in a chip beside the time, no divider line |
| Business | Brand Stamp | Brand in a coloured footer instead of a header, light card |
| Scan | Scan Location | QR code leads, no map |
| Strip | Classic | Round map, two columns with a vertical rule |
| Checkpoint | Reporting Stamp | Folder-tab with a capture number, light card |
| Bearing | Compass Stamp | Half arc across the top instead of a round dial, no map |
