import { prisma } from "@/lib/prisma";

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { orders: true, products: true } } },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy mb-6">Quản lý người dùng</h1>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-cream-dark">
            <tr>
              <th className="text-left p-4 font-semibold text-gray-600">Ten</th>
              <th className="text-left p-4 font-semibold text-gray-600">Email</th>
              <th className="text-left p-4 font-semibold text-gray-600">Vai trò</th>
              <th className="text-left p-4 font-semibold text-gray-600">Đơn hàng</th>
              <th className="text-left p-4 font-semibold text-gray-600">Sản phẩm</th>
              <th className="text-left p-4 font-semibold text-gray-600">Ngày tạo</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t border-gray-100">
                <td className="p-4 font-medium">{user.name || "-"}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">
                  <span
                    className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                      user.role === "admin"
                        ? "bg-danger/10 text-danger"
                        : user.role === "creator"
                          ? "bg-gold/10 text-gold-dark"
                          : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>
                <td className="p-4">{user._count.orders}</td>
                <td className="p-4">{user._count.products}</td>
                <td className="p-4 text-gray-500">
                  {new Date(user.createdAt).toLocaleDateString("vi-VN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
