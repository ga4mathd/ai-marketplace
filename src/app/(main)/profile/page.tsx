"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { User, Package, Clock, CheckCircle } from "lucide-react";

interface Order {
  id: string;
  total: number;
  status: string;
  createdAt: string;
  items: { product: { name: string }; price: number; quantity: number }[];
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("vi-VN").format(price) + "đ";
}

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth");
    }
    if (status === "authenticated") {
      fetch("/api/orders")
        .then((r) => r.json())
        .then(setOrders)
        .catch(() => {});
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-pulse text-gray-400">Đang tải...</div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Profile Card */}
      <div className="card p-6 mb-6 flex items-center gap-5">
        <div className="w-16 h-16 bg-gold rounded-2xl flex items-center justify-center">
          <User size={28} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-navy">{session.user?.name || "User"}</h1>
          <p className="text-gray-500 text-sm">{session.user?.email}</p>
        </div>
      </div>

      {/* Orders */}
      <h2 className="text-xl font-bold text-navy mb-4 flex items-center gap-2">
        <Package size={22} />
        Đơn hàng của bạn
      </h2>

      {orders.length === 0 ? (
        <div className="card p-10 text-center">
          <Package size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">Chưa có đơn hàng nào</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {order.status === "paid" || order.status === "delivered" ? (
                    <CheckCircle size={18} className="text-success" />
                  ) : (
                    <Clock size={18} className="text-warning" />
                  )}
                  <span className="text-sm font-medium capitalize">
                    {order.status === "pending"
                      ? "Chờ xử lý"
                      : order.status === "paid"
                        ? "Đã thanh toán"
                        : order.status === "delivered"
                          ? "Đã giao"
                          : order.status}
                  </span>
                </div>
                <span className="text-xs text-gray-400">
                  {new Date(order.createdAt).toLocaleDateString("vi-VN")}
                </span>
              </div>
              {order.items.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-2 border-t border-gray-100"
                >
                  <span className="text-sm text-gray-700">{item.product.name}</span>
                  <span className="text-sm font-medium text-navy">
                    {formatPrice(item.price)}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between pt-3 border-t border-gray-200 mt-2">
                <span className="font-semibold text-gray-700">Tổng</span>
                <span className="font-bold text-navy text-lg">
                  {formatPrice(order.total)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
