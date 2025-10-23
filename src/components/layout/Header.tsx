"use client";
import Link from "next/link";
// import { ThemeToggle } from "../ui/ThemeToggle";

// export function Header() {
//   return (
//     <header className="flex items-center justify-between p-4 md:p-6 bg-white/70  backdrop-blur-md shadow-sm sticky top-0 z-50">
//       <Link href="/" className="text- font-bold text-brand-dark dark:text-brand-lightBg">
//         immoall
//       </Link>
//       <nav className="hidden md:flex gap-6 text-brand-mid dark:text-brand-lightBg/80">
//         <Link href="/about">Rólunk</Link>
//         <Link href="/cars">Autók</Link>
//         <Link href="/contact">Kapcsolat</Link>
//         <ThemeToggle />
//       </nav>
//     </header>
//   );
// }

export function Header() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full backdrop-blur-md">
      <nav className="mx-auto flex  items-center justify-between p-4">
        <div className="text-lg font-semibold ">Immo<span className="text-primary">all</span></div>
        <div className="flex gap-4 ">
          <Link href="/about">Rólunk</Link>
          <Link href="/cars">Autók</Link>
          <Link href="/contact">Kapcsolat</Link>
          {/* <ThemeToggle /> */}
          {/* <a
            href="#"
            className="text-sm text-brand-dark/80 hover:text-brand-turquoise"
          >
            Főoldal
          </a>
          <a
            href="#"
            className="text-sm text-brand-dark/80 hover:text-brand-turquoise"
          >
            Szolgáltatások
          </a> */}
        </div>
      </nav>
    </header>
  );
}
