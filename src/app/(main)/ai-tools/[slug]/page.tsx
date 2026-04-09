import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Star, User } from "lucide-react";
import AddToCartButton from "@/components/AddToCartButton";

function formatPrice(price: number) {
  return new Intl.NumberFormat("vi-VN").format(price) + "đ";
}

export default async function AIToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { creator: true },
  });

  if (!product) notFound();

  return (
    <div>
      <Link
        href="/ai-tools"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-navy mb-6 text-sm"
      >
        <ArrowLeft size={16} />
        Quay lại Công cụ AI
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <div className="card overflow-hidden">
            <div className="aspect-video bg-cream-dark flex items-center justify-center">
              <ShoppingCart size={48} className="text-gray-300" />
            </div>
          </div>
          <div className="card p-6 mt-6">
            <h2 className="font-bold text-lg text-navy mb-4">Mô tả</h2>
            <div className="text-gray-600 leading-relaxed whitespace-pre-line">
              {product.description}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="card p-6 sticky top-20">
            <span className="text-xs font-medium text-navy bg-navy/10 px-2.5 py-1 rounded-full">
              Công cụ AI
            </span>
            <h1 className="text-xl font-bold text-gray-800 mt-4 mb-4">
              {product.name}
            </h1>
            <div className="mb-6">
              <p className="text-sm text-gray-500 mb-1">Giá</p>
              <span className="text-3xl font-bold text-navy">
                {formatPrice(product.salePrice || product.price)}
              </span>
            </div>
            <AddToCartButton
              productId={product.id}
              price={product.salePrice || product.price}
            />
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-2 text-gray-500">
                <Star size={16} />
                <span>{product.soldCount} đã bán</span>
              </div>
              {product.stock && (
                <div className="text-gray-500">
                  Còn {product.stock} tài khoản
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
