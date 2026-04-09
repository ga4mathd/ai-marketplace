import { prisma } from "@/lib/prisma";

export default async function AdminPromptsPage() {
  const prompts = await prisma.freePrompt.findMany({
    orderBy: { copyCount: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy mb-6">Quản lý Prompts miễn phí</h1>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-cream-dark">
            <tr>
              <th className="text-left p-4 font-semibold text-gray-600">Tiêu đề</th>
              <th className="text-left p-4 font-semibold text-gray-600">Tag</th>
              <th className="text-left p-4 font-semibold text-gray-600">Lượt copy</th>
              <th className="text-left p-4 font-semibold text-gray-600">Ngày tạo</th>
            </tr>
          </thead>
          <tbody>
            {prompts.map((p) => (
              <tr key={p.id} className="border-t border-gray-100">
                <td className="p-4 font-medium max-w-sm truncate">{p.title}</td>
                <td className="p-4">
                  <span className="text-xs bg-gold/10 text-gold-dark px-2 py-0.5 rounded-full">
                    {p.tag}
                  </span>
                </td>
                <td className="p-4">{p.copyCount}</td>
                <td className="p-4 text-gray-500">
                  {new Date(p.createdAt).toLocaleDateString("vi-VN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
