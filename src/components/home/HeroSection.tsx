"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative">
      {/* Full-width hero image — Woodline style */}
      <div className="relative h-[60vh] md:h-[75vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/552101-S2_01xHD.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />

        <div className="section-container relative h-full flex items-end pb-12 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-lg"
          >
            <p className="text-white/70 text-xs uppercase tracking-[0.25em] mb-3">
              2026 Yangi Kolleksiya
            </p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-white leading-[1.15] mb-4 tracking-tight">
              Zamonaviy uy — <br />
              <span className="italic">zamonaviy</span> mebel
            </h1>
            <p className="text-white/70 text-sm md:text-base max-w-sm mb-6 leading-relaxed">
              Tabiiy materiallardan yaratilgan premium mebellar kolleksiyasini kashf eting
            </p>
            <Button asChild className="bg-white text-zinc-900 hover:bg-zinc-100 rounded-full px-6">
              <Link href="/products">
                Katalogni ko&apos;rish
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
