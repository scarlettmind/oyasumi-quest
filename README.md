# おやすみクエスト

A mobile Japanese pixel-art sleep-habit game. Follow a pink-pajama protagonist through five bedroom scenes, answer questions, and receive an end-of-game recap.

The revised five-question route is dinner timing, drinks, lighting, bedtime phone/gaming, and bedroom temperature, matching the 澤野修正版 worksheet. The character follows a left-to-right aisle before climbing into bed. Dinner adds a triangular onigiri held in both hands and lifted to the mouth; other choices animate sipping, phone use, dimming lights and adjusting the room. The bed carries an airweave wordmark. Clock timings are illustrative, not clinical estimates.

Each supportive choice contributes 20 recovery HP; every other choice contributes 0. During all five questions, the HP gauge stays hidden with a question mark, with no per-answer score or correctness sound. After entering bed, the gauge and counter animate from 0 to the final total, with a chime at each 20-point milestone. The result lists every applicable suggestion, with congratulations for 100 HP. Scores remain in memory and are not sent to a server.

Question and advice wording follows the supplied Sleep_Game_Questions.xlsx revision. Listed background sources:
- [Pokémon Sleep, sleep science](https://www.pokemonsleep.net/science/aticles01/#article02)
- [Japan Hotel Association, HOTEL REVIEW 753](https://www.j-hotel.or.jp/hotel-review/feature/hr753-01/)
- [NEUTRALWORKS., 18 November 2022](https://www.neutralworks.jp/journal/20221118people/)

The equal weights are a game design choice, not scientific estimates of relative impact.

## Play

https://scarlettmind.github.io/oyasumi-quest/

## Run locally

Serve this directory with any static HTTP server, such as `python3 -m http.server 8000`.

## Credits and scope

- Inspired by [Airweave's sleep-habit questionnaire](https://airweave.jp/labo/sleep_diagnosis/light.shtml).
- Masashi Yanagisawa photograph: [University of Tsukuba IIIS profile](https://wpi-iiis.tsukuba.ac.jp/japanese/research/member/detail/masashiyanagisawa/). The photograph remains subject to its original rights; no redistribution license is asserted.
- Pixel art was generated for this prototype.
- This is an unofficial concept. Dialogue is fictional and does not imply endorsement or supervision by the depicted person or institution.
- Scores are game mechanics, not medical measurements or a validated sleep assessment.

## Sound

Sound begins on a user gesture and can be toggled with the sound button. Original Web Audio background music softens as the game progresses. Recovery chimes play only during the final score reveal. No per-answer correctness cues or spoken narration. Yanagisawa’s photograph and matching advice follow the reveal.

## Validation

Run `node tests/recovery.cjs` for all 32 answer combinations, movement bounds, full advice matching, reset, and single-trigger score behavior and absence of narration. Run `node tests/sound.cjs` for audio cues, mute, fade and reset.
