import Image from "next/image";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="container flex flex-col items-center justify-center grow gap-12">
      <div>
        <div className="relative w-90% h-auto aspect-[16/9]">
          <Image src="/404.svg" alt="404" layout="fill" />
        </div>
        <span className="-mt-[3.5rem] lg:-mt-[116px] text-[2rem] lg:text-[5rem] block">
          Page Not Found
        </span>
      </div>
      <Link href="/" className="primary-button">
        Go Homepage
      </Link>
    </main>
  );
}
