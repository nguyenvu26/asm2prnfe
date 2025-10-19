import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // 🧩 Lấy giỏ hàng + chi tiết sản phẩm
  useEffect(() => {
    const loadCart = async () => {
      if (!token) return;

      try {
        const res = await fetch("http://103.200.20.149:8017/api/Cart", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Lỗi tải giỏ hàng");
        const data = await res.json();

        // Lấy chi tiết sản phẩm cho từng item
        const detailed = await Promise.all(
          data.map(async (item) => {
            const resP = await fetch(
              `http://103.200.20.149:8017/api/Products/${item.productId}`
            );
            const product = await resP.json();
            return {
              ...item,
              product,
              subtotal: product.price * item.quantity,
            };
          })
        );

        setCart(detailed);
      } catch (err) {
        console.error("❌ Lỗi tải cart:", err);
      } finally {
        setLoading(false);
      }
    };

    loadCart();
  }, [token]);

  // 🗑️ Xóa sản phẩm khỏi giỏ
  const handleRemove = async (id) => {
    if (!window.confirm("Xóa sản phẩm này khỏi giỏ hàng?")) return;
    await fetch(`http://103.200.20.149:8017/api/Cart/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    setCart(cart.filter((c) => c.id !== id));
  };

  // 💰 Tổng tiền
  const total = cart.reduce((sum, c) => sum + c.subtotal, 0);

  // 💳 Thanh toán → tạo order (BE tự snapshot + tính total)
  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert("Giỏ hàng trống!");
      return;
    }

    try {
      const res = await fetch("http://103.200.20.149:8017/api/Order", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        alert("✅ Đặt hàng thành công!");
        setCart([]); // 🧹 clear giỏ hàng FE
      } else {
        const err = await res.text();
        alert("❌ Lỗi đặt hàng: " + err);
      }
    } catch (error) {
      console.error("💥 Checkout error:", error);
      alert("Không thể thanh toán, thử lại sau!");
    }
  };

  // 🖼️ Giao diện
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold text-blue-400 text-center mb-8">
        🛒 Giỏ hàng của bạn
      </h1>

      {loading ? (
        <p className="text-center text-gray-400">Đang tải...</p>
      ) : cart.length === 0 ? (
        <p className="text-center text-gray-400">Giỏ hàng trống.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cart.map((c) => (
              <div
                key={c.id}
                className="bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-[1.02] transition-transform"
              >
                <img
                  src={c.product?.image}
                  alt={c.product?.name}
                  className="h-48 w-full object-cover"
                />
                <div className="p-4 flex flex-col justify-between h-52">
                  <div>
                    <h4 className="text-lg font-semibold mb-1">
                      {c.product?.name}
                    </h4>
                    <p className="text-gray-400 text-sm mb-2">
                      Giá: {c.product?.price.toLocaleString()} VND
                    </p>
                    <p className="text-sm">
                      Số lượng:{" "}
                      <span className="text-blue-400 font-semibold">
                        {c.quantity}
                      </span>
                    </p>
                    <p className="mt-2 text-green-400 font-semibold">
                      Tổng: {c.subtotal.toLocaleString()} VND
                    </p>
                  </div>

                  <div className="flex justify-between mt-4">
                    <button
                      onClick={() => navigate(`/product/${c.productId}`)}
                      className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded-md text-sm"
                    >
                      Xem sản phẩm
                    </button>
                    <button
                      onClick={() => handleRemove(c.id)}
                      className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-right mt-10 border-t border-gray-700 pt-4">
            <h2 className="text-xl font-bold">
              Tổng cộng:{" "}
              <span className="text-green-400">
                {total.toLocaleString()} VND
              </span>
            </h2>
            <button
              onClick={handleCheckout}
              className="mt-4 bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-md"
            >
              Thanh toán
            </button>
          </div>
        </>
      )}
    </div>
  );
}
