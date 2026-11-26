import React from "react";
import { Composition } from "remotion";
import { DURATION, FPS, HEIGHT, LANGS, WIDTH } from "./config";
import { GotitaPromo, gotitaSchema } from "./GotitaPromo";

/** One composition, the language is a prop. Registered once per language for easy rendering. */
export const GotitaCompositions: React.FC = () => (
  <>
    {LANGS.map((lang) => (
      <Composition
        key={lang}
        id={`Gotita-${lang}`}
        component={GotitaPromo}
        schema={gotitaSchema}
        defaultProps={{ lang }}
        durationInFrames={DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    ))}
  </>
);
