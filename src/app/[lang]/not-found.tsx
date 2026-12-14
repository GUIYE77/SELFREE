import Link from "next/link";
export default function NotFound() {
  return (
    <div className="container-x py-24 sm:py-32">
      <div className="sign-board mx-auto max-w-2xl rounded-[var(--radius-sign)] px-8 py-12 text-center sm:px-12">
        <p className="font-display text-[4.5rem] leading-none font-bold text-leaf-300">404</p>
        <h1 className="mt-4 text-[2rem] leading-tight font-bold !text-sand" lang="en">This trail doesn&apos;t lead anywhere</h1>
        <p className="mt-2 text-lg text-sand/75" lang="es">Este camino no lleva a ninguna parte</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/en" className="btn-light" hrefLang="en">Back to start</Link>
          <Link href="/es" className="btn-ghost" hrefLang="es">Volver al inicio</Link>
        </div>
      </div>
    </div>
  );
}
