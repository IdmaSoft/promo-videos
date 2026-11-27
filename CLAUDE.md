# promo-videos: rules for Claude

One Remotion project that makes promo videos and ads for several IdmaSoft products (mobile apps and websites).

## Talking to the user
- Speak **Spanish** with the user. Code, comments, docs and commit messages stay in English.
- Show a **preview** (Remotion Studio or sample frames) before rendering. Render one file first, let the user check
  it, then the rest.
- Give a commit message for each change. The user usually makes the commits; commit only when asked.

## Structure (one folder per project, same name everywhere)
```
docs/<project>/BRIEF.md    what the product is, names, audience, tone, copy, colors, font, claims rules, links
docs/<project>/VIDEO.md    scene list, on-screen text, narrator lines, formats, durations, decisions taken
src/<project>/             config.ts (timing, copy, colors) + compositions + index.tsx (registered in src/Root.tsx)
public/<project>/          clips, screenshots, voices, music, assets
scripts/<project>/         narration / music generators
src/shared/                pieces used by more than one project (frames, badges, text, background, animation)
out/                       rendered files, git-ignored
```
- New project: copy `docs/_template/` to `docs/<project>/` and fill `BRIEF.md` first. Do not start the video before
  the brief has names, links, languages and the source recordings.
- Reuse `src/shared/` before writing something new; move a piece there when a second project needs it.
- Gotita (`src/gotita`) is the reference project: store video + 15 s ads, language and voice as props.

## Video rules
- Text must work **muted** (Google Play, Facebook and Instagram start without sound): big on-screen text for every idea.
- Language (and voice, format) are **props of one composition**, not copies of it.
- Every `Sequence` with video or audio gets `premountFor={30}` (prevents flicker and lost audio in the preview).
- Cut screen recordings on stable screens, never in the middle of a transition; check the clip's first pts offset.
- Narrator timing comes from the generated audio lengths (`narration-timings.json`); keep the self-check that throws
  when a line no longer fits its shot.
- Never claim what the product does not do (follow the claims rules in the brief). Sped-up footage is not real time.
- Use official store badges and their trademark line; never fake a store page or a review.

## Licenses
- Every music or sound folder in `public/` has a `LICENSE.txt` next to the files (source, owner, terms).
- Voices: edge-tts is fine for drafts; for published or paid videos use a licensed voice (Azure AI Speech) or a
  recorded one. Note the source in `NARRATION-SOURCE.txt`.

## Output sizes
| Use | Size | Length |
|---|---|---|
| Google Play / YouTube | 1920x1080 | 30-40 s |
| Reels / Stories (safe zones: top ~250 px, bottom ~650 px) | 1080x1920 | 15 s |
| Facebook / Instagram feed | 1080x1350 (4:5) | 15 s |

File names: `out/<project>[-ad-<format>]-<lang>-<voice>.mp4`. Add `render:<project>*` scripts to `package.json`.

## Commits
Conventional commits with the project as scope: `feat(gotita): ...`, `fix(shared): ...`, `docs(<project>): ...`.
