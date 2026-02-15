'use client';

import { Heart, MessageSquare, Plus, User, Menu } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-[#E5E7EB] bg-white shadow-sm">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4">
        <button type="button" className="flex h-9 w-9 items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] lg:hidden" aria-label="Menu">
          <Menu className="h-5 w-5" />
        </button>

        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2adfb2]">
            <span className="text-lg font-bold text-white">V</span>
          </div>
          <span className="hidden text-xl font-bold text-[#0B1520] sm:block">Vynda</span>
          <span className="hidden text-xs font-medium text-[#6B7280] md:block">Immobilier</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          <Link href="/" className="text-sm font-medium text-[#2adfb2]">Rechercher</Link>
          <Link href="/acheter" className="text-sm font-medium text-[#6B7280] transition-colors duration-200 hover:text-[#0B1520]">Acheter</Link>
          <Link href="/louer" className="text-sm font-medium text-[#6B7280] transition-colors duration-200 hover:text-[#0B1520]">Louer</Link>
          <Link href="/estimer" className="text-sm font-medium text-[#6B7280] transition-colors duration-200 hover:text-[#0B1520]">Estimer</Link>
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" className="hidden h-9 w-9 items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] sm:flex" aria-label="Favoris">
            <Heart className="h-5 w-5" />
          </button>
          <button type="button" className="hidden h-9 w-9 items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] sm:flex" aria-label="Messages">
            <MessageSquare className="h-5 w-5" />
          </button>
          <button type="button" className="hidden items-center gap-2 rounded-full bg-[#2adfb2] px-4 py-2 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105 lg:flex">
            <Plus className="h-4 w-4" />
            Publier
          </button>
          <button type="button" className="flex h-9 w-9 items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#F3F4F6]" aria-label="Compte">
            <User className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
