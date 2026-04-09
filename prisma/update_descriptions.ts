import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

const updates: { slug: string; description: string }[] = [
  {
    slug: "chatbot-nhan-hoa-lam-affiliate-duong-sinh-dong-y",
    description: `Chatbot tạo video Hoạt Hình 3D Dưỡng sinh đông y. Phù hợp với kênh muốn xây, gây cảm giác thú vị, dạng này xây youtube, tiktok, page.

Bước 1: Mua chatbot các bạn sẽ được gửi link GEM chatbot bấm vào link sẽ ra chatbot
Bước 2: Nhập câu lệnh khởi động
Bước 3: Lựa chọn chủ đề do chatbot đưa ra
Bước 4: Bỏ prompt ảnh vào Veo3 hoặc Gemini Banana Pro để tạo ảnh
Bước 5: Từ ảnh, tạo video bằng Veo3
Bước 7: Ghép các đoạn video vào thành video để đăng lên nền tảng

Combo tiết kiệm - Tài khoản cần để sử dụng:
VEO3 Ultra BH 10 ngày (+250.000đ)

Người tạo: Dương Văn Hiệp`,
  },
  {
    slug: "chatbot-kinh-nghiem-xe-hoi-ban-phu-kien-xe",
    description: `Chatbot sử dụng Gemini để đăng nhập.
- Tạo ra câu lệnh bằng 1 gợi ý từ người dùng.
- Sử dụng công cụ Google Veo3 để tạo Ảnh và Video.

Combo tiết kiệm - Tài khoản cần để sử dụng:
VEO3 Ultra3 BH 30 ngày (+350.000đ) - Còn 5 tài khoản

Người tạo: nguyễn tuấn anh`,
  },
  {
    slug: "chatbot-koc-nam-giau-mat-di-bo-review-thoi-trang",
    description: `Chatbot tạo câu lệnh cho dạng video người mẫu Nam Giấu Mặt đi bộ trên máy chạy bộ để review thời trang.
- Liên kết với tài khoản Google Veo 3 để tạo ảnh và video.

Combo tiết kiệm - Tài khoản cần để sử dụng:
VEO3 Ultra BH 10 ngày (+250.000đ) - Còn 8 tài khoản

Người tạo: nguyễn tuấn anh`,
  },
  {
    slug: "chatbot-tao-video-thoi-trang-be-gai",
    description: `Chatbot tạo video KOC nhí làm affiliate thời trang trẻ em

Bước 1: Mua chatbot các bạn sẽ được gửi link GEM chatbot bấm vào link sẽ ra chatbot
Bước 2: Nhập câu lệnh khởi động
Bước 3: Chọn đặc điểm nhận dạng KOC
Bước 4: Bỏ prompt ảnh vào Grok
Bước 5: Từ ảnh, tạo video bằng Grok
Bước 7: Ghép các đoạn video vào thành video để đăng lên nền tảng

Combo tiết kiệm - Tài khoản cần để sử dụng:
Grok Super (+269.998đ) - Còn 2 tài khoản

Người tạo: Dương Văn Hiệp`,
  },
  {
    slug: "chatbot-tao-video-koc-trong-xe-hoi",
    description: `Chatbot tạo video thay đồ xe hơi chân thật, đồng nhất nhân vật

Bước 1: Mua chatbot các bạn sẽ được gửi link GEM chatbot bấm vào link sẽ ra chatbot
Bước 2: Nhập câu lệnh khởi động
Bước 3: Đưa ảnh KOC
Bước 4: Bỏ prompt ảnh vào Veo3 hoặc Gemini Banana Pro để tạo ảnh
Bước 5: Từ ảnh, tạo video bằng Veo3
Bước 7: Ghép các đoạn video vào thành video để đăng lên nền tảng

Combo tiết kiệm - Tài khoản cần để sử dụng:
VEO3 Ultra BH 10 ngày (+250.000đ) - Còn 8 tài khoản

Người tạo: Dương Văn Hiệp`,
  },
  {
    slug: "chatbot-tao-video-koc-che-mat",
    description: `Chatbot tạo video KOC che mặt đồng nhất nhân vật, thay đồ

Bước 1: Mua chatbot các bạn sẽ được gửi link GEM chatbot bấm vào link sẽ ra chatbot
Bước 2: Nhập câu lệnh khởi động
Bước 3: Chọn ngoại hình KOC và bấm chạy
Bước 4: Bỏ prompt ảnh vào Veo3 hoặc Gemini Banana Pro để tạo ảnh
Bước 5: Đưa ảnh KOC vừa tạo được và ảnh bộ đồ vào chatbot để viết prompt thay đồ
Bước 7: Đưa ảnh KOC vừa tạo được và ảnh bộ đồ cùng prompt vào Veo3 để tạo ảnh
Bước 8: Đưa ảnh KOC đã thay đồ vào chatbot để viết prompt tạo video
Bước 9: Đưa ảnh KOC đã thay đồ và prompt tạo video vào Veo3 để tạo video
Bước 10: Tải video về và chỉnh sửa!

Combo tiết kiệm - Tài khoản cần để sử dụng:
VEO3 Ultra BH 10 ngày (+250.000đ) - Còn 8 tài khoản

Người tạo: Dương Văn Hiệp`,
  },
  {
    slug: "koc-ao-gioi-thieu-san-pham-gia-dung",
    description: `Tạo KOC ảo đồng nhất cho chính bạn và giới thiệu sản phẩm gia dụng cực kì mượt mà.

Combo tiết kiệm - Tài khoản cần để sử dụng:
VEO3 Ultra BH 10 ngày (+250.000đ) - Còn 8 tài khoản

Người tạo: nguyễn tuấn anh`,
  },
  {
    slug: "chatbot-tao-video-co-nhan-ban-sach",
    description: `Chat bot tạo prompt dạng tranh thuỷ mặc
=> Phù hợp để xây page reels, xây kênh tiktok làm affiliate chuyển đổi cao

Bước 1: Mua chatbot các bạn sẽ được gửi link GEM chatbot bấm vào link sẽ ra chatbot
Bước 2: Nhập "bắt đầu" và chọn chủ đề muốn làm. Bạn cũng có thể gửi thẳng chủ đề muốn làm, ví dụ: chủ đề về "Không có bạn bè vĩnh viễn, chỉ có lợi ích là trường tồn"...
Bước 3: Bỏ prompt vào Veo3 để tạo ảnh
Bước 4: Nhập câu lệnh "tiếp" để viết prompt chuyển động
Bước 5: Đưa ảnh và prompt chuyển động vào Veo3 để tạo video
Bước 6: Ghép các đoạn video vào thành video để đăng lên nền tảng

Combo tiết kiệm - Tài khoản cần để sử dụng:
VEO3 Ultra BH 10 ngày (+250.000đ) - Còn 8 tài khoản

Người tạo: Dương Văn Hiệp`,
  },
  {
    slug: "chatgpt-plus",
    description: `ChatGPT Plus mang đến trải nghiệm AI chat cao cấp với GPT-4, tốc độ nhanh và không giới hạn lượt sử dụng. Truy cập các tính năng mới nhất từ OpenAI.

Tính năng nổi bật:
- GPT-5
- Tạo ảnh
- Tạo prompt
- Tạo chatbot

Khi mua sẽ nhận được số Zalo để nhắn tin nâng tài khoản lên chính chủ.`,
  },
  {
    slug: "veo3",
    description: `"Tài khoản Veo3 Ultra - Cỗ máy sản xuất video tự động số 1 hiện nay"
Sở hữu sức mạnh AI Google Veo 3 mới nhất:

Tạo video không giới hạn: Render hàng loạt video từ văn bản/ảnh chỉ trong tích tắc.
Chất lượng điện ảnh: Hỗ trợ xuất 1080p/4K, chuẩn tỷ lệ Youtube & TikTok.
Siêu tiết kiệm: Hàng chục ngàn Credit có sẵn, rẻ gấp 10 lần so với mua lẻ.

Cân mọi kèo MMO: Từ Reup, Affiliate Shopee đến Youtube Automation đều mượt.

Tính năng nổi bật:
- Tạo ảnh chất lượng cao 4K
- Tạo video không giới hạn
- Tạo video 4K
- Có luôn ứng dụng Gemini

Tài khoản dạng Veo 3 domain sẽ dùng giao động từ 11 ngày cho đến 30 ngày. Nếu Google quét tài khoản trong vòng 10 ngày thì sẽ được bảo hành tài khoản mới. Tài khoản từ khi mua sẽ được bảo hành 10 ngày.`,
  },
  {
    slug: "capcut-pro-1-nam",
    description: `CapCut Pro 1 năm - Ứng dụng chỉnh sửa video chuyên nghiệp, dễ dùng, nhiều hiệu ứng, xuất video chất lượng cao.

Tính năng nổi bật:
- Chuyên dùng để edit chỉnh sửa video
- Tạo video mẫu
- Nhiều hiệu ứng và bộ lọc
- Xuất video chất lượng cao

Định dạng khi mua: Mail | Pass
- Bảo hành full 1-1 theo thời gian sử dụng của gói.
- Update cả điện thoại + máy tính lên version mới nhất nhé!
- Acc bị giới hạn (tối đa 3 thiết bị)

Hướng dẫn:
- Điện thoại: chọn đăng nhập bằng email
- Máy tính: hãy đăng nhập ở điện thoại trước -> quét mã QR lên máy tính`,
  },
  {
    slug: "gemini-pro-2tb",
    description: `Gemini Pro 2TB là giải pháp lưu trữ hiệu năng cao dành cho người dùng hiện đại, từ nhà sáng tạo nội dung, gamer đến dân chuyên nghiệp cần không gian lưu trữ lớn và xử lý dữ liệu nhanh.

Tính năng nổi bật:
- Tạo ảnh bằng Flow sắc nét chất lượng 4K
- Bộ nhớ Google Drive 2TB

Với dung lượng lên tới 2TB, Gemini Pro cung cấp không gian rộng rãi để lưu trữ hàng ngàn ảnh chất lượng cao, video 4K/8K, dự án thiết kế đồ họa và thư viện âm nhạc lớn mà không lo đầy bộ nhớ. Tốc độ đọc/ghi vượt trội cho phép bạn truy xuất dữ liệu nhanh chóng, mở ứng dụng, tải file lớn và xử lý đa nhiệm mượt mà.

Hàng có thời hạn là 1 năm và có hạn bảo hành 2 tháng.`,
  },
  {
    slug: "grok",
    description: `Grok Super mang đến trải nghiệm AI chat cao cấp tạo video, tốc độ nhanh.
Bao gồm luôn cả tạo ảnh.

Khi mua sẽ nhận được định dạng:
Mail đăng nhập | Mật khẩu

Tài khoản làm được 30 - 50 video 6s - 10s mỗi ngày.`,
  },
];

async function main() {
  for (const u of updates) {
    await prisma.product.update({
      where: { slug: u.slug },
      data: { description: u.description },
    });
    console.log("Updated:", u.slug);
  }
  console.log("All done!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
