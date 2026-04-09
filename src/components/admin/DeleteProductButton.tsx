"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DeleteProductButton({ productId }: { productId: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Ban co chac muon xoa san pham nay?")) return;
    await fetch(`/api/admin/products?id=${productId}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <button
      onClick={handleDelete}
      className="p-1.5 rounded-lg hover:bg-cream-dark text-danger"
    >
      <Trash2 size={16} />
    </button>
  );
}
