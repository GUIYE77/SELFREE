/**
 * Genera la voz de cada guion con ElevenLabs y guarda el audio y los tiempos de cada palabra.
 *   npx tsx scripts/tts.ts [id]
 * La clave de API la añade el proxy del entorno (cabecera xi-api-key); aquí va un valor de relleno.
 */
import { writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { SCRIPTS } from "../src/scripts";

type Align = { characters: string[]; character_start_times_seconds: number[]; character_end_times_seconds: number[] };

async function run(id?: string) {
  mkdirSync("public/audio", { recursive: true });
  mkdirSync("src/data", { recursive: true });
  for (const s of SCRIPTS.filter((x) => !id || x.id === id)) {
    const parts = [...s.scenes.map((x) => x.say), s.cta.say];
    const text = parts.join(" ");
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${s.voice}/with-timestamps?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "proxy", "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        model_id: "eleven_multilingual_v2",
        language_code: s.lang,
        voice_settings: { stability: 0.5, similarity_boost: 0.75, style: 0.15, speed: 1.0 },
      }),
    });
    if (!res.ok) throw new Error(`${s.id}: ${res.status} ${await res.text()}`);
    const d = (await res.json()) as { audio_base64: string; alignment: Align };
    writeFileSync(`public/audio/${s.id}.mp3`, Buffer.from(d.audio_base64, "base64"));
    const a = d.alignment;
    // Palabras con su inicio y fin.
    const words: { w: string; start: number; end: number; part: number }[] = [];
    let cur = "", st = 0, en = 0, part = 0, pos = 0;
    const partStarts = parts.map((p) => { const at = pos; pos += p.length + 1; return at; });
    a.characters.forEach((ch, i) => {
      if (ch === " ") { if (cur) words.push({ w: cur, start: st, end: en, part }); cur = ""; return; }
      if (!cur) { st = a.character_start_times_seconds[i]; part = partStarts.filter((p) => p <= i).length - 1; }
      cur += ch; en = a.character_end_times_seconds[i];
    });
    if (cur) words.push({ w: cur, start: st, end: en, part });
    const partTimes = parts.map((_, k) => words.find((w) => w.part === k)?.start ?? 0);
    const duration = a.character_end_times_seconds.at(-1) ?? 0;
    writeFileSync(`src/data/${s.id}.json`, JSON.stringify({ duration, partTimes, words }, null, 1));
    console.log(s.id, duration.toFixed(1) + "s", partTimes.map((t) => t.toFixed(1)).join(" "));
  }
}
run(process.argv[2]).then(() => {
  // Índice de los tiempos generados, para registrar solo los vídeos que tienen voz.
  const ids = readdirSync("src/data").filter((f) => f.endsWith(".json")).map((f) => f.replace(".json", ""));
  const v = (id: string) => "t_" + id.replace(/-/g, "_");
  writeFileSync("src/data/index.ts", ids.map((id) => `import ${v(id)} from "./${id}.json";`).join("\n") + `\n\nexport const TIMINGS = {\n${ids.map((id) => `  "${id}": ${v(id)},`).join("\n")}\n} as Record<string, import("../Short").Timing>;\n`);
});
