"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, ChevronUp, ChevronDown, TrendingUp, DollarSign, Calendar } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { calculateROI, formatCurrency } from "@/lib/calculator";

export default function ROICalculator() {
  const [isOpen, setIsOpen] = useState(false);
  const [investment, setInvestment] = useState(1000);
  const [years, setYears] = useState(10);
  const avgApy = 11.8;

  const roi = calculateROI(investment, avgApy, years);

  return (
    <div id="roi-calculator" className="fixed bottom-4 right-4 z-40 w-80">
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex items-center gap-2 bg-vibrant-orange text-white px-4 py-2.5 rounded-xl shadow-lg shadow-vibrant-orange/30 hover:shadow-vibrant-orange/50 transition-all font-medium text-sm"
        style={{ animation: isOpen ? "none" : "pulse-glow 2s infinite" }}
      >
        <Calculator className="h-4 w-4" />
        收益计算器
        {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-vibrant-orange to-crimson-red p-4 text-white">
              <h3 className="font-bold text-lg">投资回报计算器</h3>
              <p className="text-white/80 text-xs mt-0.5">基于平均 {avgApy}% 年化收益 · 月复利</p>
            </div>

            <div className="p-4 space-y-5">
              {/* Investment slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-gray-700">投资金额</label>
                  <span className="text-lg font-bold text-vibrant-orange">
                    {formatCurrency(investment)}
                  </span>
                </div>
                <Slider
                  value={[investment]}
                  onValueChange={(v) => setInvestment(Array.isArray(v) ? v[0] : v)}
                  min={50}
                  max={50000}
                  step={50}
                  className="[&_[role=slider]]:bg-vibrant-orange [&_[role=slider]]:border-vibrant-orange [&_.range]:bg-vibrant-orange"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>$50</span>
                  <span>$50,000</span>
                </div>
              </div>

              {/* Years slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-gray-700">投资年限</label>
                  <span className="text-lg font-bold text-vibrant-orange">{years} 年</span>
                </div>
                <Slider
                  value={[years]}
                  onValueChange={(v) => setYears(Array.isArray(v) ? v[0] : v)}
                  min={1}
                  max={30}
                  step={1}
                  className="[&_[role=slider]]:bg-vibrant-orange [&_[role=slider]]:border-vibrant-orange [&_.range]:bg-vibrant-orange"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>1年</span>
                  <span>30年</span>
                </div>
              </div>

              {/* Results */}
              <div className="bg-gray-50 rounded-xl p-3 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign className="h-4 w-4 text-green-500" />
                    每月被动收入
                  </div>
                  <motion.span
                    key={roi.monthlyIncome}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-bold text-green-600"
                  >
                    {formatCurrency(roi.monthlyIncome)}
                  </motion.span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4 text-blue-500" />
                    年租金收入
                  </div>
                  <motion.span
                    key={roi.yearlyIncome}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-bold text-blue-600"
                  >
                    {formatCurrency(roi.yearlyIncome)}
                  </motion.span>
                </div>

                <div className="border-t border-gray-200 pt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <TrendingUp className="h-4 w-4 text-vibrant-orange" />
                    {years}年后资产总值
                  </div>
                  <motion.span
                    key={roi.totalValueAfterYears}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="font-bold text-lg text-vibrant-orange"
                  >
                    {formatCurrency(roi.totalValueAfterYears)}
                  </motion.span>
                </div>

                <div className="text-right">
                  <span className="text-xs text-gray-400">
                    总收益: {formatCurrency(roi.totalReturn)} ({roi.totalReturnPercent}%)
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
