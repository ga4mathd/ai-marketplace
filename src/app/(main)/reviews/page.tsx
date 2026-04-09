import { Search } from "lucide-react";
import Link from "next/link";

const REVIEWS = [
  {
    slug: "pippit",
    name: "Pippit",
    category: "AI Video Generator",
    description:
      "Pippit là công cụ AI tạo video và nội dung marketing tự động, giúp người dùng tạo ra các video quảng cáo, nội dung mạng xã hội chuyên nghiệp chỉ trong vài phút. Được phát triển bởi CapCut/ByteDance, Pippit tập trung vào việc hỗ trợ các doanh nghiệp và nhà sáng tạo nội dung thương mại điện tử.",
  },
  {
    slug: "midjourney",
    name: "Midjourney",
    category: "AI Image Generator",
    description:
      "Midjourney là công cụ tạo hình ảnh bằng AI hàng đầu, cho phép người dùng tạo ra các tác phẩm nghệ thuật chất lượng cao từ mô tả văn bản.",
  },
  {
    slug: "chatgpt",
    name: "ChatGPT",
    category: "AI Chatbot",
    description:
      "ChatGPT là chatbot AI của OpenAI, hỗ trợ trả lời câu hỏi, viết bài, lập trình, phân tích dữ liệu và nhiều tác vụ khác.",
  },
  {
    slug: "gamma-ai",
    name: "Gamma AI",
    category: "AI Presentation",
    description:
      "Gamma AI là công cụ tạo slide thuyết trình, tài liệu và trang web bằng AI chỉ trong vài giây từ mô tả văn bản.",
  },
];

export default function ReviewsPage() {
  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Search size={28} className="text-gold" />
          <h1 className="text-2xl font-bold text-navy">Đánh giá công cụ AI</h1>
        </div>
        <p className="text-gray-500">
          Review chi tiết các phần mềm & công cụ AI hàng đầu. Tìm hiểu tính năng, ưu nhược điểm trước khi sử dụng.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {REVIEWS.map((review) => (
          <div key={review.slug} className="card p-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-navy/10 rounded-2xl flex items-center justify-center shrink-0">
                <span className="text-navy font-bold text-lg">
                  {review.name[0]}
                </span>
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-bold text-gray-800">{review.name}</h2>
                <span className="text-xs font-medium text-gold bg-gold/10 px-2 py-0.5 rounded-full">
                  {review.category}
                </span>
                <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                  {review.description}
                </p>
                <Link
                  href={`/reviews/${review.slug}`}
                  className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-navy hover:text-gold"
                >
                  Xem review →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
