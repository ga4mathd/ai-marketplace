"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShoppingCart, Trash2, ArrowLeft, CreditCard } from "lucide-react";

interface CartItem {
  productId: string;
  quantity: number;
  price: number;
  name?: string;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("vi-VN").format(price) + "đ";
}

export default function CartPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Record<string, { name: string; slug: string }>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(stored);
    // Fetch product names
    if (stored.length > 0) {
      const ids = stored.map((item: CartItem) => item.productId);
      fetch(`/api/products?ids=${ids.join(",")}`)
        .then((r) => r.json())
        .then((data) => {
          const map: Record<string, { name: string; slug: string }> = {};
          for (const p of data) {
            map[p.id] = { name: p.name, slug: p.slug };
          }
          setProducts(map);
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  function removeItem(productId: string) {
    const newCart = cart.filter((item) => item.productId !== productId);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  }

  async function handleCheckout() {
    if (!session) {
      router.push("/auth");
      return;
    }
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: cart }),
    });
    if (res.ok) {
      localStorage.removeItem("cart");
      setCart([]);
      alert("Đặt hàng thành công! Chúng tôi sẽ liên hệ bạn sớm.");
      router.push("/profile");
    }
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-pulse text-gray-400">Đang tải...</div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-navy mb-6 text-sm"
      >
        <ArrowLeft size={16} />
        Tiếp tục mua sắm
      </Link>

      <h1 className="text-2xl font-bold text-navy mb-6 flex items-center gap-3">
        <ShoppingCart size={28} />
        Giỏ hàng ({cart.length})
      </h1>

      {cart.length === 0 ? (
        <div className="card p-12 text-center">
          <ShoppingCart size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg mb-4">Giỏ hàng trống</p>
          <Link href="/chatbotprompt" className="btn btn-primary">
            Khám phá sản phẩm
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-3 mb-6">
            {cart.map((item) => (
              <div key={item.productId} className="card p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {products[item.productId]?.name || "Sản phẩm"}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Số lượng: {item.quantity}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-bold text-navy text-lg">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="p-2 text-gray-400 hover:text-danger rounded-lg hover:bg-cream-dark"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="text-lg font-semibold text-gray-700">Tổng cộng</span>
              <span className="text-2xl font-bold text-navy">
                {formatPrice(total)}
              </span>
            </div>

            <div className="bg-cream rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-600 font-medium mb-2">
                Phương thức thanh toán:
              </p>
              <p className="text-sm text-gray-500">
                Chuyển khoản ngân hàng / Momo / ZaloPay
              </p>
            </div>

            <button
              onClick={handleCheckout}
              className="btn btn-primary w-full text-base"
            >
              <CreditCard size={18} />
              Đặt hàng ({formatPrice(total)})
            </button>
          </div>
        </>
      )}
    </div>
  );
}
