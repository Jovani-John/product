'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShoppingCart,
  Heart,
  Bell,
  Home,
  Grid,
  Info,
  Phone,
  HelpCircle,
  User,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';

export default function ProductHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(3); // عدد المنتجات في السلة (ثابت دلوقتي)

  return (
    <header className="shadow-sm sticky top-0 z-50 bg-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Logo"
              width={120}
              height={40}
              className="h-8 sm:h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 flex-1 justify-center">
            <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition">
              <Home size={18} />
              <span className="text-sm font-medium">Home</span>
            </Link>
            <Link href="/category" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition">
              <Grid size={18} />
              <span className="text-sm font-medium">Our Category</span>
            </Link>
            <Link href="/about" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition">
              <Info size={18} />
              <span className="text-sm font-medium">About Us</span>
            </Link>
            <Link href="/contact" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition">
              <Phone size={18} />
              <span className="text-sm font-medium">Contact Us</span>
            </Link>
            <Link href="/faq" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition">
              <HelpCircle size={18} />
              <span className="text-sm font-medium">FAQs</span>
            </Link>
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
            {/* Cart */}
            <button className="relative text-gray-700 hover:text-gray-900 transition hidden sm:block">
              <ShoppingCart size={20} className="sm:w-[22px] sm:h-[22px]" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
              )}
            </button>

            {/* Notifications */}
            <button className="relative text-gray-700 hover:text-gray-900 transition hidden md:block">
              <Bell size={22} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* Wishlist */}
            <button className="text-gray-700 hover:text-gray-900 transition hidden md:block">
              <Heart size={22} strokeWidth={1.5} />
            </button>

            {/* Language */}
            <button className="hidden md:flex items-center gap-1 px-2 py-1 text-gray-700 hover:text-gray-900 transition">
              <span className="text-sm font-medium">EN</span>
              <ChevronDown size={14} />
            </button>

            {/* Simple Login Link (بدون أوثنتيكيشن) */}
            <Link
              href="/login"
              className="hidden md:flex items-center gap-2 text-gray-700 hover:text-gray-900 transition"
            >
              <User size={22} strokeWidth={1.5} />
              <span className="text-sm">Login</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-gray-700 p-1"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t py-3 sm:py-4 animate-slideDown">
            <div className="space-y-1">
              <Link href="/" className="flex items-center gap-3 px-3 sm:px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>
                <Home size={18} />
                <span className="text-sm">Home</span>
              </Link>
              <Link href="/category" className="flex items-center gap-3 px-3 sm:px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>
                <Grid size={18} />
                <span className="text-sm">Our Category</span>
              </Link>
              <Link href="/about" className="flex items-center gap-3 px-3 sm:px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>
                <Info size={18} />
                <span className="text-sm">About Us</span>
              </Link>
              <Link href="/contact" className="flex items-center gap-3 px-3 sm:px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>
                <Phone size={18} />
                <span className="text-sm">Contact Us</span>
              </Link>
              <Link href="/faq" className="flex items-center gap-3 px-3 sm:px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg" onClick={() => setIsMenuOpen(false)}>
                <HelpCircle size={18} />
                <span className="text-sm">FAQs</span>
              </Link>

              {/* Cart in Mobile */}
              <div className="flex items-center gap-3 px-3 sm:px-4 py-3 border-t mt-2">
                <button className="relative flex items-center gap-2 text-gray-700">
                  <ShoppingCart size={20} />
                  <span className="text-sm">Cart</span>
                  {cartCount > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>

              {/* Simple Login in Mobile */}
              <div className="px-3 sm:px-4 py-2 border-t mt-2">
                <Link href="/login" className="flex items-center gap-2 text-gray-700" onClick={() => setIsMenuOpen(false)}>
                  <User size={18} />
                  <span className="text-sm">Login</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
