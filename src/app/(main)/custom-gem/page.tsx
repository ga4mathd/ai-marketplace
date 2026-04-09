"use client";

import { useState } from "react";
import { Bot, Zap, Clock, Users, Send, MessageCircle } from "lucide-react";

export default function CustomGemPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    budget: "",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const inputClass =
    "w-full px-4 py-3 bg-cream rounded-xl border border-gray-200 focus:outline-none focus:border-gold text-base";

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero */}
      <div className="text-center mb-10">
        <span className="text-sm font-medium text-gold bg-gold/10 px-3 py-1 rounded-full">
          Dịch vụ Premium
        </span>
        <h1 className="text-3xl font-bold text-navy mt-4 mb-3">
          Thiết kế Chatbot AI theo yêu cầu
        </h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          Bạn cần một chatbot được thiết kế riêng cho quy trình làm việc của mình?
          Chúng tôi sẽ tạo ra công cụ AI hoàn hảo dành riêng cho bạn với hỗ trợ Coaching 1-1.
        </p>
      </div>

      {/* Why choose */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-navy mb-2 text-center">
          Tại sao chọn Custom GEM?
        </h2>
        <p className="text-gray-400 text-sm text-center mb-6">
          Chatbot được thiết kế riêng mang lại hiệu quả cao hơn gấp nhiều lần so với các giải pháp có sẵn
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: Bot,
              title: "Chatbot phù hợp 100%",
              desc: "Được thiết kế riêng theo quy trình và nhu cầu cụ thể của bạn",
            },
            {
              icon: Zap,
              title: "Tối ưu hiệu suất",
              desc: "Prompt được tinh chỉnh để cho kết quả tốt nhất với AI",
            },
            {
              icon: Clock,
              title: "Tiết kiệm thời gian",
              desc: "Không cần tự nghiên cứu, chúng tôi làm hết cho bạn",
            },
            {
              icon: Users,
              title: "Hỗ trợ 1-1",
              desc: "Coaching trực tiếp, hướng dẫn sử dụng chi tiết",
            },
          ].map((item) => (
            <div key={item.title} className="card p-6">
              <item.icon size={24} className="text-gold mb-3" />
              <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Process */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-navy mb-6 text-center">Quy trình làm việc</h2>
        <p className="text-gray-400 text-sm text-center mb-6">
          Chỉ 4 bước đơn giản để có chatbot riêng của bạn
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { step: 1, title: "Gửi yêu cầu", desc: "Mô tả nhu cầu và quy trình làm việc của bạn" },
            { step: 2, title: "Tư vấn miễn phí", desc: "Chúng tôi liên hệ để hiểu rõ hơn về yêu cầu" },
            { step: 3, title: "Báo giá & Thỏa thuận", desc: "Nhận báo giá chi tiết và xác nhận hợp tác" },
            { step: 4, title: "Thiết kế & Bàn giao", desc: "Phát triển, test và bàn giao chatbot hoàn chỉnh" },
          ].map((item) => (
            <div key={item.step} className="card p-5 text-center">
              <div className="w-10 h-10 bg-gold text-white rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                {item.step}
              </div>
              <h3 className="font-bold text-gray-800 text-sm mb-1">{item.title}</h3>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <div className="card p-8">
        <h2 className="text-xl font-bold text-navy mb-2">Gửi yêu cầu của bạn</h2>
        <p className="text-gray-500 text-sm mb-6">
          Điền form bên dưới, chúng tôi sẽ liên hệ tư vấn miễn phí trong vòng 24h
        </p>

        {submitted ? (
          <div className="text-center py-10">
            <MessageCircle size={48} className="text-success mx-auto mb-4" />
            <h3 className="text-xl font-bold text-navy mb-2">Đã gửi yêu cầu thành công!</h3>
            <p className="text-gray-500">
              Chúng tôi sẽ liên hệ bạn trong vòng 24h. Cảm ơn bạn!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Họ và tên *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Số điện thoại
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="SĐT có Zalo để tiện liên hệ"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Công ty / Tổ chức
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ngân sách dự kiến
              </label>
              <select
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className={inputClass}
              >
                <option value="">Chọn mức ngân sách</option>
                <option value="under-500k">Dưới 500.000đ</option>
                <option value="500k-1m">500.000đ - 1.000.000đ</option>
                <option value="1m-3m">1.000.000đ - 3.000.000đ</option>
                <option value="3m-5m">3.000.000đ - 5.000.000đ</option>
                <option value="above-5m">Trên 5.000.000đ</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mô tả yêu cầu *
              </label>
              <textarea
                required
                rows={5}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className={inputClass}
              />
            </div>
            <p className="text-xs text-gray-400">
              Thông tin của bạn được bảo mật và chỉ dùng để liên hệ tư vấn
            </p>
            <button type="submit" className="btn btn-primary w-full text-base">
              <Send size={18} />
              Gửi yêu cầu tư vấn
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
