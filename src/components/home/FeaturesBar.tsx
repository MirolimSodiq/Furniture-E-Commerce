"use client";

import { motion } from "framer-motion";
import { Truck, Shield, RotateCcw, Headphones } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Bepul yetkazib berish",
    description: "1 mln so'mdan ortiq buyurtmalarga",
  },
  {
    icon: Shield,
    title: "2 yil kafolat",
    description: "Barcha mahsulotlarga rasmiy kafolat",
  },
  {
    icon: RotateCcw,
    title: "14 kun qaytarish",
    description: "Shubhasiz qaytarish siyosati",
  },
  {
    icon: Headphones,
    title: "24/7 yordam",
    description: "Tezkor qo'llab-quvvatlash",
  },
];

export function FeaturesBar() {
  return (
    <section className="py-12 border-y bg-muted/30">
      <div className="section-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-start gap-3"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                <feature.icon className="w-4 h-4 text-foreground" />
              </div>
              <div>
                <h4 className="font-medium text-sm mb-0.5">
                  {feature.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
