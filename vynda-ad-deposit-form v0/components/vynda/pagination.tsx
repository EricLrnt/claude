"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages: (number | "...")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <nav className="flex items-center justify-center gap-1.5 pt-8" aria-label="Pagination">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={cn(
          "flex items-center gap-1.5 rounded-lg border-2 border-[#E5E7EB] px-3 py-2 text-sm font-medium transition-colors duration-200",
          currentPage === 1
            ? "pointer-events-none opacity-50"
            : "hover:border-[#2adfb2] hover:text-[#2adfb2]"
        )}
        aria-label="Page precedente"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="hidden sm:inline">{"Pr\u00e9c\u00e9dent"}</span>
      </button>

      {getPages().map((page, i) =>
        page === "..." ? (
          <span key={`ellipsis-${i}`} className="px-2 text-sm text-[#6B7280]">
            ...
          </span>
        ) : (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={cn(
              "flex h-10 min-w-10 items-center justify-center rounded-lg text-sm font-medium transition-all duration-200",
              page === currentPage
                ? "bg-[#2adfb2] text-white shadow-md"
                : "border-2 border-[#E5E7EB] hover:border-[#2adfb2] hover:text-[#2adfb2]"
            )}
            aria-current={page === currentPage ? "page" : undefined}
            aria-label={`Page ${page}`}
          >
            {page}
          </button>
        )
      )}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={cn(
          "flex items-center gap-1.5 rounded-lg border-2 border-[#E5E7EB] px-3 py-2 text-sm font-medium transition-colors duration-200",
          currentPage === totalPages
            ? "pointer-events-none opacity-50"
            : "hover:border-[#2adfb2] hover:text-[#2adfb2]"
        )}
        aria-label="Page suivante"
      >
        <span className="hidden sm:inline">Suivant</span>
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
