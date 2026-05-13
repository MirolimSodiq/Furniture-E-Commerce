"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  Phone,
  ChevronRight,
  BedDouble,
  Sofa,
  Armchair,
  Lamp,
  PilcrowSquare,
  Baby,
  Home,
  Percent,
  LayoutGrid,
  Table,
  BookOpen,
} from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { cn } from "@/lib/utils";

/* ── Catalog mega-menu data ── */
const catalogSections = [
  {
    label: "Matraslar",
    icon: BedDouble,
    href: "/categories/matraslar",
    subcategories: {
      "Kategoriya bo'yicha": [
        "Amerika matraslari",
        "Himoya qoplamalari",
        "Topper",
        "Bolalar matraslari",
        "To'plamlar",
      ],
      "Materiali bo'yicha": ["Kokosli", "Ko'pikli"],
      "Xususiyati bo'yicha": ["Mustaqil prujina blokli"],
      "O'lchami bo'yicha": ["80x200", "90x200", "120x200", "160x200", "180x200", "200x200"],
      "Qattiqligi bo'yicha": ["Yumshoq", "O'rta", "Qattiq", "Juda qattiq", "Ko'p toifali qattiq"],
      "Sig'im bo'yicha": ["Ikki kishilik", "Bir kishilik", "Bir-yarimtalik", "Yevro", "Ortopedik"],
    },
  },
  {
    label: "Krovatlar",
    icon: BedDouble,
    href: "/categories/krovatlar",
    subcategories: {
      "Kategoriya bo'yicha": ["Ikki kishilik", "Bir kishilik", "Bolalar uchun", "Dvuxetajli"],
      "Materiali bo'yicha": ["Yog'ochdan", "Metaldan", "DSP"],
    },
  },
  {
    label: "Divanlar",
    icon: Sofa,
    href: "/categories/divanlar",
    subcategories: {
      "Kategoriya bo'yicha": ["To'g'ri", "Burchak", "Modular", "Divan-krovat"],
      "Materiali bo'yicha": ["Teri", "Mato", "Eko-teri"],
    },
  },
  {
    label: "Kreslolar",
    icon: Armchair,
    href: "/categories/kreslolar",
    subcategories: {
      "Kategoriya bo'yicha": ["Ofis kreslolari", "Dam olish kreslolari", "Bolalar uchun"],
    },
  },
  {
    label: "Tekstil",
    icon: BookOpen,
    href: "/categories/tekstil",
    subcategories: {
      "Kategoriya bo'yicha": ["Ko'rpalar", "Choyshab", "Plaid"],
    },
  },
  {
    label: "Yostiqlar",
    icon: PilcrowSquare,
    href: "/categories/yostiqlar",
    subcategories: {
      "Kategoriya bo'yicha": ["Ortopedik", "Klassik", "Bolalar uchun"],
    },
  },
  {
    label: "Adyollar",
    icon: Table,
    href: "/categories/adyollar",
    subcategories: {
      "Kategoriya bo'yicha": ["Yozgi", "Qishki", "4 fasllik"],
    },
  },
  {
    label: "Bolalar uchun",
    icon: Baby,
    href: "/categories/bolalar",
    subcategories: {
      "Kategoriya bo'yicha": ["Krovatlar", "Matraslar", "Tekstil"],
    },
  },
  {
    label: "Uy uchun",
    icon: Home,
    href: "/categories/uy-uchun",
    subcategories: {
      "Kategoriya bo'yicha": ["Guldonlar", "Oynalar", "Dekor"],
    },
  },
  {
    label: "Mebel",
    icon: LayoutGrid,
    href: "/categories/mebel",
    subcategories: {
      "Kategoriya bo'yicha": ["Shkaflar", "Javonlar", "TV stand", "Stol va stullar"],
    },
  },
  {
    label: "Aksiyalar",
    icon: Percent,
    href: "/sale",
    isHighlighted: true,
    subcategories: {},
  },
  {
    label: "Diskont",
    icon: Percent,
    href: "/discount",
    isHighlighted: true,
    subcategories: {},
  },
];

/* ── Category icons bar — top level nav ── */
const iconCategories = catalogSections.filter((c) => !c.isHighlighted);

export function Header() {
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(catalogSections[0].label);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const catalogRef = useRef<HTMLDivElement>(null);
  const totalItems = useCartStore((s) => s.totalItems());

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const fn = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen || catalogOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen, catalogOpen]);

  // Close catalog on click outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (catalogRef.current && !catalogRef.current.contains(e.target as Node)) {
        setCatalogOpen(false);
      }
    };
    if (catalogOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [catalogOpen]);

  const activeCat = catalogSections.find((c) => c.label === activeSection);

  return (
    <>
      {/* ─── Top info bar ─── */}
      <div className="bg-gray-900 text-gray-400 text-xs hidden md:block">
        <div className="section-container flex items-center justify-between h-8">
          <div className="flex items-center gap-4">
            <a href="tel:+998901234567" className="flex items-center gap-1 hover:text-white transition-colors">
              <Phone className="w-3 h-3" />
              +998 90 123 45 67
            </a>
            <span className="text-gray-700">|</span>
            <span>Toshkent, Yunusobod tumani</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/delivery" className="hover:text-white transition-colors">Yetkazib berish</Link>
            <span className="text-gray-700">|</span>
            <Link href="/about" className="hover:text-white transition-colors">Biz haqimizda</Link>
          </div>
        </div>
      </div>

      {/* ─── Main header ─── */}
      <header className={cn("sticky top-0 z-50 bg-white transition-shadow duration-200", isScrolled && "shadow-sm")}>
        {/* Row 1: Logo – Search – Icons */}
        <div className="border-b">
          <div className="section-container flex items-center justify-between h-14 md:h-16 gap-3">
            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-gray-600 hover:text-gray-900"
              aria-label="Menyu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <span className="font-display text-xl md:text-2xl font-bold tracking-tight">
                Woodline
              </span>
            </Link>

            {/* Katalog button (desktop) */}
            <button
              onClick={() => setCatalogOpen(!catalogOpen)}
              className={cn(
                "hidden lg:flex items-center gap-2 px-4 h-9 rounded-lg text-sm font-medium transition-colors",
                catalogOpen
                  ? "bg-primary-600 text-white"
                  : "bg-primary-500 text-white hover:bg-primary-600"
              )}
            >
              <LayoutGrid className="w-4 h-4" />
              Katalog
            </button>

            {/* Search bar */}
            <div className="hidden md:flex flex-1 max-w-xl">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Mahsulot izlash..."
                  className="w-full h-10 pl-10 pr-4 rounded-lg border border-gray-300 bg-gray-50 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all"
                />
              </div>
            </div>

            {/* Right icons — Askona style */}
            <div className="flex items-center gap-0.5">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-gray-900"
                aria-label="Qidirish"
              >
                <Search className="w-5 h-5" />
              </button>

              <Link href="/profile" className="hidden sm:flex p-2 text-gray-600 hover:text-gray-900 transition-colors" aria-label="Profil">
                <User className="w-5 h-5" />
              </Link>

              <Link href="/wishlist" className="p-2 text-gray-600 hover:text-gray-900 transition-colors" aria-label="Sevimlilar">
                <Heart className="w-5 h-5" />
              </Link>

              <Link href="/cart" className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors" aria-label="Savat">
                <ShoppingBag className="w-5 h-5" />
                {mounted && totalItems > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 bg-primary-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile search */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-b overflow-hidden"
            >
              <div className="section-container py-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Mahsulot izlash..."
                    className="w-full h-10 pl-10 pr-4 rounded-lg border border-gray-300 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Row 2: Icon categories bar — Askona style */}
        <div className="hidden lg:block border-b">
          <div className="section-container">
            <div className="flex items-center gap-0 overflow-x-auto scrollbar-hide">
              {catalogSections.map((cat) => {
                const Icon = cat.icon;
                return (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-colors",
                      cat.isHighlighted
                        ? "text-red-500 hover:text-red-600"
                        : "text-gray-600 hover:text-gray-900"
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {cat.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* ─── Mega Catalog — Askona style ─── */}
      <AnimatePresence>
        {catalogOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 z-40"
              onClick={() => setCatalogOpen(false)}
            />
            {/* Panel */}
            <motion.div
              ref={catalogRef}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="fixed top-[7rem] left-0 right-0 z-50 bg-white shadow-xl border-t max-h-[70vh] overflow-hidden"
            >
              <div className="section-container flex h-[460px]">
                {/* Left sidebar */}
                <div className="w-56 border-r py-4 pr-4 overflow-y-auto flex-shrink-0">
                  {catalogSections.map((cat) => {
                    const Icon = cat.icon;
                    const isActive = activeSection === cat.label;
                    return (
                      <button
                        key={cat.label}
                        onMouseEnter={() => setActiveSection(cat.label)}
                        onClick={() => {
                          setCatalogOpen(false);
                          window.location.href = cat.href;
                        }}
                        className={cn(
                          "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-left transition-colors",
                          isActive
                            ? "bg-primary-50 text-primary-700 font-medium"
                            : cat.isHighlighted
                            ? "text-red-500 hover:bg-red-50"
                            : "text-gray-700 hover:bg-gray-50"
                        )}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        {cat.label}
                        {Object.keys(cat.subcategories).length > 0 && (
                          <ChevronRight className="w-3.5 h-3.5 ml-auto text-gray-400" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Right content */}
                <div className="flex-1 py-4 pl-8 overflow-y-auto">
                  {activeCat && Object.keys(activeCat.subcategories).length > 0 && (
                    <>
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">
                        {activeCat.label}
                      </h3>
                      <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                        {Object.entries(activeCat.subcategories).map(([heading, items]) => (
                          <div key={heading}>
                            <h4 className="text-sm font-semibold text-primary-600 mb-2">
                              {heading}
                            </h4>
                            <ul className="space-y-1.5">
                              {items.map((item) => (
                                <li key={item}>
                                  <Link
                                    href={`${activeCat.href}?filter=${encodeURIComponent(item)}`}
                                    onClick={() => setCatalogOpen(false)}
                                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                                  >
                                    {item}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ─── Mobile Side Menu ─── */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div className="absolute inset-0 bg-black/40" onClick={() => setIsMobileOpen(false)} />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 left-0 bottom-0 w-[85%] max-w-sm bg-white"
            >
              <div className="flex items-center justify-between h-14 px-4 border-b">
                <span className="font-display text-lg font-bold">Woodline</span>
                <button onClick={() => setIsMobileOpen(false)} className="p-2 text-gray-500">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="overflow-y-auto max-h-[calc(100vh-56px)] p-4 space-y-0.5">
                {catalogSections.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                        cat.isHighlighted ? "text-red-500" : "text-gray-700 hover:bg-gray-50"
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      {cat.label}
                    </Link>
                  );
                })}
                <div className="pt-4 mt-4 border-t space-y-2">
                  <Link href="/about" onClick={() => setIsMobileOpen(false)} className="block px-3 py-2 text-sm text-gray-500">Biz haqimizda</Link>
                  <Link href="/delivery" onClick={() => setIsMobileOpen(false)} className="block px-3 py-2 text-sm text-gray-500">Yetkazib berish</Link>
                  <a href="tel:+998901234567" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-800 font-medium">
                    <Phone className="w-4 h-4" /> +998 90 123 45 67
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
