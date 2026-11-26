import React from "react";
import { Folder } from "remotion";
import { GotitaCompositions } from "./gotita";

// One Remotion project, several apps. Each app lives in its own folder under src/
// and exports its compositions; shared pieces live in src/shared.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Gotita">
        <GotitaCompositions />
      </Folder>
    </>
  );
};
