import React from "react";
import { Composition, Folder } from "remotion";
import { AD_DURATION, AD_FORMAT_IDS, AD_FORMATS } from "./ad/config";
import { GotitaAd, gotitaAdSchema } from "./ad/GotitaAd";
import { DURATION, FPS, HEIGHT, LANGS, VOICES, WIDTH } from "./config";
import { GotitaPromo, gotitaSchema } from "./GotitaPromo";

const VARIANTS = LANGS.flatMap((lang) => VOICES.map((voice) => ({ lang, voice })));

/**
 * One composition per video; language, narrator voice (and ad format) are props.
 * Registered once per variant for easy rendering:
 *   Gotita-es-419-male ...            store video, 1920x1080
 *   Gotita-Ad-9x16-es-419-male ...    15 s social ad (9x16 Reels/Stories, 4x5 Feed)
 */
export const GotitaCompositions: React.FC = () => (
  <>
    {VARIANTS.map(({ lang, voice }) => (
      <Composition
        key={`${lang}-${voice}`}
        id={`Gotita-${lang}-${voice}`}
        component={GotitaPromo}
        schema={gotitaSchema}
        defaultProps={{ lang, voice }}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    ))}
    <Folder name="Ads">
      {AD_FORMAT_IDS.flatMap((format) =>
        VARIANTS.map(({ lang, voice }) => (
          <Composition
            key={`${format}-${lang}-${voice}`}
            id={`Gotita-Ad-${format}-${lang}-${voice}`}
            component={GotitaAd}
            schema={gotitaAdSchema}
            defaultProps={{ lang, voice, format }}
            durationInFrames={AD_DURATION}
            fps={FPS}
            width={AD_FORMATS[format].width}
            height={AD_FORMATS[format].height}
          />
        )),
      )}
    </Folder>
  </>
);
