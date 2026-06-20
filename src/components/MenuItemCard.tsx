"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { MenuItem } from "@/lib/constants";
import { getMenuItemImage } from "@/lib/images";
import { useOrder } from "@/contexts/OrderContext";

type Props = {
  item: MenuItem;
  index?: number;
};

export function MenuItemCard({ item, index = 0 }: Props) {
  const { addItem } = useOrder();
  const [imgError, setImgError] = useState(false);
  const imgSrc = getMenuItemImage(item.category, item.id);

  function formatPrice(price: number) {
    return `₦${price.toLocaleString()}`;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#141414] transition-all hover:border-white/10 hover:bg-[#1A1A1A]"
    >
      {/* Image */}
      <div className="relative h-44 w-full overflow-hidden sm:h-52">
        {!imgError ? (
          <Image
            src={imgSrc}
            alt={item.name}
            fill
            className="object-cover transition-all duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#1A1A1A]" />
        )}
        {/* Gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Popular badge */}
        {item.popular && (
          <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#0A0A0A] uppercase shadow-sm">
            Popular
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        <h3 className="heading-font text-base font-bold text-white sm:text-lg">
          {item.name}
        </h3>

        <p className="mt-1 text-xs leading-relaxed text-white/40 sm:text-sm">
          {item.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="heading-font text-lg font-bold text-[#D44A26] sm:text-xl">
            {formatPrice(item.price)}
          </span>

          <button
            type="button"
            onClick={() => addItem(item)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#D44A26] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#D44A26]/90 hover:shadow-md active:scale-95 sm:text-sm"
          >
            <Plus className="h-3.5 w-3.5" />
            Add to Order
          </button>
        </div>
      </div>
    </motion.div>
  );
}
