import React from "react";
import { Composition } from "remotion";
import { DURATION, FPS, HEIGHT, LANGS, VOICES, WIDTH } from "./config";
import { GotitaPromo, gotitaSchema } from "./GotitaPromo";

/**
 * One composition; language and narrator voice are props.
 * Registered once per language and voice for easy rendering: Gotita-es-419-male, Gotita-en-US-female, ...
 */
export const GotitaCompositions: React.FC = () => (
  <>
    {LANGS.flatMap((lang) => VOICES.map((voice) => ({ lang, voice }))).map(({ lang, voice }) => (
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
  </>
);
