import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CopyPromptButton from "@/components/CopyPromptButton";

export default async function PromptDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const prompt = await prisma.freePrompt.findUnique({ where: { slug } });

  if (!prompt) notFound();

  return (
    <div className="max-w-3xl mx-auto">
      <Link
        href="/prompts"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-navy mb-6 text-sm"
      >
        <ArrowLeft size={16} />
        Quay lại Prompt miễn phí
      </Link>

      <div className="card p-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs font-medium text-gold bg-gold/10 px-2.5 py-1 rounded-full">
            {prompt.tag}
          </span>
          <span className="text-xs text-gray-400">
            {prompt.copyCount} lần sao chép
          </span>
        </div>

        <h1 className="text-2xl font-bold text-navy mb-6">{prompt.title}</h1>

        <div className="bg-cream rounded-xl p-6 mb-6">
          <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans leading-relaxed">
            {prompt.content}
          </pre>
        </div>

        <CopyPromptButton promptId={prompt.id} content={prompt.content} />
      </div>
    </div>
  );
}
