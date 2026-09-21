"use client";

import { motion } from "framer-motion";
import { DollarSign, Users, TrendingUp, Building } from "lucide-react";

const stats = [
  { icon: DollarSign, value: "$12,450,000", label: "累计资产管理规模", color: "text-vibrant-orange" },
  { icon: Users, value: "2,583", label: "全球注册投资者", color: "text-blue-500" },
  { icon: TrendingUp, value: "11.8%", label: "平均年化收益率", color: "text-green-500" },
  { icon: Building, value: "24", label: "在线房产项目", color: "text-purple-500" },
];

export default function StatsBar() {
  return (
    <section className="py-16 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <stat.icon className={`h-8 w-8 mx-auto mb-3 ${stat.color}`} />
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
