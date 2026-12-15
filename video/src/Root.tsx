import { Composition } from "remotion";
import { Short } from "./Short";
import { Intro } from "./Intro";
import { SCRIPTS } from "./scripts";
import { TIMINGS } from "./data/index";

const FPS = 30;

export const RemotionRoot: React.FC = () => (
  <>
    {SCRIPTS.filter((s) => TIMINGS[s.id]).map((s) => (
      <Composition
        key={s.id}
        id={s.id}
        component={s.art === "intro" ? Intro : Short}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={Math.ceil((TIMINGS[s.id].duration + 1.2) * FPS)}
        defaultProps={{ script: s, timing: TIMINGS[s.id] }}
      />
    ))}
  </>
);
