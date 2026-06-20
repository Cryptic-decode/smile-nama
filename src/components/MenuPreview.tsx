"use client";

import type { MenuItem } from "@/lib/constants";
import { MenuItemCard } from "./MenuItemCard";

type Props = {
  items: readonly MenuItem[];
};

export function MenuPreview({ items }: Props) {
  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <MenuItemCard key={item.id} item={item} index={index} />
      ))}
    </div>
  );
}
