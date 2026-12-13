import Image from "next/image";
import LoginForm from "./LoginForm";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="card w-full max-w-sm p-8">
        <div className="flex items-center gap-2">
          <Image src="/brand/selfora-emblem.webp" alt="" width={70} height={34} className="h-8 w-auto" />
          <span className="font-display text-xl font-extrabold text-forest">SELFORA</span>
          <span className="chip ml-auto bg-sand text-forest">Admin</span>
        </div>
        <LoginForm next={next ?? "/admin"} />
      </div>
    </div>
  );
}
