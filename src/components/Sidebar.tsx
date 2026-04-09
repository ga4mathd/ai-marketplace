"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Bot,
  Wrench,
  FileText,
  CreditCard,
  Users,
  X,
  Star,
  Search,
  MessageSquare,
  Info,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Trang chủ", icon: Home },
  { href: "/chatbotprompt", label: "Chatbot Prompt", icon: Bot },
  { href: "/ai-tools", label: "Công cụ AI", icon: Wrench },
  { href: "/reviews", label: "Review AI", icon: Search },
  { href: "/prompts", label: "Prompt miễn phí", icon: FileText },
  { href: "/custom-gem", label: "Custom Chatbot", icon: MessageSquare },
  { href: "/pricing", label: "Bảng giá", icon: CreditCard },
  { href: "/about", label: "Giới thiệu", icon: Info },
  { href: "/creators", label: "Cộng tác viên", icon: Users },
];

export default function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay on mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:z-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile close */}
        <div className="flex items-center justify-between p-4 lg:hidden border-b border-gray-100">
          <span className="font-bold text-navy text-lg">Menu</span>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-cream-dark">
            <X size={20} />
          </button>
        </div>

        {/* Logo area on desktop */}
        <div className="hidden lg:block p-6 pb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Khám phá
          </p>
        </div>

        {/* Nav items */}
        <nav className="px-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  isActive
                    ? "bg-navy text-white shadow-md"
                    : "text-gray-600 hover:bg-cream-dark hover:text-navy"
                }`}
              >
                <Icon size={20} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Premium CTA */}
        <div className="mx-4 mt-8 p-4 bg-gradient-to-br from-navy to-navy-light rounded-2xl text-white">
          <Star size={24} className="text-gold mb-2" />
          <h3 className="font-bold text-base mb-1">Premium</h3>
          <p className="text-sm text-white/80 mb-3">
            Mở khóa toàn bộ chatbot prompt
          </p>
          <Link
            href="/pricing"
            className="block text-center py-2 bg-gold hover:bg-gold-dark rounded-xl text-sm font-semibold"
          >
            Xem ngay
          </Link>
        </div>
      </aside>
    </>
  );
}
