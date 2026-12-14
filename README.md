# English Studio

English Studio is an early-stage Russian-language web app for adults learning English. The first week covers five lessons with grammar, listening, reading, writing and 34 flashcards that can be imported into Anki.

[Open the current demo](https://rz2377.github.io/english-studio/)

## English for service engineers

The first practice module, **Writing a shift handover**, uses a fictional gas-engine shutdown to teach learners how to report a time, an alarm and an unknown cause without turning assumptions into facts. It includes bilingual phrases, a short listening exercise with optional browser speech, a quiz and a draft saved locally in the browser. It is a language exercise, not equipment guidance.

## Run locally

No build step or API key is required:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ (main course) or http://localhost:8000/engineering.html (engineering module). Browser speech availability depends on the installed voices. The engineering page works offline after the app's service worker caches it; speech may still depend on the platform.

## Feedback

To suggest an exercise or report a bug, describe the learning task and include the browser, the page and the steps to reproduce it. Please use fictional or anonymized scenarios. Do not post customer records, serial numbers, log exports or non-public manuals.

The project is in early development. Public usage and adoption have not been measured. Publication here does not by itself grant an open-source license.
