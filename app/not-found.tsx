import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main"
      className="shell flex min-h-[100dvh] flex-col items-start justify-center gap-8"
    >
      <div className="flex items-center gap-5">
        <h1 className="section-title">Page not found</h1>
        <Image src="/pnf.svg" width={64} height={64} alt="" />
      </div>
      <p className="max-w-[45ch] text-lg text-muted">
        This page doesn&apos;t exist or has moved.
      </p>
      <Link href="/" className="btn">
        Back to home
      </Link>
    </main>
  );
}
