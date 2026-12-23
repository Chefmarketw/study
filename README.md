# $CHEF Study

A personal language-study web app (English toward IELTS General Training, Ukrainian from zero, and European Portuguese from A1), with a kitchen theme. The interface is in Spanish.

- Plain HTML, CSS and JavaScript: no build step, no server code, no tracking.
- Progress is saved only on the device (`localStorage`, key `study-v1`). Voice recordings stay in memory and never leave the phone.
- All study content is original.
- Spaced repetition uses [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) 5.4.2 (MIT); its license is in `vendor/LICENSE-ts-fsrs.txt`.
- The Ukrainian audio in `audio/uk/` was generated with the open voice "tetiana" of [ukrainian-tts](https://github.com/robinhad/ukrainian-tts) (MIT). English uses the phone's own voice.
- The European Portuguese audio in `audio/pt/` was generated with the voice "Dii" ([OpenVoiceOS/pipertts_pt-PT_dii](https://huggingface.co/OpenVoiceOS/pipertts_pt-PT_dii)) by TigreGotico Lda, licensed CC BY-NC-ND 4.0 (non-commercial use, with attribution). The Portuguese content has not been reviewed by a native speaker.

To install on an iPhone: open the site in Safari → Share → Add to Home Screen.
