import { Marked } from "marked";

const slug = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Renderiza Markdown (contenido de editores autenticados) con ids en H2/H3 e índice de contenidos. */
export function renderMarkdown(md: string) {
  const toc: { id: string; text: string; level: number }[] = [];
  const used = new Set<string>();
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        let id = slug(text) || "section";
        while (used.has(id)) id += "-x";
        used.add(id);
        if (depth === 2 || depth === 3) toc.push({ id, text: text.replace(/<[^>]+>/g, ""), level: depth });
        return `<h${depth} id="${id}">${text}</h${depth}>`;
      },
      html() {
        return ""; // no se permite HTML crudo en artículos
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const safe = /^(https?:|\/|#|mailto:)/i.test(href) ? href : "#";
        const ext = /^https?:/i.test(safe);
        return `<a href="${safe}"${title ? ` title="${title}"` : ""}${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>${text}</a>`;
      },
    },
  });
  const html = marked.parse(md, { async: false }) as string;
  const words = md.split(/\s+/).length;
  return { html, toc, minutes: Math.max(1, Math.round(words / 220)) };
}
