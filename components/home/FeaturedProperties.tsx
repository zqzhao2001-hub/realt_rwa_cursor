"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import type { Property } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/calculator";

export default function FeaturedProperties() {
  const [properties, setProperties] = useState<Property[]>([]);

  useEffect(() => {
    fetch("/api/properties")
      .then((res) => res.json())
      .then((data) => setProperties(data.properties.slice(0, 3)))
      .catch(() => {});
  }, []);

  if (properties.length === 0) return null;

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex items-end justify-between mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              热门房产精选
            </h2>
            <p className="text-gray-500">最受投资者欢迎的高收益房产</p>
          </div>
          <Link href="/marketplace">
            <Button variant="ghost" className="text-vibrant-orange hover:text-vibrant-orange-dark">
              查看全部
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {properties.map((property, i) => {
            const soldPercent = Math.round(
              (property.sold_tokens / property.total_tokens) * 100
            );
            return (
              <Link key={property.id} href={`/property/${property.id}`}>
                <motion.div
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow cursor-pointer group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={property.image_url}
                      alt={property.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute top-3 left-3 bg-crimson-red text-white text-sm font-bold px-2.5 py-1 rounded-lg flex items-center gap-1">
                      <Flame className="h-3.5 w-3.5" />
                      {property.apy}% APY
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-gray-900 mb-1 group-hover:text-vibrant-orange transition-colors">
                      {property.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">{property.location}</p>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-500">{formatCurrency(property.token_price)} / 份</span>
                      <span className="font-semibold text-crimson-red">{soldPercent}% 已售</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-vibrant-orange to-crimson-red"
                        style={{ width: `${soldPercent}%` }}
                      />
                    </div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
