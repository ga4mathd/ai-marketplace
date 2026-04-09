import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import { Bot } from "lucide-react";

export default async function ChatbotPromptPage() {
  const products = await prisma.product.findMany({
    where: { type: "chatbot" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Bot size={28} className="text-gold" />
          <h1 className="text-2xl font-bold text-navy">Chatbot Prompt</h1>
        </div>
        <p className="text-gray-500">
          Kho chatbot tạo prompt tự động cho video AI. Tạo video chuyên nghiệp nhanh chóng.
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

      {products.length === 0 && (
        <div className="text-center py-16">
          <Bot size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Chưa có sản phẩm nào</p>
        </div>
      )}
    </div>
  );
}
