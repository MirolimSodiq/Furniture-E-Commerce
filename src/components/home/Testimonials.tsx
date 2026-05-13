"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Aziza Karimova",
    role: "Uy bezatuvchi",
    text: "Woodline mebellarini tanlagan eng to'g'ri qarorim edi. Sifati va dizayni ajoyib. Uyim butunlay o'zgardi!",
    rating: 5,
    avatar: "AK",
  },
  {
    name: "Sardor Aliyev",
    role: "Arxitektor",
    text: "Professional sifatdagi mebellar. Yetkazib berish va o'rnatish xizmati ham a'lo darajada.",
    rating: 5,
    avatar: "SA",
  },
  {
    name: "Nilufar Toshmatova",
    role: "Dizayner",
    text: "Har bir detal juda puxta ishlab chiqilgan. Material sifati va rangi kutganimdek chiqdi.",
    rating: 5,
    avatar: "NT",
  },
];

export function Testimonials() {
  return (
    <section className="section-padding">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-muted-foreground uppercase tracking-[0.2em] mb-3"
          >
            Fikrlar
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl md:text-4xl tracking-tight"
          >
            Mijozlar nima deydi
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Card className="h-full">
                <CardContent className="pt-6 flex flex-col h-full">
                  <Quote className="w-6 h-6 text-muted-foreground/30 mb-4" />

                  {/* Stars */}
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-6 text-sm flex-1">
                    &ldquo;{item.text}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 pt-4 border-t">
                    <div className="w-9 h-9 rounded-full bg-secondary text-foreground font-medium text-xs flex items-center justify-center">
                      {item.avatar}
                    </div>
                    <div>
                      <div className="font-medium text-sm">
                        {item.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {item.role}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
