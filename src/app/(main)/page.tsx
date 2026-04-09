import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import { ArrowRight, Zap, Clock, Copy, Star } from "lucide-react";

export default async function HomePage() {
  const featuredProducts = await prisma.product.findMany({
    where: { isFeatured: true },
    take: 8,
    orderBy: { createdAt: "desc" },
  });

  const newProducts = await prisma.product.findMany({
    where: { isNew: true },
    take: 4,
    orderBy: { createdAt: "desc" },
  });

  const freePrompts = await prisma.freePrompt.findMany({
    take: 4,
    orderBy: { copyCount: "desc" },
  });

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-navy via-navy-light to-navy rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            Công cụ AI hỗ trợ làm video bán hàng tốt nhất
          </h1>
          <p className="text-lg text-white/80 mb-6 leading-relaxed">
            Tạo tài khoản và dùng thử ngay công cụ AI tạo video marketing
            chuyên nghiệp, nhanh chóng.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/chatbotprompt" className="btn btn-gold text-base">
              Khám phá ngay
              <ArrowRight size={18} />
            </Link>
            <Link href="/pricing" className="btn btn-outline border-white/40 text-white hover:bg-white/10 text-base">
              Xem bảng giá
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Star, label: "Chatbot Prompt", value: "50+" },
          { icon: Zap, label: "Công cụ AI", value: "20+" },
          { icon: Copy, label: "Prompt miễn phí", value: "100+" },
          { icon: Clock, label: "Hỗ trợ", value: "24/7" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="card p-5 text-center"
          >
            <stat.icon size={28} className="text-gold mx-auto mb-2" />
            <div className="text-2xl font-bold text-navy">{stat.value}</div>
            <div className="text-sm text-gray-500">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Featured Products / Flash Sale */}
      {featuredProducts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-navy">Sản phẩm nổi bật</h2>
              <p className="text-gray-500 text-sm mt-1">
                Những chatbot và công cụ được yêu thích nhất
              </p>
            </div>
            <Link
              href="/chatbotprompt"
              className="text-navy font-medium flex items-center gap-1 hover:text-gold"
            >
              Xem tất cả <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {featuredProducts.map((p) => {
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
        </section>
      )}

      {/* New Products */}
      {newProducts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-navy">Mới cập nhật</h2>
            <Link
              href="/chatbotprompt"
              className="text-navy font-medium flex items-center gap-1 hover:text-gold"
            >
              Xem tất cả <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {newProducts.map((p) => {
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
        </section>
      )}

      {/* Free Prompts */}
      {freePrompts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-navy">Prompt miễn phí</h2>
              <p className="text-gray-500 text-sm mt-1">
                Sao chép và sử dụng ngay với ChatGPT, Claude, Gemini
              </p>
            </div>
            <Link
              href="/prompts"
              className="text-navy font-medium flex items-center gap-1 hover:text-gold"
            >
              Xem tất cả <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {freePrompts.map((prompt) => (
              <div key={prompt.id} className="card p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-gold bg-gold/10 px-2 py-0.5 rounded-full">
                    {prompt.tag}
                  </span>
                  <span className="text-xs text-gray-400">
                    {prompt.copyCount} lần sao chép
                  </span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">
                  {prompt.title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-3">
                  {prompt.content}
                </p>
                <Link
                  href={`/prompts/${prompt.slug}`}
                  className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-navy hover:text-gold"
                >
                  Xem chi tiết <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="card p-8 md:p-10 bg-gradient-to-r from-cream-dark to-white text-center">
        <h2 className="text-2xl font-bold text-navy mb-3">
          Bắt đầu tạo video AI ngay hôm nay
        </h2>
        <p className="text-gray-500 mb-6 max-w-lg mx-auto">
          Đăng ký miễn phí và khám phá kho chatbot prompt, công cụ AI đa dạng
          nhất Việt Nam.
        </p>
        <Link href="/auth" className="btn btn-primary text-base">
          Đăng ký miễn phí
          <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}
