import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Star, User, Play, Lock } from "lucide-react";
import AddToCartButton from "@/components/AddToCartButton";

function formatPrice(price: number) {
  return new Intl.NumberFormat("vi-VN").format(price) + "đ";
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { creator: true, category: true },
  });

  if (!product) notFound();

  const images = JSON.parse(product.images || "[]") as string[];
  const discount = product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;

  return (
    <div>
      <Link
        href="/chatbotprompt"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-navy mb-6 text-sm"
      >
        <ArrowLeft size={16} />
        Quay lại Chatbot Prompt
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left: Images */}
        <div className="lg:col-span-3">
          <div className="card overflow-hidden">
            <div className="aspect-[3/4] bg-cream-dark flex items-center justify-center">
              {images[0] ? (
                <img
                  src={images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center">
                  <ShoppingCart size={48} className="text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">Hình ảnh sản phẩm</p>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="card p-6 mt-6">
            <h2 className="font-bold text-lg text-navy mb-4">Mô tả sản phẩm</h2>
            <div className="text-gray-600 leading-relaxed whitespace-pre-line">
              {product.description}
            </div>
          </div>

          {/* Video Demo */}
          <div className="card p-6 mt-4">
            <h2 className="font-bold text-lg text-navy mb-4">Video demo</h2>
            {product.videoDemo ? (
              <div className="aspect-video bg-gray-900 rounded-xl flex items-center justify-center">
                <Play size={48} className="text-white/80" />
              </div>
            ) : (
              <p className="text-gray-400 text-sm">
                Xem video demo để hiểu rõ hơn về sản phẩm này
              </p>
            )}
          </div>

          {/* Video Guide (locked) */}
          <div className="card p-6 mt-4">
            <h2 className="font-bold text-lg text-navy mb-4">Video hướng dẫn</h2>
            <div className="bg-cream-dark rounded-xl p-8 text-center">
              <Lock size={32} className="text-gray-400 mx-auto mb-3" />
              <p className="font-medium text-gray-600 mb-1">Video bị khóa</p>
              <p className="text-gray-400 text-sm">
                Mua sản phẩm để mở khóa video hướng dẫn
              </p>
            </div>
          </div>
        </div>

        {/* Right: Purchase Info */}
        <div className="lg:col-span-2">
          <div className="card p-6 sticky top-20">
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs font-medium text-gold bg-gold/10 px-2.5 py-1 rounded-full">
                Chatbot AI
              </span>
              {product.isPremium && (
                <span className="badge badge-premium text-xs">Premium</span>
              )}
              {product.isNew && (
                <span className="badge badge-new text-xs">Mới</span>
              )}
            </div>

            <h1 className="text-xl font-bold text-gray-800 leading-snug mb-4">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mb-6">
              <p className="text-sm text-gray-500 mb-1">Giá</p>
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-navy">
                  {formatPrice(product.salePrice || product.price)}
                </span>
                {product.salePrice && (
                  <>
                    <span className="text-lg text-gray-400 line-through">
                      {formatPrice(product.price)}
                    </span>
                    <span className="badge badge-sale text-xs">-{discount}%</span>
                  </>
                )}
              </div>
            </div>

            {/* Buy buttons */}
            <AddToCartButton
              productId={product.id}
              price={product.salePrice || product.price}
            />

            {/* Info */}
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-2 text-gray-500">
                <User size={16} />
                <span>
                  Người tạo: <strong>{product.creator.name}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <Star size={16} />
                <span>{product.soldCount} đã bán</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <span>Phiên bản: {product.version}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
