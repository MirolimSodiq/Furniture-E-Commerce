"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    image: "/552101-S2_01xHD.jpg",
    subtitle: "2026 Yangi Kolleksiya",
    title: "Zamonaviy uy —\nzamonaviy mebel",
    description: "Tabiiy materiallardan yaratilgan premium mebellar kolleksiyasini kashf eting",
    cta: "Katalogni ko'rish",
    href: "/products",
  },
  {
    image: "/imgi_1299_hemnes-daybed-frame-with-3-drawers-white__1036901_pe838568_s5.jpg",
    subtitle: "Maxsus taklif",
    title: "Karavotlar\nkolleksiyasi",
    description: "Sifatli va shinam karavotlar — 30% gacha chegirma",
    cta: "Batafsil",
    href: "/categories/krovatlar",
  },
  {
    image: "/imgi_1313_radmansoe-bed-frame-brown-walnut-effect__1474366_pe998029_s5.jpg",
    subtitle: "Premium sifat",
    title: "Yog'och\nmebellar",
    description: "Tabiiy yong'oq yog'ochidan yaratilgan eksklyuziv kolleksiya",
    cta: "Ko'proq bilish",
    href: "/categories/mebel",
  },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
  };

  return (
    <section className="relative h-[50vh] md:h-[65vh] lg:h-[70vh] overflow-hidden bg-gray-900">
      {/* Background image */}
      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          key={current}
          custom={direction}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="section-container relative z-10 h-full flex items-center">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-lg"
          >
            <span className="inline-block text-white/70 text-xs uppercase tracking-[0.2em] mb-3">
              {slide.subtitle}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white leading-[1.15] mb-4 tracking-tight whitespace-pre-line">
              {slide.title}
            </h2>
            <p className="text-white/70 text-sm md:text-base max-w-sm mb-6 leading-relaxed">
              {slide.description}
            </p>
            <Link
              href={slide.href}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors"
            >
              {slide.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation arrows */}
      <div className="absolute inset-y-0 left-4 flex items-center z-20">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          aria-label="Oldingi"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>
      <div className="absolute inset-y-0 right-4 flex items-center z-20">
        <button
          onClick={next}
          className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          aria-label="Keyingi"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > current ? 1 : -1);
              setCurrent(i);
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? "w-8 bg-white" : "w-1.5 bg-white/40"
            }`}
            aria-label={`Slayd ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
