import Link from "next/link";
import { Check, Star, ShoppingCart, Zap } from "lucide-react";

export default function PricingPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-navy mb-3">Bảng giá</h1>
        <p className="text-gray-500 text-lg">
          Mở khóa toàn bộ Chatbot Prompt
        </p>
        <p className="text-gray-400 text-sm mt-1">
          Truy cập không giới hạn, hướng dẫn chi tiết và cập nhật mới nhất mỗi tuần.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Free */}
        <div className="card p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-1">Miễn phí</h2>
            <p className="text-sm text-gray-500">Bắt đầu khám phá</p>
          </div>
          <div className="mb-6">
            <span className="text-3xl font-bold text-navy">0đ</span>
            <span className="text-gray-400 text-sm">/mãi mãi</span>
          </div>
          <Link href="/prompts" className="btn btn-outline w-full mb-6">
            Xem Prompt miễn phí
          </Link>
          <ul className="space-y-3">
            {[
              "Xem các Prompt miễn phí",
              "Xem video demo sản phẩm",
              "Xem mô tả & preview",
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                <Check size={16} className="text-success mt-0.5 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Premium - highlighted */}
        <div className="card p-8 border-2 border-gold relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span className="bg-gold text-white text-xs font-bold px-4 py-1 rounded-full">
              Phổ biến nhất
            </span>
          </div>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-navy mb-1 flex items-center gap-2">
              <Star size={20} className="text-gold" />
              Premium
            </h2>
            <p className="text-sm text-gray-500">Cho người sáng tạo chuyên nghiệp</p>
          </div>
          <div className="mb-2">
            <span className="text-sm text-gray-400 line-through">11.300.000đ</span>
          </div>
          <div className="mb-6">
            <span className="text-3xl font-bold text-navy">2.000.000đ</span>
            <span className="text-gray-400 text-sm">/tháng</span>
          </div>
          <Link href="/auth" className="btn btn-gold w-full mb-6">
            <Zap size={18} />
            Kích hoạt ngay
          </Link>
          <ul className="space-y-3">
            {[
              "Truy cập tất cả Chatbot Prompt (trị giá 10.000.000đ)",
              "Tools VEO3 không giới hạn (trị giá 1.000.000đ/tháng)",
              "Tặng tài khoản VEO3 (trị giá 300.000đ/tháng)",
              "Hỗ trợ 1-1 qua Zalo 24/7",
              "Prompt đầy đủ + Copy 1 click",
              "Tutorial chi tiết từng bước",
              "Video hướng dẫn chuyên sâu",
              "Chatbot mới cập nhật hàng tuần",
              "Truy cập sớm tính năng mới",
              "Hủy bất cứ lúc nào",
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                <Check size={16} className="text-success mt-0.5 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Buy individual */}
        <div className="card p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-1 flex items-center gap-2">
              <ShoppingCart size={20} className="text-navy" />
              Mua lẻ
            </h2>
            <p className="text-sm text-gray-500">Chọn đúng cái bạn cần</p>
          </div>
          <div className="mb-6">
            <span className="text-lg text-gray-500">Từ </span>
            <span className="text-3xl font-bold text-navy">199K</span>
            <span className="text-gray-400 text-sm">/chatbot</span>
          </div>
          <Link href="/chatbotprompt" className="btn btn-outline w-full mb-6">
            Xem Chatbot Prompt
          </Link>
          <ul className="space-y-3">
            {[
              "Mua đúng Chatbot cần dùng",
              "Sở hữu vĩnh viễn",
              "Thanh toán một lần duy nhất",
              "Không cần đăng ký gói",
              "Hàng chục Chatbot Prompt",
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                <Check size={16} className="text-success mt-0.5 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
