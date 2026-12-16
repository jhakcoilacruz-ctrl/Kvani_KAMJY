"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/coleccion", label: "Catálogo" },
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Navbar() {
  const { count, setIsOpen } = useCart();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  function handleSearch(e) {
    e.preventDefault();
    const q = search.trim();
    router.push(q ? `/coleccion?q=${encodeURIComponent(q)}` : "/coleccion");
    setSearchOpen(false);
    setMenuOpen(false);
  }

  return (
    <nav className="bg-background text-primary-fixed fixed top-0 w-full z-50 border-b border-white/20">
      <div className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop w-full max-w-full">
        <Link href="/" className="font-headline-md text-headline-md font-black tracking-tighter text-tertiary">
          KVANI
        </Link>

        <div className="hidden md:flex gap-md items-center font-label-caps text-label-caps">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-tertiary font-medium hover:text-primary-fixed transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex gap-sm items-center">
          <button
            aria-label="Buscar productos"
            onClick={() => setSearchOpen((v) => !v)}
            className="active:scale-95 transition-transform text-tertiary hover:text-primary-fixed"
          >
            <span className="material-symbols-outlined">{searchOpen ? "close" : "search"}</span>
          </button>
          <button
            aria-label="Abrir carrito"
            onClick={() => setIsOpen(true)}
            className="relative active:scale-95 transition-transform text-tertiary hover:text-primary-fixed"
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary-fixed text-on-primary-fixed text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
          <button
            aria-label="Abrir menú"
            className="md:hidden text-tertiary"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="material-symbols-outlined">{menuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>

      {searchOpen && (
        <form
          onSubmit={handleSearch}
          className="flex gap-xs px-margin-mobile md:px-margin-desktop pb-sm border-t border-white/10 pt-sm"
        >
          <input
            type="search"
            autoFocus
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && setSearchOpen(false)}
            placeholder="Buscar productos..."
            aria-label="Buscar productos"
            className="flex-grow bg-transparent border border-white/20 text-tertiary text-body-md px-sm py-xs focus:border-primary-fixed outline-none"
          />
          <button
            type="submit"
            className="bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps uppercase px-sm"
          >
            Buscar
          </button>
        </form>
      )}

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-sm px-margin-mobile pb-md font-label-caps text-label-caps border-t border-white/10">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-tertiary py-xs hover:text-primary-fixed transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
