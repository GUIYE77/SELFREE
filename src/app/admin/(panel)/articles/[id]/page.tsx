import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { ARTICLE_CATEGORIES } from "@/lib/db/schema";
import { getDict } from "@/lib/i18n";
import { AdminPage, Box, Check, F, Sel } from "@/components/admin";
import { deleteArticle, saveArticle } from "../../../actions";

export default async function EditArticle({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("articles.manage");
  const { id } = await params;
  const a = id === "new" ? null : db.select().from(schema.articles).where(eq(schema.articles.id, Number(id))).get();
  if (id !== "new" && !a) notFound();
  const cats = getDict("es").blog.categories;
  return (
    <AdminPage title={a ? `Editar: ${a.title}` : "Nuevo artículo"}>
      <form action={saveArticle} className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {a && <input type="hidden" name="id" value={a.id} />}
        <Box>
          <div className="space-y-4">
            <F label="Título" name="title" defaultValue={a?.title} required />
            <F label="Contenido (Markdown: ## H2, ### H3, listas, enlaces, tablas)" name="content" defaultValue={a?.content} rows={24} required
              help="Los encabezados H2/H3 generan el índice automáticamente. Enlaza internamente con rutas como /es/calculadora." />
            <F label="Extracto" name="excerpt" defaultValue={a?.excerpt} rows={3} />
            <F label="Fuentes y referencias (una por línea: Título | URL)" name="sources" rows={4}
              defaultValue={a?.sources.map((s) => (s.url ? `${s.title} | ${s.url}` : s.title)).join("\n")} />
          </div>
        </Box>
        <div className="space-y-6">
          <Box title="Publicación">
            <div className="space-y-4">
              <Sel label="Estado" name="status" defaultValue={a?.status ?? "draft"} options={[["draft", "Borrador"], ["published", "Publicado"]]} />
              <Sel label="Idioma" name="lang" defaultValue={a?.lang ?? "es"} options={[["es", "Español"], ["en", "English"], ["de", "Deutsch"], ["fr", "Français"]]} />
              <Sel label="Categoría" name="category" defaultValue={a?.category} options={ARTICLE_CATEGORIES.map((c) => [c, cats[c]])} />
              <F label="Clave de traducción" name="translationKey" defaultValue={a?.translationKey} help="Igual en las versiones ES y EN del mismo artículo (hreflang)." />
              <Check label="Destacado en portada" name="featured" defaultChecked={a?.featured} />
              <button className="btn-primary w-full">Guardar</button>
            </div>
          </Box>
          <Box title="SEO">
            <div className="space-y-4">
              <F label="Slug (URL)" name="slug" defaultValue={a?.slug} help="Vacío = se genera desde el título." />
              <F label="Título SEO" name="seoTitle" defaultValue={a?.seoTitle} />
              <F label="Meta descripción (≤160)" name="metaDescription" defaultValue={a?.metaDescription} rows={3} />
              <F label="Imagen destacada (URL con licencia)" name="coverImage" defaultValue={a?.coverImage} />
              <F label="Productos relacionados (slugs separados por comas)" name="relatedProductSlugs" defaultValue={a?.relatedProductSlugs.join(", ")} />
            </div>
          </Box>
        </div>
      </form>
      {a && (
        <form action={deleteArticle} className="mt-6">
          <input type="hidden" name="id" value={a.id} />
          <button className="text-sm text-rose-700 underline">Eliminar artículo</button>
        </form>
      )}
    </AdminPage>
  );
}
