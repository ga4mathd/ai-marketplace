import { prisma } from "@/lib/prisma";
import { Package, Users, ShoppingCart, DollarSign } from "lucide-react";

export default async function AdminDashboard() {
  const [productCount, userCount, orderCount, orders] = await Promise.all([
    prisma.product.count(),
    prisma.user.count(),
    prisma.order.count(),
    prisma.order.findMany({ select: { total: true } }),
  ]);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  const stats = [
    { label: "Sản phẩm", value: productCount, icon: Package, color: "text-navy" },
    { label: "Người dùng", value: userCount, icon: Users, color: "text-gold" },
    { label: "Đơn hàng", value: orderCount, icon: ShoppingCart, color: "text-success" },
    {
      label: "Doanh thu",
      value: new Intl.NumberFormat("vi-VN").format(totalRevenue) + "đ",
      icon: DollarSign,
      color: "text-danger",
    },
  ];

  const recentOrders = await prisma.order.findMany({
    take: 10,
    orderBy: { createdAt: "desc" },
    include: { user: true, items: { include: { product: true } } },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
              </div>
              <stat.icon size={28} className={stat.color} />
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-bold text-navy mb-4">Đơn hàng gần đây</h2>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-cream-dark">
            <tr>
              <th className="text-left p-4 font-semibold text-gray-600">Khách hàng</th>
              <th className="text-left p-4 font-semibold text-gray-600">Sản phẩm</th>
              <th className="text-left p-4 font-semibold text-gray-600">Tổng</th>
              <th className="text-left p-4 font-semibold text-gray-600">Trạng thái</th>
              <th className="text-left p-4 font-semibold text-gray-600">Ngày</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id} className="border-t border-gray-100">
                <td className="p-4">{order.user.name || order.user.email}</td>
                <td className="p-4">
                  {order.items.map((i) => i.product.name).join(", ")}
                </td>
                <td className="p-4 font-medium">
                  {new Intl.NumberFormat("vi-VN").format(order.total)}đ
                </td>
                <td className="p-4">
                  <span
                    className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                      order.status === "paid"
                        ? "bg-success/10 text-success"
                        : order.status === "pending"
                          ? "bg-warning/10 text-warning"
                          : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {order.status === "pending" ? "Chờ xử lý" : order.status === "paid" ? "Đã thanh toán" : order.status}
                  </span>
                </td>
                <td className="p-4 text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString("vi-VN")}
                </td>
              </tr>
            ))}
            {recentOrders.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-400">
                  Chưa có đơn hàng nào
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
