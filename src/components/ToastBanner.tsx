"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function ToastBanner() {
  const { toastMessage } = useStore();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 18 }}
          className="no-print fixed right-4 bottom-20 left-4 z-50 mx-auto flex max-w-md items-center gap-2.5 border border-[#A98C6D]/40 bg-[#231F1D] px-5 py-3 text-xs font-medium text-white shadow-2xl sm:left-auto sm:bottom-6"
        >
          <Check className="h-4 w-4 shrink-0 text-[#DFCBB3]" />
          <span className="truncate">{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
