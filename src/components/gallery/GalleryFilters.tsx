"use client";

import { motion } from "framer-motion";
import { ease } from "@/components/ui/Motion";
import { categories } from "@/data/portfolio";
import type { CategorySlug } from "@/types/gallery";

type Filter = CategorySlug | "all";

export function GalleryFilters({
  available,
  value,
  onChange,
}: {
  /** Occasions that have photos. The others are left out until the studio adds some. */
  available: Set<CategorySlug>;
  value: Filter;
  onChange: (filter: Filter) => void;
}) {
  const options: { slug: Filter; title: string }[] = [
    { slug: "all", title: "All" },
    ...categories.filter(({ slug }) => available.has(slug)),
  ];
  return (
    <div role="group" aria-label="Filter photographs" className="flex flex-wrap gap-2.5">
      {options.map(({ slug, title }) => (
        <button
          key={slug}
          type="button"
          aria-pressed={value === slug}
          onClick={() => onChange(slug)}
          className={`relative min-h-11 border px-5 text-sm transition-colors duration-300 ${
            value === slug ? "border-white text-ink" : "border-line-strong hover:border-white"
          }`}
        >
          {value === slug && (
            <motion.span
              layoutId="gallery-filter"
              transition={{ duration: 0.4, ease }}
              className="absolute inset-0 bg-white"
            />
          )}
          <span className="relative">{title}</span>
        </button>
      ))}
    </div>
  );
}
