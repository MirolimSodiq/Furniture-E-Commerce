"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Heart, ShoppingBag, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";

const products = [
  {
    id: "1",
    name: "Oslo Comfort Divan",
    slug: "oslo-comfort-divan",
    price: 12500000,
    discountPrice: 9900000,
    category: "Divanlar",
    image: "/imgi_1299_hemnes-daybed-frame-with-3-drawers-white__1036901_pe838568_s5.jpg",
    rating: 4.8,
    reviews: 124,
    isNew: true,
    size: "large",
  },
  {
    id: "2",
    name: "Nordik Yong'oq Stol",
    slug: "nordik-yongoq-stol",
    price: 4200000,
    category: "Stollar",
    image: "/imgi_1313_radmansoe-bed-frame-brown-walnut-effect__1474366_pe998029_s5.jpg",
    rating: 4.9,
    reviews: 87,
    isNew: false,
    size: "small",
  },
  {
    id: "3",
    name: "Elegance Shkaf",
    slug: "elegance-shkaf",
    price: 8900000,
    discountPrice: 7500000,
    category: "Shkaflar",
    image: "/imgi_1323_jaernvaeg-rug-low-pile-ornament-pattern-beige-dark-beige__1489230_pe1003704_s5.jpg",
    rating: 4.7,
    reviews: 56,
    isNew: false,
    size: "small",
  },
  {
    id: "4",
    name: "Cloud Premium Karavot",
    slug: "cloud-karavot",
    price: 15800000,
    category: "Karavotlar",
    image: "/imgi_1324_jaernvaeg-rug-low-pile-ornament-pattern-beige-dark-beige__1489216_pe1003691_s5.jpg",
    rating: 5.0,
    reviews: 203,
    isNew: true,
    size: "large",
  },
  {
    id: "5",
    name: "Venezia Kreslo",
    slug: "venezia-kreslo",
    price: 3500000,
    category: "Kreslolar",
    image: "/imgi_1325_jaernvaeg-rug-low-pile-ornament-pattern-beige-dark-beige__1489214_pe1003690_s5.jpg",
    rating: 4.6,
    reviews: 42,
    isNew: false,
    size: "small",
  },
  {
    id: "6",
    name: "Minimalist TV Javoni",
    slug: "minimalist-tv-javon",
    price: 5600000,
    category: "Javonlar",
    image: "/imgi_1326_jaernvaeg-rug-low-pile-ornament-pattern-beige-dark-beige__1489215_pe1003692_s5.jpg",
    rating: 4.8,
    reviews: 65,
    isNew: true,
    size: "small",
  },
];

export function FeaturedProducts() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <section className="section-padding">
      <div className="section-container">
        {/* Section header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
              Tanlangan kolleksiya
            </p>
            <h2 className="font-display text-2xl md:text-3xl tracking-tight">
              Mashhur mahsulotlar
            </h2>
          </div>
          <Button asChild variant="ghost" className="text-sm text-muted-foreground gap-1 hidden md:flex">
            <Link href="/products">
              Barchasi <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        </div>

        {/* Woodline-style premium grid: 2 large + 4 small layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {products.map((product, i) => {
            const isLarge = product.size === "large";
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className={isLarge ? "col-span-2 row-span-2" : "col-span-1"}
              >
                <Card className="group h-full overflow-hidden border-0 rounded-lg bg-zinc-50 shadow-none hover:shadow-md transition-shadow duration-300">
                  <Link href={`/products/${product.slug}`} className="block h-full">
                    {/* Image */}
                    <div className={`relative overflow-hidden ${isLarge ? "aspect-[4/5] md:aspect-[3/4]" : "aspect-[3/4]"}`}>
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                        style={{ backgroundImage: `url(${product.image})` }}
                      />

                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex gap-1.5">
                        {product.isNew && (
                          <Badge className="rounded-sm text-[10px] tracking-wider bg-zinc-900 hover:bg-zinc-900">
                            Yangi
                          </Badge>
                        )}
                        {product.discountPrice && (
                          <Badge variant="destructive" className="rounded-sm text-[10px] tracking-wider">
                            -{Math.round((1 - product.discountPrice / product.price) * 100)}%
                          </Badge>
                        )}
                      </div>

                      {/* Hover actions — Askona style */}
                      <div className="absolute top-3 right-3 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <Button
                          variant="secondary"
                          size="icon"
                          className="h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white"
                          onClick={(e) => e.preventDefault()}
                          aria-label="Sevimli"
                        >
                          <Heart className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="secondary"
                          size="icon"
                          className="h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white"
                          onClick={(e) => e.preventDefault()}
                          aria-label="Savat"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                        </Button>
                      </div>

                      {/* Quick add on large cards */}
                      {isLarge && (
                        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                          <Button
                            className="w-full bg-white/95 text-zinc-900 hover:bg-white backdrop-blur-sm shadow-md rounded-lg"
                            onClick={(e) => e.preventDefault()}
                          >
                            <ShoppingBag className="w-4 h-4 mr-1" />
                            Savatga qo&apos;shish
                          </Button>
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className={`p-3 ${isLarge ? "md:p-4" : ""}`}>
                      <p className="text-[11px] text-muted-foreground uppercase tracking-wider mb-1">
                        {product.category}
                      </p>
                      <h3 className={`font-medium mb-1.5 group-hover:text-zinc-500 transition-colors leading-tight ${isLarge ? "text-base md:text-lg" : "text-sm"}`}>
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1 mb-2">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="text-xs text-muted-foreground">
                          {product.rating} ({product.reviews})
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`font-semibold ${isLarge ? "text-base" : "text-sm"}`}>
                          {formatPrice(product.discountPrice || product.price)}
                        </span>
                        {product.discountPrice && (
                          <span className="text-xs text-muted-foreground line-through">
                            {formatPrice(product.price)}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center md:hidden">
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/products">
              Barcha mahsulotlar <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
