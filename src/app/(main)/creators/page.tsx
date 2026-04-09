import Link from "next/link";
import { Users, Upload, DollarSign, Globe, UserPlus } from "lucide-react";

export default function CreatorsPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-navy mb-3">
          Chương trình Nhà sáng tạo
        </h1>
        <p className="text-gray-500 text-lg">
          Trở thành Nhà sáng tạo
        </p>
        <p className="text-gray-400 mt-2">
          Chia sẻ chatbot prompt, workflow AI của bạn và kiếm thu nhập từ mỗi
          lượt bán. Hoàn toàn miễn phí!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
        {[
          {
            icon: Upload,
            title: "Đăng bán sản phẩm",
            desc: "Upload chatbot prompt, workflow lên nền tảng",
          },
          {
            icon: DollarSign,
            title: "Nhận hoa hồng",
            desc: "Kiếm thu nhập từ mỗi lượt bán thành công",
          },
          {
            icon: Users,
            title: "Hoàn toàn miễn phí",
            desc: "Không mất phí đăng ký hay phí duy trì",
          },
          {
            icon: Globe,
            title: "Tiếp cận khách hàng",
            desc: "Sản phẩm được hiển thị trên toàn nền tảng",
          },
        ].map((item) => (
          <div key={item.title} className="card p-6 text-center">
            <item.icon size={32} className="text-gold mx-auto mb-3" />
            <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
            <p className="text-sm text-gray-500">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="card p-8 text-center">
        <p className="text-gray-500 mb-6">
          Bạn cần đăng nhập hoặc tạo tài khoản trước khi đăng ký.
        </p>
        <Link href="/auth" className="btn btn-primary text-base">
          <UserPlus size={18} />
          Đăng ký / Đăng nhập
        </Link>
      </div>
    </div>
  );
}
