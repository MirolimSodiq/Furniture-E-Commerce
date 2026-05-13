"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    name: "Mebel",
    slug: "mebel",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    count: 148,
    span: "col-span-2 row-span-2",
    aspect: "aspect-square",
  },
  {
    name: "Yoritish",
    slug: "yoritish",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    count: 36,
    span: "col-span-1",
    aspect: "aspect-square",
  },
  {
    name: "Aksessuarlar",
    slug: "aksessuarlar",
    image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=600&q=80",
    count: 72,
    span: "col-span-1",
    aspect: "aspect-square",
  },
];

export function CategoryGrid() {
  return (
    <section className="section-padding bg-zinc-50">
      <div className="section-container">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
              Turkumlar
            </p>
            <h2 className="font-display text-2xl md:text-3xl tracking-tight">
              Toifalar bo&apos;yicha tanlang
            </h2>
          </div>
        </div>

        {/* Grid — Woodline large image style */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={cat.span}
            >
              <Link
                href={`/categories/${cat.slug}`}
                className={`group relative block ${cat.aspect} rounded-lg overflow-hidden`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${cat.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                  <h3 className="text-white font-display text-lg md:text-xl mb-1">
                    {cat.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <p className="text-white/60 text-xs">
                      {cat.count} mahsulot
                    </p>
                    <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
