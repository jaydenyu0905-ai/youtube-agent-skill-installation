# youtube-agent-skill-installation

- `videos/`: five finished vertical videos (1080x1920, about 25 seconds each)
- `generator/`: the code that makes them. Scenes and text are in `page.js`; run `generator/make.sh` to render them all.
- `videos/2026-12-31/`, `videos/2027-01-01/`: daily "yap town" cartoons
- `generator/town/`: the cartoon engine (`engine.js`), the cast (`folk.js`), stories, sound (`audio.py`) and `render.js`. Run `render.js` with a `.json` output for timings, `audio.py` for sound, then `render.js` with an `.mp4` output.
- `samples/barber/`: sample ad for a barber shop. Put the shop's details in `config.json` and run `make.sh`.
- `.claude/skills/`: twelve YouTube skills from [pedrambuilds/youtube-agent-skill](https://github.com/pedrambuilds/youtube-agent-skill) (MIT, see `YT-SKILLS-LICENSE`). Claude Code loads them when it works in this repository.

`generator/make.sh` needs Node with Playwright, Python 3 with NumPy, and ffmpeg.
The font is Bricolage Grotesque (see `generator/FONT-LICENSE`).
Nothing here posts to any account.
