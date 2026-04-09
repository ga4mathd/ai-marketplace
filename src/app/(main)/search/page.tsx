"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import ProductCard from "@/components/ProductCard";
import { Search } from "lucide-react";

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  salePrice: number | null;
  type: string;
  images: string;
  isPremium: boolean;
  isNew: boolean;
  soldCount: number;
  version: string;
}

function SearchResults() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (q) {
      setLoading(true);
      fetch(`/api/search?q=${encodeURIComponent(q)}`)
        .then((r) => r.json())
        .then(setProducts)
        .catch(() => {})
        .finally(() => setLoading(false));
    } else {
      setProducts([]);
      setLoading(false);
    }
  }, [q]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-pulse text-gray-400">Đang tìm kiếm...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy mb-2">
          Kết quả tìm kiếm: &quot;{q}&quot;
        </h1>
        <p className="text-gray-500">
          {products.length > 0
            ? `Tìm thấy ${products.length} sản phẩm`
            : "Không tìm thấy sản phẩm nào"}
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p) => {
            const images = JSON.parse(p.images || "[]") as string[];
            return (
              <ProductCard
                key={p.id}
                slug={p.slug}
                name={p.name}
                price={p.price}
                salePrice={p.salePrice}
                type={p.type}
                version={p.version}
                image={images[0]}
                isPremium={p.isPremium}
                isNew={p.isNew}
                soldCount={p.soldCount}
              />
            );
          })}
        </div>
      ) : (
        <div className="card p-12 text-center">
          <Search size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg mb-2">Không tìm thấy kết quả</p>
          <p className="text-gray-400 text-sm">
            Thử tìm kiếm với từ khóa khác
          </p>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-20">
          <div className="animate-pulse text-gray-400">Đang tải...</div>
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
