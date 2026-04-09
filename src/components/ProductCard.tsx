import Link from "next/link";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  slug: string;
  name: string;
  price: number;
  salePrice?: number | null;
  type: string;
  version: string;
  image?: string;
  isPremium: boolean;
  isNew: boolean;
  soldCount: number;
  description?: string;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("vi-VN").format(price) + "đ";
}

function getDiscount(price: number, salePrice: number) {
  return Math.round(((price - salePrice) / price) * 100);
}

export default function ProductCard({
  slug,
  name,
  price,
  salePrice,
  type,
  version,
  image,
  isPremium,
  isNew,
  soldCount,
  description,
}: ProductCardProps) {
  const href =
    type === "ai-tool" ? `/ai-tools/${slug}` : `/chatbotprompt/${slug}`;

  return (
    <Link href={href} className="card group block overflow-hidden">
      {/* Image - tall portrait */}
      <div className="relative aspect-[3/4] bg-cream-dark overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy/5 to-navy/15">
            <ShoppingCart size={36} className="text-navy/30" />
          </div>
        )}

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {isPremium && <span className="badge badge-premium text-xs">Premium</span>}
          {isNew && <span className="badge badge-new text-xs">Mới</span>}
          {salePrice && (
            <span className="badge badge-sale text-xs">
              -{getDiscount(price, salePrice)}%
            </span>
          )}
        </div>

        {/* Top right: type + version */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <span className="bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-700 px-2 py-0.5 rounded-full">
            {type === "chatbot" ? "Chatbot AI" : type === "ai-tool" ? "Công cụ" : "Prompt"}
          </span>
          <span className="bg-white/90 backdrop-blur-sm text-xs text-gray-500 px-2 py-0.5 rounded-full">
            {version}
          </span>
        </div>

        {/* Bottom gradient overlay with info */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pt-16 pb-4 px-4">
          <h3 className="font-semibold text-white text-sm leading-snug line-clamp-2 mb-1">
            {name}
          </h3>
          {description && (
            <p className="text-white/60 text-xs line-clamp-2 mb-2">
              {description}
            </p>
          )}
          <div className="flex items-center justify-between">
            <div>
              {salePrice ? (
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold text-white">
                    {formatPrice(salePrice)}
                  </span>
                  <span className="text-xs text-white/50 line-through">
                    {formatPrice(price)}
                  </span>
                </div>
              ) : (
                <span className="text-base font-bold text-white">
                  {formatPrice(price)}
                </span>
              )}
            </div>
            <span className="text-xs text-white/50">{soldCount} đã bán</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
