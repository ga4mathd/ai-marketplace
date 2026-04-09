import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Admin user
  const adminPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@marketplace.vn" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@marketplace.vn",
      password: adminPassword,
      role: "admin",
    },
  });

  // Creator user
  const creator = await prisma.user.upsert({
    where: { email: "creator@marketplace.vn" },
    update: {},
    create: {
      name: "Nguyen Tuan Anh",
      email: "creator@marketplace.vn",
      password: await bcrypt.hash("creator123", 12),
      role: "creator",
    },
  });

  // Categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "chatbot-prompt" },
      update: {},
      create: { name: "Chatbot Prompt", slug: "chatbot-prompt", icon: "Bot", order: 1 },
    }),
    prisma.category.upsert({
      where: { slug: "ai-tools" },
      update: {},
      create: { name: "Cong cu AI", slug: "ai-tools", icon: "Wrench", order: 2 },
    }),
    prisma.category.upsert({
      where: { slug: "templates" },
      update: {},
      create: { name: "Mau video", slug: "templates", icon: "Film", order: 3 },
    }),
  ]);

  const [chatbotCat, aiToolCat, templateCat] = categories;

  // Products - Chatbot Prompts
  const chatbots = [
    {
      name: "Chatbot Nhan hoa lam affiliate duong sinh dong y",
      slug: "chatbot-nhan-hoa-lam-affiliate-duong-sinh-dong-y",
      description: "Chatbot tao video Hoat Hinh 3D Duong sinh dong y. Phu hop voi kenh muon xay, gay cam giac thu vi, dang nay xay youtube, tiktok, page.\n\nBuoc 1: Mua chatbot cac ban se duoc gui link GEM chatbot bam vao link se ra chatbot\nBuoc 2: Nhap cau lenh khoi dong\nBuoc 3: Lua chon chu de do chatbot dua ra\nBuoc 4: Bo prompt anh vao Veo3 hoac Gemini Banana Pro de tao anh\nBuoc 5: Tu anh, tao video bang Veo3\nBuoc 7: Ghep cac doan video vao thanh video de dang len nen tang",
      price: 210000,
      salePrice: 169000,
      isPremium: true,
      isNew: true,
      isFeatured: true,
      soldCount: 4,
    },
    {
      name: "Chatbot Kinh nghiem xe hoi - ban phu kien xe",
      slug: "chatbot-kinh-nghiem-xe-hoi-ban-phu-kien-xe",
      description: "Chatbot su dung Gemini de dang nhap. Tao ra cau lenh bang 1 goi y tu nguoi dung. Su dung cong cu Google Veo3 de tao Anh va Video.",
      price: 300000,
      salePrice: 200000,
      isPremium: true,
      isNew: true,
      isFeatured: true,
      soldCount: 1,
    },
    {
      name: "Chatbot KOC NAM giau mat di bo review thoi trang",
      slug: "chatbot-koc-nam-giau-mat-di-bo-review-thoi-trang",
      description: "Chatbot tao cau lenh cho dang video nguoi mau Nam Giau Mat di bo tren may chay bo de review thoi trang. Lien ket voi tai khoan Google Veo 3 de tao anh va video.",
      price: 150000,
      salePrice: null,
      isPremium: true,
      isNew: false,
      isFeatured: true,
      soldCount: 6,
    },
    {
      name: "Chatbot tao video thoi trang be gai",
      slug: "chatbot-tao-video-thoi-trang-be-gai",
      description: "Chatbot tao video KOC nhi lam affiliate thoi trang tre em.\n\nBuoc 1: Mua chatbot cac ban se duoc gui link GEM chatbot\nBuoc 2: Nhap cau lenh khoi dong\nBuoc 3: Chon dac diem nhan dang koc\nBuoc 4: Bo prompt anh vao Grok\nBuoc 5: Tu anh, tao video bang grok\nBuoc 7: Ghep cac doan video de dang len nen tang",
      price: 210000,
      salePrice: 149000,
      isPremium: true,
      isNew: false,
      isFeatured: true,
      soldCount: 8,
    },
    {
      name: "Chatbot tao video koc trong xe hoi",
      slug: "chatbot-tao-video-koc-trong-xe-hoi",
      description: "Chatbot tao video KOC ngoi trong xe hoi review san pham. Phu hop cho nganh o to, phu kien xe.",
      price: 199000,
      salePrice: null,
      isPremium: true,
      isNew: false,
      isFeatured: true,
      soldCount: 3,
    },
    {
      name: "Chatbot tao video koc che mat",
      slug: "chatbot-tao-video-koc-che-mat",
      description: "Chatbot tao video KOC giau mat, che mat review san pham. An toan bao mat danh tinh nguoi ban.",
      price: 199000,
      salePrice: null,
      isPremium: true,
      isNew: false,
      isFeatured: false,
      soldCount: 5,
    },
    {
      name: "Chatbot KOC ao gioi thieu san pham Gia Dung",
      slug: "koc-ao-gioi-thieu-san-pham-gia-dung",
      description: "Chatbot tao video KOC ao gioi thieu san pham gia dung. Tao video chuyen nghiep khong can quay.",
      price: 250000,
      salePrice: 190000,
      isPremium: true,
      isNew: false,
      isFeatured: false,
      soldCount: 2,
    },
    {
      name: "Chatbot tao video co nhan ban sach",
      slug: "chatbot-tao-video-co-nhan-ban-sach",
      description: "Chat bot tao video dang co nhan, triet gia de ban sach. Phu hop kenh sach, kien thuc, dong luc.",
      price: 200000,
      salePrice: null,
      isPremium: true,
      isNew: false,
      isFeatured: false,
      soldCount: 7,
    },
  ];

  for (const cb of chatbots) {
    await prisma.product.upsert({
      where: { slug: cb.slug },
      update: {},
      create: {
        ...cb,
        type: "chatbot",
        categoryId: chatbotCat.id,
        creatorId: creator.id,
      },
    });
  }

  // Products - AI Tools
  const aiTools = [
    {
      name: "ChatGPT Plus",
      slug: "chatgpt-plus",
      description: "Tai khoan ChatGPT Plus dung chung. Truy cap GPT-4, DALL-E, Code Interpreter va nhieu tinh nang premium khac.",
      price: 350000,
      salePrice: null,
      isFeatured: true,
      soldCount: 45,
    },
    {
      name: "VEO3 Ultra BH 10 ngay",
      slug: "veo3",
      description: "Cong cu lam video AI tot nhat hien tai. Bao hanh 10 ngay, ho tro 1-1.",
      price: 300000,
      salePrice: null,
      isFeatured: true,
      soldCount: 30,
    },
    {
      name: "Capcut Pro 1 nam",
      slug: "capcut-pro-1-nam",
      description: "CapCut la mot ung dung chinh sua video mien phi, ho tro nhieu hieu ung, bo loc, am nhac va nhieu tinh nang khac.",
      price: 450000,
      salePrice: null,
      isFeatured: false,
      soldCount: 20,
    },
    {
      name: "Gemini PRO 2TB",
      slug: "gemini-pro-2tb",
      description: "Tai khoan Gemini Pro voi 2TB dung luong luu tru. Su dung cac tinh nang AI tien tien nhat tu Google.",
      price: 500000,
      salePrice: null,
      isFeatured: false,
      soldCount: 15,
    },
    {
      name: "Grok Super",
      slug: "grok",
      description: "Tai khoan Grok Super tu xAI. Tao anh, video voi chat luong cao.",
      price: 400000,
      salePrice: null,
      isFeatured: false,
      soldCount: 10,
    },
  ];

  for (const tool of aiTools) {
    await prisma.product.upsert({
      where: { slug: tool.slug },
      update: {},
      create: {
        ...tool,
        type: "ai-tool",
        isPremium: false,
        isNew: false,
        categoryId: aiToolCat.id,
        creatorId: admin.id,
      },
    });
  }

  // Free Prompts
  const prompts = [
    {
      title: "Tao anh chup check-in song ao voi sieu xe cuc chat",
      slug: "tao-anh-chup-check-in-song-ao-voi-sieu-xe-cuc-chat",
      content: 'A hyper-realistic, high-fashion editorial photograph using a professional mirrorless camera with a shallow depth of field. The subject is wearing [My subject] and is positioned [Nhap dang dung] a sleek, exotic [Nhap ten mau sieu xe]. The setting is [Nhap ten dia diem]. Capture the essence of luxury lifestyle and automotive passion.',
      tag: "Facebook",
      copyCount: 27,
    },
    {
      title: "Tao thuoc phim hoat hinh sieu de thuong",
      slug: "tao-thuoc-phim-hoat-hinh-sieu-de-thuong",
      content: 'A mini chibi version of the character in the uploaded image, with a big head and small body, sitting on an open left palm for realistic scale. Ultra-detailed chibi style, soft pastel colors, smooth texture, clean lighting, shallow depth of field.',
      tag: "Cinematic",
      copyCount: 18,
    },
    {
      title: "Prompt tao anh selfie voi One Piece",
      slug: "prompt-tao-anh-selfie-voi-one-piece",
      content: 'Create a hyper-realistic selfie photo of [your character] standing next to Monkey D. Luffy from One Piece. Both characters are smiling and doing a peace sign. Background: sunny day at a beach island (similar to One Piece setting).',
      tag: "Anime",
      copyCount: 15,
    },
    {
      title: "Tao anh mo hinh chibi de thuong",
      slug: "tao-anh-mo-hinh-chibi-de-thuong",
      content: 'Transform the person in the uploaded photo into an adorable 3D chibi figurine placed on a display stand. The figurine should perfectly capture facial features, hairstyle, and outfit. Background: soft gradient studio lighting.',
      tag: "3D",
      copyCount: 12,
    },
    {
      title: "Video ban hang phong cach review",
      slug: "video-ban-hang-phong-cach-review",
      content: 'Tao script video review san pham [ten san pham] voi giong noi tu nhien, chan thuc. Bao gom: mo dau thu hut, diem noi bat, so sanh gia, keu goi hanh dong. Thoi luong: 30-60 giay.',
      tag: "Marketing",
      copyCount: 33,
    },
    {
      title: "Tao noi dung fanpage tu dong",
      slug: "tao-noi-dung-fanpage-tu-dong",
      content: 'Tao 7 bai dang fanpage Facebook cho [nganh hang], moi bai 100-150 tu, co emoji, hashtag, va CTA. Phong cach: than thien, de hieu, phu hop nguoi Viet Nam.',
      tag: "Facebook",
      copyCount: 41,
    },
  ];

  for (const p of prompts) {
    await prisma.freePrompt.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
  }

  console.log("Seed completed!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
