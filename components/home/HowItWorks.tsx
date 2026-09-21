"use client";

import { motion } from "framer-motion";
import { Search, CreditCard, Wallet } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "浏览精选房产",
    description: "我们的专业团队从全美房产市场中严格筛选优质标的，每套房产都经过法律、财务和物理状况的三重尽调。",
    step: "01",
  },
  {
    icon: CreditCard,
    title: "选择份额，轻松购入",
    description: "$50 起投，购买房产代币即拥有对应比例的永久产权。交易流程简单透明，几分钟即可完成。",
    step: "02",
  },
  {
    icon: Wallet,
    title: "每月收取租金分红",
    description: "租金收入按持有份额自动分配到您的账户，无需管理房产。坐享被动收入，随时可交易退出。",
    step: "03",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            三步开始你的房产投资之旅
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            我们将复杂的房产投资流程简化为三个简单步骤
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              className="relative bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <span className="absolute top-6 right-6 text-6xl font-black text-gray-100 group-hover:text-vibrant-orange/10 transition-colors">
                {step.step}
              </span>
              <div className="w-14 h-14 bg-vibrant-orange/10 rounded-xl flex items-center justify-center mb-6">
                <step.icon className="h-7 w-7 text-vibrant-orange" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
