"use client";

import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image src="/Frame 1000003676.png" alt="COSMOS" width={100} height={35} />
          <span className="sr-only">COSMOS</span>
        </Link>

        {/* Navigation links */}
        <nav className="hidden gap-8 text-sm font-medium text-white/90 md:flex">
          <Link href="/">Home</Link>
          <Link href="/research">Research</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* Login button */}
        <button className="rounded-full border border-white/40 bg-white/10 px-5 py-2 text-sm font-medium text-white hover:bg-white/20">
          Login
        </button>
      </div>
    </header>
  );
}
