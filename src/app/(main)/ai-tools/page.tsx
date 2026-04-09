import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import { Wrench } from "lucide-react";

export default async function AIToolsPage() {
  const products = await prisma.product.findMany({
    where: { type: "ai-tool" },
    orderBy: { soldCount: "desc" },
  });

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Wrench size={28} className="text-gold" />
          <h1 className="text-2xl font-bold text-navy">Công cụ AI</h1>
        </div>
        <p className="text-gray-500">
          Tài khoản công cụ AI chính hãng: ChatGPT Plus, VEO3, Capcut Pro, Gemini...
        </p>
      </div>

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
              description={p.description}
            />
          );
        })}
      </div>
    </div>
  );
}
