"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Heart, ShoppingBag, Star, ArrowRight } from "lucide-react";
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
  },
];

export function FeaturedProducts() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <section className="section-padding">
      <div className="section-container">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.15em] text-gray-400 mb-1">
              Tanlangan kolleksiya
            </p>
            <h2 className="font-display text-2xl md:text-3xl text-gray-900 tracking-tight">
              Mashhur mahsulotlar
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden md:flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
          >
            Barchasi <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Uniform product grid — all same size */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 md:gap-4">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
            >
              <div className="group bg-white border border-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <Link href={`/products/${product.slug}`} className="block">
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-gray-50">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                      style={{ backgroundImage: `url(${product.image})` }}
                    />

                    {/* Badges */}
                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      {product.isNew && (
                        <span className="px-2 py-0.5 bg-primary-500 text-white text-[10px] font-semibold uppercase tracking-wider rounded">
                          Yangi
                        </span>
                      )}
                      {product.discountPrice && (
                        <span className="px-2 py-0.5 bg-red-500 text-white text-[10px] font-semibold rounded">
                          -{Math.round((1 - product.discountPrice / product.price) * 100)}%
                        </span>
                      )}
                    </div>

                    {/* Hover actions */}
                    <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                        onClick={(e) => e.preventDefault()}
                        aria-label="Sevimli"
                      >
                        <Heart className="w-3.5 h-3.5 text-gray-600" />
                      </button>
                      <button
                        className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
                        onClick={(e) => e.preventDefault()}
                        aria-label="Savat"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-gray-600" />
                      </button>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-3">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">
                      {product.category}
                    </p>
                    <h3 className="text-sm font-medium text-gray-900 mb-1 leading-tight line-clamp-2 group-hover:text-primary-600 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 mb-1.5">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span className="text-xs text-gray-400">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-900">
                        {formatPrice(product.discountPrice || product.price)}
                      </span>
                      {product.discountPrice && (
                        <span className="text-xs text-gray-400 line-through">
                          {formatPrice(product.price)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-6 text-center md:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm text-primary-600 font-medium"
          >
            Barcha mahsulotlar <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
