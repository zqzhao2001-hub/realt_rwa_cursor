"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle, Lock, Shield } from "lucide-react";
import type { Property } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/calculator";

interface PurchaseModalProps {
  property: Property | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function PurchaseModal({
  property,
  open,
  onOpenChange,
}: PurchaseModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [step, setStep] = useState<"confirm" | "success">("confirm");

  if (!property) return null;

  const totalCost = quantity * property.token_price;
  const ownershipPercent = ((quantity / property.total_tokens) * 100).toFixed(4);
  const monthlyIncome = (
    (quantity / property.total_tokens) *
    property.monthly_rent
  ).toFixed(2);

  const handlePurchase = () => {
    setStep("success");
    setTimeout(() => {
      setStep("confirm");
      onOpenChange(false);
      setQuantity(1);
    }, 3000);
  };

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      setStep("confirm");
      setQuantity(1);
    }
    onOpenChange(isOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <AnimatePresence mode="wait">
          {step === "confirm" ? (
            <motion.div
              key="confirm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DialogHeader>
                <DialogTitle className="text-xl">确认购买</DialogTitle>
              </DialogHeader>

              <div className="mt-4 space-y-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="font-semibold text-gray-900">{property.name}</p>
                  <p className="text-sm text-gray-500">{property.location}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    购买份数
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-lg font-bold transition-colors"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                      }
                      className="w-20 text-center border rounded-lg py-2 text-lg font-semibold"
                      min={1}
                    />
                    <button
                      className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-lg font-bold transition-colors"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      +
                    </button>
                    <span className="text-sm text-gray-500">
                      × {formatCurrency(property.token_price)} / 份
                    </span>
                  </div>
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">总投资额</span>
                    <span className="font-bold text-lg">
                      {formatCurrency(totalCost)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">获得产权比例</span>
                    <span className="font-semibold text-vibrant-orange">
                      {ownershipPercent}%
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">预计月租金收入</span>
                    <span className="font-semibold text-green-600">
                      ${monthlyIncome}
                    </span>
                  </div>
                </div>

                <div className="bg-orange-50 border border-orange-100 rounded-xl p-3 text-sm text-orange-800 flex items-start gap-2">
                  <Lock className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>
                    您正在锁定该房产 <strong>{ownershipPercent}%</strong> 的永久所有权。
                    购买后将按月获得对应比例的租金分红。
                  </span>
                </div>

                <Button
                  className="w-full bg-vibrant-orange hover:bg-vibrant-orange-dark text-white py-6 text-lg font-semibold"
                  onClick={handlePurchase}
                >
                  确认购买 {formatCurrency(totalCost)}
                </Button>

                <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400">
                  <Shield className="h-3.5 w-3.5" />
                  <span>交易由智能合约保障，资金安全可靠</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.1 }}
              >
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
              </motion.div>
              <h3 className="text-xl font-bold mt-4 mb-2">购买成功！</h3>
              <p className="text-gray-500">
                您已成功获得 {property.name} {ownershipPercent}% 的产权份额
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
