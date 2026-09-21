"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { generateActivityMessage } from "@/lib/mock-data";

interface Activity {
  id: number;
  name: string;
  property: string;
  location: string;
  amount: number;
}

export default function LiveActivityFeed() {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showActivity = () => {
      const msg = generateActivityMessage();
      setActivity({ ...msg, id: Date.now() });
      setVisible(true);

      setTimeout(() => setVisible(false), 4000);
    };

    showActivity();
    const interval = setInterval(showActivity, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-xs">
      <AnimatePresence>
        {visible && activity && (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -100, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="bg-white rounded-xl shadow-lg border border-gray-100 p-3.5 flex items-start gap-3"
          >
            <div className="w-9 h-9 bg-green-50 rounded-full flex items-center justify-center shrink-0">
              <ShoppingCart className="h-4 w-4 text-green-600" />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-gray-900 leading-snug">
                <span className="font-mono text-xs text-vibrant-orange font-medium">
                  {activity.name}
                </span>{" "}
                刚刚认购了{" "}
                <span className="font-semibold">{activity.amount} 份</span>
              </p>
              <p className="text-xs text-gray-500 mt-0.5 truncate">
                {activity.property} · {activity.location}
              </p>
              <p className="text-xs text-gray-300 mt-1">刚刚</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
