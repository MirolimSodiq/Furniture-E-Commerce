"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  User,
  ChevronDown,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cartStore";

const categories = [
  { label: "Mebel", href: "/categories/mebel", submenu: [
    { label: "Divanlar", href: "/categories/divanlar" },
    { label: "Kreslo va stullar", href: "/categories/kreslolar" },
    { label: "Karavotlar", href: "/categories/karavotlar" },
    { label: "Stollar", href: "/categories/stollar" },
    { label: "Shkaflar", href: "/categories/shkaflar" },
  ]},
  { label: "Yoritish", href: "/categories/yoritish", submenu: [
    { label: "Lyustralar", href: "/categories/lyustralar" },
    { label: "Stol lampalari", href: "/categories/stol-lampalari" },
    { label: "Polga qo'yiladigan", href: "/categories/pol-lampalari" },
  ]},
  { label: "Aksessuarlar", href: "/categories/aksessuarlar", submenu: [
    { label: "Yostiqlar", href: "/categories/yostiqlar" },
    { label: "Guldonlar", href: "/categories/guldonlar" },
    { label: "Oynalar", href: "/categories/oynalar" },
  ]},
  { label: "Yangiliklar", href: "/new" },
  { label: "Aksiya", href: "/sale" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const totalItems = useCartStore((s) => s.totalItems());

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const fn = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  return (
    <>
      {/* ===== Top Bar ===== */}
      <div className="bg-zinc-900 text-zinc-300 text-xs hidden md:block">
        <div className="section-container flex items-center justify-between h-9">
          <div className="flex items-center gap-4">
            <a href="tel:+998901234567" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3 h-3" />
              +998 90 123 45 67
            </a>
            <span className="text-zinc-600">|</span>
            <span>Toshkent, Yunusobod tumani</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/delivery" className="hover:text-white transition-colors">Yetkazib berish</Link>
            <span className="text-zinc-600">|</span>
            <Link href="/about" className="hover:text-white transition-colors">Biz haqimizda</Link>
          </div>
        </div>
      </div>

      {/* ===== Main Header ===== */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 bg-white ${
          isScrolled ? "shadow-sm" : ""
        }`}
      >
        {/* Row 1: Logo — Search — Icons */}
        <div className="section-container">
          <div className="flex items-center justify-between h-16 md:h-[72px] gap-4">
            {/* Mobile menu btn */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileOpen(true)}
              className="lg:hidden -ml-2"
              aria-label="Menyu"
            >
              <Menu className="w-5 h-5" />
            </Button>

            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <span className="font-display text-xl md:text-2xl font-bold tracking-tight">
                Woodline
              </span>
            </Link>

            {/* Search bar — Askona style, centered */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full group">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-foreground transition-colors" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Mahsulot izlash..."
                  className="w-full h-10 pl-10 pr-4 rounded-full border bg-zinc-50 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-zinc-200 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Right icons — Askona style grouping */}
            <div className="flex items-center gap-0.5 md:gap-1">
              {/* Mobile search */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setSearchOpen(!searchOpen)}
                aria-label="Qidirish"
              >
                <Search className="w-5 h-5" />
              </Button>

              {/* User */}
              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:inline-flex"
                aria-label="Kirish"
              >
                <User className="w-[18px] h-[18px]" />
              </Button>

              {/* Wishlist */}
              <Link href="/wishlist">
                <Button variant="ghost" size="icon" aria-label="Sevimlilar">
                  <Heart className="w-[18px] h-[18px]" />
                </Button>
              </Link>

              {/* Cart */}
              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative" aria-label="Savat">
                  <ShoppingBag className="w-[18px] h-[18px]" />
                  {mounted && totalItems > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 bg-zinc-900 text-white text-[10px] font-bold flex items-center justify-center rounded-full"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile search dropdown */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t overflow-hidden"
            >
              <div className="section-container py-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Mahsulot izlash..."
                    className="w-full h-10 pl-10 pr-4 rounded-full border bg-zinc-50 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-zinc-200"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Row 2: Navigation — Woodline minimalist style */}
        <nav className="hidden lg:block border-t">
          <div className="section-container">
            <ul className="flex items-center gap-0 h-11">
              {categories.map((cat) => (
                <li
                  key={cat.href}
                  className="relative"
                  onMouseEnter={() => cat.submenu && setActiveMenu(cat.label)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <Link
                    href={cat.href}
                    className={`flex items-center gap-1 px-4 h-11 text-sm transition-colors ${
                      cat.label === "Aksiya"
                        ? "text-red-500 font-medium"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {cat.label}
                    {cat.submenu && (
                      <ChevronDown className="w-3 h-3 text-zinc-400" />
                    )}
                  </Link>

                  {/* Dropdown */}
                  {cat.submenu && (
                    <AnimatePresence>
                      {activeMenu === cat.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 pt-0"
                        >
                          <div className="bg-white border rounded-lg shadow-lg p-1.5 min-w-[200px]">
                            {cat.submenu.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                className="block px-3 py-2 text-sm text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 rounded-md transition-colors"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      {/* ===== Mobile Side Menu ===== */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 left-0 bottom-0 w-[85%] max-w-sm bg-white"
            >
              {/* Mobile header */}
              <div className="flex items-center justify-between h-16 px-5 border-b">
                <span className="font-display text-lg font-bold">Woodline</span>
                <Button variant="ghost" size="icon" onClick={() => setIsMobileOpen(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Mobile nav */}
              <div className="p-5 space-y-1 overflow-y-auto max-h-[calc(100vh-64px)]">
                {categories.map((cat, i) => (
                  <motion.div
                    key={cat.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.03 }}
                  >
                    <Link
                      href={cat.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={`block py-3 text-base border-b border-zinc-100 ${
                        cat.label === "Aksiya" ? "text-red-500 font-medium" : "text-zinc-800"
                      }`}
                    >
                      {cat.label}
                    </Link>
                    {cat.submenu && (
                      <div className="pl-4">
                        {cat.submenu.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setIsMobileOpen(false)}
                            className="block py-2 text-sm text-zinc-500"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}

                {/* Mobile extra links */}
                <div className="pt-4 mt-4 border-t space-y-3">
                  <Link href="/about" onClick={() => setIsMobileOpen(false)} className="block text-sm text-zinc-500">
                    Biz haqimizda
                  </Link>
                  <Link href="/delivery" onClick={() => setIsMobileOpen(false)} className="block text-sm text-zinc-500">
                    Yetkazib berish
                  </Link>
                  <a href="tel:+998901234567" className="flex items-center gap-2 text-sm text-zinc-800 font-medium pt-2">
                    <Phone className="w-4 h-4" />
                    +998 90 123 45 67
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
