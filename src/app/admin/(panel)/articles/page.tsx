import Link from "next/link";
import { desc } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { path } from "@/lib/i18n/config";
import { AdminPage, Badge, Table } from "@/components/admin";

export default async function Articles({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("articles.manage");
  const { saved } = await searchParams;
  const rows = db.select().from(schema.articles).orderBy(desc(schema.articles.updatedAt)).all();
  return (
    <AdminPage title="Artículos" notice={saved ? "Guardado." : null} action={<Link href="/admin/articles/new" className="btn-primary">+ Nuevo artículo</Link>}>
      <Table
        head={["Título", "Idioma", "Categoría", "Traducción", "Estado", ""]}
        rows={rows.map((a) => [
          <Link key="t" href={`/admin/articles/${a.id}`} className="font-semibold text-forest hover:underline">{a.title}</Link>,
          a.lang.toUpperCase(),
          a.category,
          <code key="k" className="text-xs">{a.translationKey}</code>,
          <Badge key="s" tone={a.status === "published" ? "green" : "amber"}>{a.status}</Badge>,
          a.status === "published" ? <a key="v" href={path(a.lang, "blog", a.slug)} target="_blank" className="text-xs underline">Ver</a> : null,
        ])}
      />
    </AdminPage>
  );
}
