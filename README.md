# Christmas dove mail

An animated pixel-art Christmas card that plays like a short 2D video game. You write a letter by the fire, a dove carries it across the map to your friend's city, and they open it under the tree.

**[Make a card](https://kanjen22.github.io/christmas-card/)** | **[Watch a sample card](https://kanjen22.github.io/christmas-card/#doveeyJuYW1lIjoiTWVpIiwiY2l0eSI6IlRhaXBlaSwgVGFpd2FuIiwicGV0IjoiY2F0IiwiaG9iYnkiOiJwaWFubyIsImZyb20iOiJLZXZpbiIsIm1z0ZyI6IkFub3RoZXIgeWVhciwgYW5vdGhlciBsZXR0ZXIgc2VudCB0aGUgc2xvdyB3YXkuIEkgaG9wZSB0b25pZ2h0IGlz0IHdhcm0gYW5kIHRoZSBmb29kIGlz0IGdvb2QuIFNlZSB5b3Ugc29vbiEifQ)**

[![Title screen with an envelope and the Space Needle](docs/title.png)](https://kanjen22.github.io/christmas-card/#doveeyJuYW1lIjoiTWVpIiwiY2l0eSI6IlRhaXBlaSwgVGFpd2FuIiwicGV0IjoiY2F0IiwiaG9iYnkiOiJwaWFubyIsImZyb20iOiJLZXZpbiIsIm1z0ZyI6IkFub3RoZXIgeWVhciwgYW5vdGhlciBsZXR0ZXIgc2VudCB0aGUgc2xvdyB3YXkuIEkgaG9wZSB0b25pZ2h0IGlz0IHdhcm0gYW5kIHRoZSBmb29kIGlz0IGdvb2QuIFNlZSB5b3Ugc29vbiEifQ)

## How it plays

| Write the letter | Send the dove |
| --- | --- |
| ![Writing a letter by the fireplace](docs/bedroom.png) | ![The dove flying from Seattle to Taipei](docs/map.png) |
| **It arrives** | **Merry Christmas** |
| ![A friend receiving the letter at the window](docs/arrival.png) | ![Two friends waving beside a lit tree](docs/finale.png) |

It adapts to whoever it's for:

| Close to home | Stuck at the airport | In Traditional Chinese |
| --- | --- | --- |
| ![Puget Sound map](docs/local-map.png) | ![Airport terminal with delayed flights](docs/airport.png) | ![Title screen in Chinese](docs/chinese.png) |

## Features

- One or two recipients, with choices for age, hair, facial hair, eyes, skin tone and glasses
- A pet, a hobby in their room, and a home in town or a log cabin in the woods
- US, world and Puget Sound maps, with the real distance flown
- Landmarks outside the window for some cities, such as Taipei 101 and the Statue of Liberty
- "Send a dove back", so a friend can reply with a card of their own
- English and Traditional Chinese captions
- Carols played live by the browser

## Make a card

1. Open the [live site](https://kanjen22.github.io/christmas-card/).
2. Fill in the form and press **Play this card** to watch it.
3. Press **Copy this friend's link** and send it in any chat or email.

Your friend sees only the card, not the form.

## How it works

The site is one `index.html` with no framework, server or database.

- **Graphics:** each frame is drawn in code on a 320x200 canvas and scaled up 4x. There are no sprite or video files.
- **Animation:** every scene is a function of time, so any moment can be drawn on its own.
- **Music:** the tunes are lists of notes played with the Web Audio API.
- **Personalization:** a card's details are packed into the link after the `#`. Browsers don't send that part to the server, so nothing about a card is stored on the site. Anyone who has the link can read the card.

## Edit the code

The source is in `src/`, split by topic. After a change, rebuild `index.html` with Node:

```sh
node build.mjs
```

| Path | What's in it |
| --- | --- |
| `src/page.html` | Page layout, styles and the form |
| `src/js/` | Characters, rooms, maps, scenes, sound and replies |
| `src/assets/` | Map images and fonts |
| `build.mjs` | Joins everything into `index.html` |

GitHub Pages serves `index.html` from the `main` branch.

## Credits

- Maps: [Natural Earth](https://www.naturalearthdata.com/) and US Census Bureau shapes, simplified, with Mercer Island and Lake Sammamish drawn as approximate shapes
- Fonts: Jersey 10 and [Fusion Pixel](https://github.com/TakWolf/fusion-pixel-font), both under the SIL Open Font License
- Music: "Silent Night" and "We Wish You a Merry Christmas", both traditional
