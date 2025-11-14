"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center p-4 border-b border-gray-800 bg-[#0B0F19]">
      <h1 className="text-xl font-semibold text-[#22D3EE]">Timely</h1>
      <div className="flex gap-6 text-gray-300">
        <Link href="/" className="hover:text-white transition-colors">
          Accueil
        </Link>
        <Link href="/features" className="hover:text-white transition-colors">
          Fonctionnalités
        </Link>
        <Link href="/tarifs" className="hover:text-white transition-colors">
          Tarifs
        </Link>
        <Link href="/contact" className="hover:text-white transition-colors">
          Contact
        </Link>
      </div>
    </nav>
  );
}
