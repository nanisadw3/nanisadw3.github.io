import type { Lang } from "../i18n/ui.ts";

interface VideoText {
  /** Shown beside the player on the project page. */
  note: string;
  /** Accessible name of the player. */
  label: string;
  /** What it is, on the videos page. */
  teaser: string;
}

/** Short demos. Files: public/video/<name>-<lang>[-vertical].{mp4,jpg} */
export const videos = {
  xerebro: {
    es: { note: "55 segundos, con sonido. La aplicación es la real; las plantas, las cifras y las respuestas son ficticias.", label: "Video: un ejemplo con Xerebro antes de una junta: cuenta los paros del mes, lee los reportes, contesta con una tabla, abre el reporte de origen y hace el resumen", teaser: "El agente que tengo en producción en PEMEX: revisa los reportes, comprueba las cifras y contesta con la fuente." },
    en: { note: "55 seconds, narrated in Spanish with English subtitles. The app is the real one; the plants, figures and answers are made up.", label: "Video: an example with Xerebro before a meeting: it counts the month's stops, reads the reports, answers with a table, opens the source report and writes the summary", teaser: "The agent I run in production at PEMEX: it goes through the reports, checks the figures and answers with the source." },
  },
  gordito: {
    es: { note: "34 segundos, con sonido. Son sesiones reales en mi computadora; solo se recortan las esperas.", label: "Video: Gordito consulta el dólar en Banxico, lee un archivo y busca en internet desde la terminal", teaser: "Un agente que vive en tu terminal y corre con un modelo local." },
    en: { note: "34 seconds, narrated in Spanish with English subtitles. These are real sessions on my computer; only the waits are cut.", label: "Video: Gordito looks up the dollar rate at Banxico, reads a file and searches the web from the terminal", teaser: "An agent that lives in your terminal and runs on a local model." },
  },
  banxico: {
    es: { note: "41 segundos, con sonido. La consulta y la página son reales, con datos oficiales de Banxico.", label: "Video: una IA consulta el tipo de cambio con mcp-banxico, y un recorrido por la página Banxico al Día", teaser: "La IA consulta el dólar en la fuente oficial, y una página lo muestra cada día." },
    en: { note: "41 seconds, narrated in Spanish with English subtitles. The query and the page are real, with official Banxico data.", label: "Video: an AI looks up the exchange rate with mcp-banxico, and a tour of the Banxico al Día page", teaser: "AI gets the dollar rate from the official source, and a page shows it every day." },
  },
} satisfies Record<string, Record<Lang, VideoText>>;

export type VideoName = keyof typeof videos;

/** Which video each project page shows. */
export const videoBySlug: Record<string, VideoName | undefined> = { xerebro: "xerebro", gordito: "gordito", "mcp-banxico": "banxico", "banxico-al-dia": "banxico" };

/** Order and data for the videos page. */
export const videoList: { name: VideoName; title: string; slug: string; seconds: number }[] = [
  { name: "xerebro", title: "Xerebro", slug: "xerebro", seconds: 55 },
  { name: "gordito", title: "Gordito", slug: "gordito", seconds: 34 },
  { name: "banxico", title: "mcp-banxico", slug: "mcp-banxico", seconds: 41 },
];
