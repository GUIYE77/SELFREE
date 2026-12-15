# Vídeos cortos de Selfree (Shorts, Reels, TikTok)

Vídeos verticales 1080×1920 hechos con Remotion, con las ilustraciones, colores y tipografías de la web
y la voz de ElevenLabs.

- `src/scripts.ts`: guiones. Cada dato sale de una guía de Selfree; no añadas cifras que no estén en ella.
- `npx tsx scripts/tts.ts <id>`: genera la voz (public/audio) y los tiempos de cada palabra (src/data).
  En el entorno de Claude la clave de ElevenLabs la añade el proxy; fuera de él, define `ELEVENLABS_API_KEY`.
  Node necesita `NODE_USE_ENV_PROXY=1` para salir por el proxy.
- `npx remotion render <id> out/<id>.mp4 --codec=h264 --crf=18`: exporta el vídeo.
  En el entorno de Claude, define `REMOTION_CHROME` con la ruta del Chrome instalado.
- `npm run dev`: abre Remotion Studio para ver y retocar los vídeos.

Remotion es gratis para particulares y empresas de hasta 3 personas.
