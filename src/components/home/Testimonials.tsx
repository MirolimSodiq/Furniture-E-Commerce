"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Aziza Karimova", role: "Uy bezatuvchi", text: "Woodline mebellarini tanlagan eng to'g'ri qarorim edi. Sifati va dizayni ajoyib!", rating: 5, avatar: "AK" },
  { name: "Sardor Aliyev", role: "Arxitektor", text: "Professional sifatdagi mebellar. Yetkazib berish xizmati ham a'lo darajada.", rating: 5, avatar: "SA" },
  { name: "Nilufar Toshmatova", role: "Dizayner", text: "Har bir detal juda puxta ishlab chiqilgan. Material sifati kutganimdek chiqdi.", rating: 5, avatar: "NT" },
];

export function Testimonials() {
  return (
    <section className="section-padding">
      <div className="section-container">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl md:text-3xl text-gray-900 tracking-tight">
            Mijozlar fikri
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white border border-gray-100 rounded-lg p-6"
            >
              <Quote className="w-5 h-5 text-gray-200 mb-3" />
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                &ldquo;{item.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                <div className="w-8 h-8 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold flex items-center justify-center">
                  {item.avatar}
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">{item.name}</div>
                  <div className="text-xs text-gray-400">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
