import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Edit } from "lucide-react";
import DeleteProductButton from "@/components/admin/DeleteProductButton";

function formatPrice(price: number) {
  return new Intl.NumberFormat("vi-VN").format(price) + "đ";
}

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true, creator: true },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-navy">Quản lý sản phẩm</h1>
        <Link href="/admin/products/new" className="btn btn-primary text-sm">
          <Plus size={16} />
          Thêm sản phẩm
        </Link>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-cream-dark">
            <tr>
              <th className="text-left p-4 font-semibold text-gray-600">Ten</th>
              <th className="text-left p-4 font-semibold text-gray-600">Loại</th>
              <th className="text-left p-4 font-semibold text-gray-600">Gia</th>
              <th className="text-left p-4 font-semibold text-gray-600">Đã bán</th>
              <th className="text-left p-4 font-semibold text-gray-600">Tags</th>
              <th className="text-left p-4 font-semibold text-gray-600">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-gray-100">
                <td className="p-4 font-medium max-w-xs truncate">{p.name}</td>
                <td className="p-4">
                  <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">
                    {p.type}
                  </span>
                </td>
                <td className="p-4">
                  {p.salePrice ? (
                    <div>
                      <span className="font-medium">{formatPrice(p.salePrice)}</span>
                      <span className="text-xs text-gray-400 line-through ml-1">
                        {formatPrice(p.price)}
                      </span>
                    </div>
                  ) : (
                    formatPrice(p.price)
                  )}
                </td>
                <td className="p-4">{p.soldCount}</td>
                <td className="p-4">
                  <div className="flex gap-1">
                    {p.isPremium && (
                      <span className="text-xs bg-gold/10 text-gold px-1.5 rounded">
                        Premium
                      </span>
                    )}
                    {p.isNew && (
                      <span className="text-xs bg-success/10 text-success px-1.5 rounded">
                        New
                      </span>
                    )}
                    {p.isFeatured && (
                      <span className="text-xs bg-navy/10 text-navy px-1.5 rounded">
                        Featured
                      </span>
                    )}
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/products/${p.id}`}
                      className="p-1.5 rounded-lg hover:bg-cream-dark text-navy"
                    >
                      <Edit size={16} />
                    </Link>
                    <DeleteProductButton productId={p.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
