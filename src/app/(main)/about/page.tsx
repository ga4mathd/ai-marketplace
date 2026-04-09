import { Star, Eye, Users, RefreshCw, Mail, Phone, MapPin } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-navy mb-3">Về Marketplace</h1>
        <p className="text-gray-500 text-lg">
          Chia sẻ cung cấp chatbot tạo prompt tự động cho video AI chuyên nghiệp.
        </p>
      </div>

      {/* Mission */}
      <div className="card p-8 mb-8">
        <h2 className="text-xl font-bold text-navy mb-4">Sứ mệnh của chúng tôi</h2>
        <p className="text-gray-600 leading-relaxed">
          Marketplace ra đời với mục tiêu giúp cộng đồng sáng tạo Việt Nam tiếp cận chatbot tạo prompt tự động. Chúng tôi cung cấp các chatbot AI thông minh giúp bạn tạo prompt chất lượng cao một cách dễ dàng.
        </p>
        <p className="text-gray-600 leading-relaxed mt-3">
          Mỗi chatbot đều được thiết kế chuyên biệt, đi kèm hướng dẫn chi tiết - giúp bạn tiết kiệm thời gian và tạo ra video AI chuyên nghiệp.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { value: "100+", label: "Prompt chất lượng" },
          { value: "6+", label: "Công cụ AI" },
          { value: "1K+", label: "Người dùng" },
          { value: "24/7", label: "Hỗ trợ" },
        ].map((stat) => (
          <div key={stat.label} className="card p-5 text-center">
            <div className="text-2xl font-bold text-navy">{stat.value}</div>
            <div className="text-sm text-gray-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Values */}
      <h2 className="text-xl font-bold text-navy mb-6">Giá trị cốt lõi</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {[
          {
            icon: Star,
            title: "Chất lượng",
            desc: "Mỗi prompt được kiểm tra và tối ưu kỹ lưỡng trước khi đăng tải",
          },
          {
            icon: Eye,
            title: "Thực tế",
            desc: "Video demo thực tế, không photoshop hay chỉnh sửa",
          },
          {
            icon: Users,
            title: "Cộng đồng",
            desc: "Xây dựng cộng đồng sáng tạo AI video Việt Nam",
          },
          {
            icon: RefreshCw,
            title: "Cập nhật",
            desc: "Luôn theo kịp các công cụ và tính năng AI mới nhất",
          },
        ].map((item) => (
          <div key={item.title} className="card p-6">
            <item.icon size={24} className="text-gold mb-3" />
            <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
            <p className="text-sm text-gray-500">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Contact */}
      <div className="card p-8">
        <h2 className="text-xl font-bold text-navy mb-4">Liên hệ với chúng tôi</h2>
        <p className="text-gray-500 mb-6">
          Có câu hỏi hoặc đề xuất? Chúng tôi luôn sẵn lòng lắng nghe.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <Mail size={20} className="text-gold" />
            <div>
              <p className="text-sm text-gray-400">Email</p>
              <p className="text-sm font-medium text-gray-700">support@teedoo.io</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone size={20} className="text-gold" />
            <div>
              <p className="text-sm text-gray-400">Zalo</p>
              <p className="text-sm font-medium text-gray-700">Hỗ trợ 24/7</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
