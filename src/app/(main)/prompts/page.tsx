import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { FileText, Copy, ArrowRight } from "lucide-react";
import CopyPromptButton from "@/components/CopyPromptButton";

export default async function FreePromptsPage() {
  const prompts = await prisma.freePrompt.findMany({
    orderBy: { copyCount: "desc" },
  });

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <FileText size={28} className="text-gold" />
          <h1 className="text-2xl font-bold text-navy">Prompt miễn phí</h1>
        </div>
        <p className="text-gray-500">
          Sao chép và sử dụng ngay với ChatGPT, Claude, Gemini và các công cụ AI khác
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {prompts.map((prompt) => (
          <div key={prompt.id} className="card p-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-medium text-gold bg-gold/10 px-2.5 py-1 rounded-full">
                {prompt.tag}
              </span>
              <span className="text-xs text-gray-400">
                {prompt.copyCount} lần sao chép
              </span>
            </div>
            <h2 className="text-lg font-bold text-gray-800 mb-3">
              {prompt.title}
            </h2>
            <div className="bg-cream rounded-xl p-4 mb-4 max-h-40 overflow-hidden relative">
              <p className="text-sm text-gray-600 whitespace-pre-line">
                {prompt.content}
              </p>
              <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-cream to-transparent" />
            </div>
            <div className="flex items-center gap-3">
              <CopyPromptButton promptId={prompt.id} content={prompt.content} />
              <Link
                href={`/prompts/${prompt.slug}`}
                className="text-sm text-navy font-medium hover:text-gold flex items-center gap-1"
              >
                Xem đầy đủ <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
