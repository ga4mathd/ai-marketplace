import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Package, Users, ShoppingCart, FileText, Settings } from "lucide-react";

const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Sản phẩm", icon: Package },
  { href: "/admin/orders", label: "Đơn hàng", icon: ShoppingCart },
  { href: "/admin/users", label: "Người dùng", icon: Users },
  { href: "/admin/prompts", label: "Prompts", icon: FileText },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const role = (session?.user as Record<string, unknown>)?.role;

  if (!session || role !== "admin") {
    redirect("/auth");
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Admin Topbar */}
      <header className="bg-navy text-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Settings size={20} />
          <span className="font-bold text-lg">Admin Panel</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-white/70">{session.user?.email}</span>
          <Link href="/" className="text-sm text-gold hover:text-gold-light">
            Về trang chủ
          </Link>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-60 bg-white border-r border-gray-200 min-h-[calc(100vh-52px)]">
          <nav className="p-3 space-y-1">
            {ADMIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-cream-dark hover:text-navy"
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
