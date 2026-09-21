"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Clock, Flame, BedDouble, Bath, Maximize } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Property } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/calculator";

interface PropertyCardProps {
  property: Property;
  index: number;
  onPurchase: (property: Property) => void;
}

function useCountdown(deadline: string) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = new Date(deadline).getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadline]);

  return timeLeft;
}

export default function PropertyCard({ property, index, onPurchase }: PropertyCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const countdown = useCountdown(property.deal_deadline);

  const soldPercent = Math.round((property.sold_tokens / property.total_tokens) * 100);
  const remaining = property.total_tokens - property.sold_tokens;

  return (
    <motion.div
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 relative group"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Countdown badge */}
      <div className="absolute top-3 right-3 z-10 bg-black/70 backdrop-blur-sm text-white text-xs px-2.5 py-1.5 rounded-lg flex items-center gap-1.5">
        <Clock className="h-3 w-3" />
        <span>
          {countdown.days}天 {countdown.hours}:{String(countdown.minutes).padStart(2, "0")}:{String(countdown.seconds).padStart(2, "0")}
        </span>
      </div>

      {/* Image - clicking goes to detail page */}
      <Link href={`/property/${property.id}`}>
        <div className="relative h-52 overflow-hidden cursor-pointer">
          <Image
            src={property.image_url}
            alt={property.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          {/* APY badge on image */}
          <div className="absolute bottom-3 left-3 bg-crimson-red text-white font-bold text-lg px-3 py-1 rounded-lg flex items-center gap-1">
            <Flame className="h-4 w-4" />
            {property.apy}% APY
          </div>

          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 bg-vibrant-orange/80 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <span className="bg-white text-vibrant-orange font-bold text-lg px-8 py-3 rounded-xl">
              查看详情
            </span>
          </motion.div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        <Link href={`/property/${property.id}`}>
          <div className="flex items-start justify-between mb-1">
            <h3 className="font-bold text-gray-900 text-lg leading-tight hover:text-vibrant-orange transition-colors">
              {property.name}
            </h3>
            <span className="text-lg font-bold text-gray-900 shrink-0 ml-2">
              {formatCurrency(property.token_price)}<span className="text-xs font-normal text-gray-400">/份</span>
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-1 text-sm text-gray-500 mb-3">
          <MapPin className="h-3.5 w-3.5" />
          {property.location}
        </div>

        {/* Property specs */}
        <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
          <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" />{property.bedrooms}卧</span>
          <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" />{property.bathrooms}卫</span>
          <span className="flex items-center gap-1"><Maximize className="h-3.5 w-3.5" />{property.sqft} sqft</span>
        </div>

        {/* Progress bar */}
        <div className="mb-3">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-gray-500">募集进度</span>
            <span className="font-semibold text-crimson-red">{soldPercent}%</span>
          </div>
          <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-vibrant-orange to-crimson-red"
              initial={{ width: 0 }}
              animate={{ width: `${soldPercent}%` }}
              transition={{ duration: 1, delay: index * 0.1 }}
            />
          </div>
          <p className="text-xs text-crimson-red font-medium mt-1.5 flex items-center gap-1">
            <Flame className="h-3 w-3" />
            已售 {soldPercent}%，仅剩最后 {remaining} 份！
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {property.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-orange-50 text-vibrant-orange border-orange-100 text-xs"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Buy button - goes to detail page */}
        <Link href={`/property/${property.id}`}>
          <Button
            className="w-full bg-vibrant-orange hover:bg-vibrant-orange-dark text-white font-semibold"
          >
            购买 — {formatCurrency(property.token_price)} / 份
          </Button>
        </Link>

        <p className="text-xs text-center text-gray-400 mt-2">
          总价值 {formatCurrency(property.total_value)} · 月租金 {formatCurrency(property.monthly_rent)}
        </p>
      </div>
    </motion.div>
  );
}
