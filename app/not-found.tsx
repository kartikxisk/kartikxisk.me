import Link from "next/link";
import { Nav } from "@/components/site/nav";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="wrap flex min-h-svh flex-col justify-center py-32">
        <h1 className="title-1 max-w-[16ch]">This address is not on the map</h1>
        <p className="mt-5 max-w-[44ch] text-lg leading-7 text-chalk-2">The page has moved or never existed. Everything I have built is on the home page.</p>
        <Link href="/" className="mt-8 flex h-12 w-fit items-center rounded-lg bg-chalk px-5 font-medium text-ink transition-colors duration-150 hover:bg-white">
          Go to the home page
        </Link>
      </main>
    </>
  );
}
