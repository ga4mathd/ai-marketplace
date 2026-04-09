import { prisma } from "@/lib/prisma";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: true, items: { include: { product: true } } },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy mb-6">Quản lý đơn hàng</h1>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-cream-dark">
            <tr>
              <th className="text-left p-4 font-semibold text-gray-600">ID</th>
              <th className="text-left p-4 font-semibold text-gray-600">Khách hàng</th>
              <th className="text-left p-4 font-semibold text-gray-600">Sản phẩm</th>
              <th className="text-left p-4 font-semibold text-gray-600">Tổng</th>
              <th className="text-left p-4 font-semibold text-gray-600">Trạng thái</th>
              <th className="text-left p-4 font-semibold text-gray-600">Ngày</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-gray-100">
                <td className="p-4 text-xs text-gray-400 font-mono">
                  {order.id.slice(0, 8)}
                </td>
                <td className="p-4">{order.user.name || order.user.email}</td>
                <td className="p-4 max-w-xs truncate">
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
                    {order.status === "pending" ? "Chờ xử lý" : order.status}
                  </span>
                </td>
                <td className="p-4 text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString("vi-VN")}
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-400">
                  Chưa có đơn hàng
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
