"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
  { name: "Matraslar", slug: "matraslar", image: "/imgi_1299_hemnes-daybed-frame-with-3-drawers-white__1036901_pe838568_s5.jpg", count: 64 },
  { name: "Krovatlar", slug: "krovatlar", image: "/imgi_1313_radmansoe-bed-frame-brown-walnut-effect__1474366_pe998029_s5.jpg", count: 48 },
  { name: "Divanlar", slug: "divanlar", image: "/imgi_1323_jaernvaeg-rug-low-pile-ornament-pattern-beige-dark-beige__1489230_pe1003704_s5.jpg", count: 36 },
  { name: "Mebel", slug: "mebel", image: "/imgi_1324_jaernvaeg-rug-low-pile-ornament-pattern-beige-dark-beige__1489216_pe1003691_s5.jpg", count: 82 },
];

export function CategoryGrid() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="section-container">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-2xl md:text-3xl text-gray-900 tracking-tight">
            Toifalar bo&apos;yicha tanlang
          </h2>
          <Link href="/products" className="hidden md:flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 font-medium">
            Barchasi <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
            >
              <Link href={`/categories/${cat.slug}`} className="group block rounded-lg overflow-hidden relative aspect-[4/3]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${cat.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-semibold text-sm md:text-base">{cat.name}</h3>
                  <p className="text-white/60 text-xs">{cat.count} mahsulot</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
