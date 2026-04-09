import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white mt-12">
      <div className="max-w-[1400px] mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gold rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="text-xl font-bold">Marketplace</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Chia sẻ cung cấp chatbot tạo prompt tự động cho video AI. Tạo video chuyên nghiệp với các công cụ AI hàng đầu.
            </p>
          </div>

          {/* Khám phá */}
          <div>
            <h3 className="font-bold text-base mb-4">Khám phá</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/chatbotprompt" className="text-white/60 hover:text-gold text-sm">
                  Chatbot Prompt
                </Link>
              </li>
              <li>
                <Link href="/ai-tools" className="text-white/60 hover:text-gold text-sm">
                  Công cụ AI
                </Link>
              </li>
              <li>
                <Link href="/prompts" className="text-white/60 hover:text-gold text-sm">
                  Prompt miễn phí
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-white/60 hover:text-gold text-sm">
                  Bảng giá
                </Link>
              </li>
              <li>
                <Link href="/creators" className="text-white/60 hover:text-gold text-sm">
                  Đăng ký Nhà sáng tạo
                </Link>
              </li>
            </ul>
          </div>

          {/* Hỗ trợ */}
          <div>
            <h3 className="font-bold text-base mb-4">Hỗ trợ</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/pricing" className="text-white/60 hover:text-gold text-sm">
                  Hướng dẫn sử dụng
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-white/60 hover:text-gold text-sm">
                  Chính sách bảo mật
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-white/60 hover:text-gold text-sm">
                  Điều khoản sử dụng
                </Link>
              </li>
            </ul>
          </div>

          {/* Liên hệ */}
          <div>
            <h3 className="font-bold text-base mb-4">Liên hệ</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <MapPin size={16} className="shrink-0" />
                Hà Nội, Việt Nam
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Phone size={16} className="shrink-0" />
                Hỗ trợ 24/7 qua Zalo
              </li>
              <li className="flex items-center gap-2 text-white/60 text-sm">
                <Mail size={16} className="shrink-0" />
                support@teedoo.io
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2025 Marketplace. Made with ♥ in Vietnam
          </p>
          <div className="flex items-center gap-4 text-white/40 text-sm">
            <Link href="/pricing" className="hover:text-gold">Bảo mật</Link>
            <Link href="/pricing" className="hover:text-gold">Điều khoản</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
