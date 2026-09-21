"use client";

import { motion } from "framer-motion";
import { ArrowRight, Shield, Clock, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const benefits = [
  { icon: DollarSign, text: "$50 极低门槛起投" },
  { icon: Clock, text: "每月自动分红" },
  { icon: Shield, text: "智能合约保障" },
];

export default function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-5xl font-bold mb-6">
            不要让你的现金
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-vibrant-orange to-crimson-red">
              {" "}继续贬值
            </span>
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            通货膨胀每年侵蚀你 3-5% 的购买力。优质房产是对抗通胀最可靠的方式，
            而现在你只需 $50 就能开始。
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 mb-10">
            {benefits.map((b) => (
              <div key={b.text} className="flex items-center gap-2 text-gray-300">
                <b.icon className="h-5 w-5 text-vibrant-orange" />
                <span className="text-sm">{b.text}</span>
              </div>
            ))}
          </div>

          <Link href="/marketplace">
            <Button
              size="lg"
              className="bg-vibrant-orange hover:bg-vibrant-orange-dark text-white px-10 py-6 text-lg font-semibold rounded-xl shadow-lg shadow-vibrant-orange/30"
            >
              立即开始投资
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
