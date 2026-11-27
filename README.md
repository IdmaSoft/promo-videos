# promo-videos

Promo videos for IdmaSoft apps, made with [Remotion](https://www.remotion.dev). One Remotion project for several apps:
each app lives in `src/<app>`, shared pieces (phone frame, Play badge, text styles, background) in `src/shared`.

```
src/shared/    PhoneFrame, PlayBadge, BigText/Pill, BubbleBackground, animation helpers
src/gotita/    Gotita / Water Saver promo (es-419 and en-US, language is a prop)
public/gotita/ clips, drop voice, chimes, assets, music/LICENSE.txt
docs/gotita/   BRIEF.md (product, names, claims) and VIDEO.md (sources, scenes, publishing)
out/           rendered MP4s (git-ignored; upload them to YouTube)
```

```bash
npm install
npm run studio            # preview
npm run render:gotita     # out/gotita-{es-419,en-US}-{male,female}.mp4 (narrator voice)
npm run render:gotita:ads # 15 s Facebook/Instagram ads: out/gotita-ad-{9x16,4x5}-{lang}-{voice}.mp4
```

Gotita settings (timing, copy, music, official Play badge) are in `src/gotita/config.ts`.
To add a project (app or website): copy `docs/_template/` to `docs/<project>/` and fill `BRIEF.md` and `VIDEO.md`,
then create `src/<project>/index.tsx` that exports its `<Composition>`s and add it to `src/Root.tsx`.
Repo rules for Claude are in `CLAUDE.md`.
