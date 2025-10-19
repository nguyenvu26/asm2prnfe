import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [order, setOrder] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrder = async () => {
      if (!token) return;

      try {
        // 🧩 Lấy thông tin đơn hàng
        const res = await fetch(`http://103.200.20.149:8017/api/Order/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Không thể tải chi tiết đơn hàng");
        const orderData = await res.json();

        // 🧩 Lấy sản phẩm trong giỏ hàng (đơn này chưa có item riêng)
        const resCart = await fetch("http://103.200.20.149:8017/api/Cart", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const cartData = await resCart.json();

        const detailed = await Promise.all(
          cartData.map(async (item) => {
            const resP = await fetch(
              `http://103.200.20.149:8017/api/Products/${item.productId}`
            );
            const prod = await resP.json();
            return { ...item, product: prod };
          })
        );

        setOrder(orderData);
        setCartItems(detailed);
      } catch (err) {
        console.error("❌ Lỗi tải đơn hàng:", err);
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [id, token]);

  if (loading)
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <p>Đang tải chi tiết đơn hàng...</p>
      </div>
    );

  if (!order)
    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
        <p className="text-gray-400 mb-4">Không tìm thấy đơn hàng.</p>
        <button
          onClick={() => navigate("/orders")}
          className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-md"
        >
          ← Quay lại
        </button>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-3xl mx-auto bg-gray-800 rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-blue-400 mb-6 text-center">
          🧾 Chi tiết đơn hàng
        </h1>

        <div className="space-y-3 mb-6">
          <p>
            <span className="font-semibold text-gray-300">Mã đơn:</span> {order.id}
          </p>
          <p>
            <span className="font-semibold text-gray-300">Trạng thái:</span>{" "}
            <span
              className={`px-3 py-1 rounded-md text-sm font-semibold ${
                order.status === "pending"
                  ? "bg-yellow-600 text-yellow-100"
                  : order.status === "completed"
                  ? "bg-green-600 text-green-100"
                  : "bg-red-600 text-red-100"
              }`}
            >
              {order.status}
            </span>
          </p>
          <p>
            <span className="font-semibold text-gray-300">Tổng tiền:</span>{" "}
            <span className="text-green-400 font-semibold">
              {order.totalAmount?.toLocaleString()} VND
            </span>
          </p>
          <p>
            <span className="font-semibold text-gray-300">Ngày tạo:</span>{" "}
            {new Date(order.createdAt).toLocaleString("vi-VN")}
          </p>
        </div>

        {/* 🛍️ Danh sách sản phẩm (tạm lấy từ Cart) */}
        {cartItems.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold mb-3 text-blue-300">
              🛍️ Sản phẩm trong đơn
            </h3>
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-gray-700 p-3 rounded-lg flex justify-between items-center"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.product?.image}
                      alt={item.product?.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div>
                      <p className="font-semibold">{item.product?.name}</p>
                      <p className="text-sm text-gray-400">
                        {item.quantity} ×{" "}
                        {item.product?.price.toLocaleString()} VND
                      </p>
                    </div>
                  </div>
                  <p className="text-green-400 font-semibold">
                    {(item.quantity * item.product?.price).toLocaleString()} VND
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="text-center mt-8">
          <button
            onClick={() => navigate("/orders")}
            className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-md"
          >
            ← Quay lại danh sách
          </button>
        </div>
      </div>
    </div>
  );
}
