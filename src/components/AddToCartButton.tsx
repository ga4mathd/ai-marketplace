"use client";

import { ShoppingCart, CreditCard } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AddToCartButton({
  productId,
  price,
}: {
  productId: string;
  price: number;
}) {
  const { data: session } = useSession();
  const router = useRouter();

  function handleAddToCart() {
    if (!session) {
      router.push("/auth");
      return;
    }
    // Add to localStorage cart
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = cart.find((item: { productId: string }) => item.productId === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ productId, quantity: 1, price });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Đã thêm vào giỏ hàng!");
  }

  function handleBuyNow() {
    if (!session) {
      router.push("/auth");
      return;
    }
    localStorage.setItem(
      "cart",
      JSON.stringify([{ productId, quantity: 1, price }])
    );
    router.push("/cart");
  }

  return (
    <div className="space-y-3">
      <button onClick={handleBuyNow} className="btn btn-primary w-full text-base">
        <CreditCard size={18} />
        Mua ngay
      </button>
      <button onClick={handleAddToCart} className="btn btn-outline w-full text-base">
        <ShoppingCart size={18} />
        Thêm vào giỏ hàng
      </button>
    </div>
  );
}
