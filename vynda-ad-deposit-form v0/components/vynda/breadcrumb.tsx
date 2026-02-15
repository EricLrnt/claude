"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Fil d'ariane" className="py-4">
      <ol className="flex items-center gap-1.5 text-sm">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#6B7280]" />}
            {i === items.length - 1 ? (
              <span className="font-bold text-[#2adfb2]">{item.label}</span>
            ) : (
              <Link
                href={item.href || "/"}
                className="text-[#6B7280] transition-colors duration-200 hover:text-[#0B1520]"
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
