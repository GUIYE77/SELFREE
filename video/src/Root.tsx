import { Composition } from "remotion";
import { Short, type Timing } from "./Short";
import { SCRIPTS } from "./scripts";
import gallinasEs from "./data/gallinas-es.json";
import voz1 from "./data/gallinas-es-voz1.json";
import voz2 from "./data/gallinas-es-voz2.json";

const TIMINGS: Record<string, Timing> = { "gallinas-es": gallinasEs, "gallinas-es-voz1": voz1, "gallinas-es-voz2": voz2 };
const FPS = 30;

export const RemotionRoot: React.FC = () => (
  <>
    {SCRIPTS.filter((s) => TIMINGS[s.id]).map((s) => (
      <Composition
        key={s.id}
        id={s.id}
        component={Short}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={Math.ceil((TIMINGS[s.id].duration + 1.2) * FPS)}
        defaultProps={{ script: s, timing: TIMINGS[s.id] }}
      />
    ))}
  </>
);
