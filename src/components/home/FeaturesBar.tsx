"use client";

import { Truck, Shield, RotateCcw, Headphones } from "lucide-react";

const features = [
  { icon: Truck, title: "Bepul yetkazib berish", description: "1 mln so'mdan ortiq buyurtmalarga" },
  { icon: Shield, title: "2 yil kafolat", description: "Barcha mahsulotlarga rasmiy kafolat" },
  { icon: RotateCcw, title: "14 kun qaytarish", description: "Shubhasiz qaytarish siyosati" },
  { icon: Headphones, title: "24/7 yordam", description: "Tezkor qo'llab-quvvatlash" },
];

export function FeaturesBar() {
  return (
    <section className="py-8 bg-gray-50 border-y border-gray-100">
      <div className="section-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                <f.icon className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-0.5">{f.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
