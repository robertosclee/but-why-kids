# Maar waarom? / But why?

An animated picture-book app that answers children's questions about their body and health: dirty nails, having a cold, chickenpox, scabs, crying, poo, sleep and more. For ages 4 to 10, in Dutch and English.

- 108 topics in eight groups (keeping clean, feeling ill, ouch, funny body things, growing strong, smart habits, feelings, everybody is different), each with four moving pictures, 4 or 5 extra "but why?" questions, a three-question quiz and advice for grown-ups with a source
- A boy or girl as the main character, with a choice of skin, hair and shirt colour
- Two levels of explanation: ages 4 to 6 and ages 7 to 10
- Reading aloud, search, pictures to tap, stars, and a button to stop the movement
- Settings and stars stay in the browser (`localStorage`). Nothing is sent anywhere. Fonts load from Google Fonts.

## Run it

There is nothing to install or build. Open `index.html` in a browser.

To put it online with GitHub Pages: **Settings > Pages > Deploy from a branch > `main` / `(root)`**.

## Change it

| File | What is in it |
|---|---|
| `content.nl.js`, `content.en.js` | All text. Keep the two in step: same topics, same order |
| `scenes.js` | All drawings, as SVG, four per topic |
| `style.css` | Layout, colours, and the movement of the drawings |
| `app.js` | Start page, topic page, quiz, settings |

To add a topic, add it to both content files and add four scenes under the same `id` in `scenes.js`.

This app explains things to children. It is not medical advice and has not been reviewed by a doctor.
