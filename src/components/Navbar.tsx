"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  Menu,
  ShoppingCart,
  User,
  LogOut,
  Search,
  ChevronDown,
} from "lucide-react";

export default function Navbar({
  onToggleSidebar,
}: {
  onToggleSidebar: () => void;
}) {
  const { data: session } = useSession();
  const router = useRouter();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 max-w-[1400px] mx-auto">
        {/* Left: hamburger + logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-lg hover:bg-cream-dark"
          >
            <Menu size={24} className="text-navy" />
          </button>
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-navy rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-xl font-bold text-navy hidden sm:block">
              Marketplace
            </span>
          </Link>
        </div>

        {/* Center: search */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-lg mx-8">
          <div className="relative w-full">
            <Search
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-cream rounded-xl border border-gray-200 focus:outline-none focus:border-gold text-base"
            />
          </div>
        </form>

        {/* Right: cart + user */}
        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            className="p-2.5 rounded-xl hover:bg-cream-dark relative"
          >
            <ShoppingCart size={22} className="text-navy" />
          </Link>

          {session?.user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-2 rounded-xl hover:bg-cream-dark"
              >
                <div className="w-9 h-9 bg-gold rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">
                    {session.user.name?.[0]?.toUpperCase() || "U"}
                  </span>
                </div>
                <ChevronDown size={16} className="text-gray-500 hidden sm:block" />
              </button>
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="font-semibold text-sm text-gray-800">
                      {session.user.name}
                    </p>
                    <p className="text-xs text-gray-500">{session.user.email}</p>
                  </div>
                  <Link
                    href="/profile"
                    className="flex items-center gap-2 px-4 py-2.5 hover:bg-cream text-sm"
                    onClick={() => setShowUserMenu(false)}
                  >
                    <User size={16} />
                    Tài khoản
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="flex items-center gap-2 px-4 py-2.5 hover:bg-cream text-sm w-full text-left text-danger"
                  >
                    <LogOut size={16} />
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/auth" className="btn btn-primary text-sm py-2 px-5">
              Đăng nhập
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
