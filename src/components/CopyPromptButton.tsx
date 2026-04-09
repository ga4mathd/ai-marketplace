"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyPromptButton({
  promptId,
  content,
}: {
  promptId: string;
  content: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    // Increment copy count
    fetch(`/api/prompts/${promptId}/copy`, { method: "POST" }).catch(() => {});
  }

  return (
    <button
      onClick={handleCopy}
      className={`btn text-sm py-2 px-4 ${copied ? "bg-success text-white" : "btn-primary"}`}
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
      {copied ? "Đã sao chép!" : "Sao chép"}
    </button>
  );
}
