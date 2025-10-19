import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // 🧩 Load danh sách đơn hàng
  useEffect(() => {
    const loadOrders = async () => {
      if (!token) return;

      try {
        const res = await fetch("http://103.200.20.149:8017/api/Order/my-orders", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Không thể tải danh sách đơn hàng");
        const data = await res.json();
        setOrders(data);
      } catch (err) {
        console.error("❌ Lỗi tải đơn hàng:", err);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [token]);

  // ✅ Hàm gọi thanh toán PayOS
  const handlePay = async (orderId) => {
    try {
      const res = await fetch(`http://103.200.20.149:8017/api/Order/${orderId}/pay`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        alert("❌ Lỗi tạo thanh toán: " + (data.error || data.message));
        return;
      }

      // ✅ Redirect sang trang thanh toán PayOS
      const checkoutUrl =
        data.checkoutUrl ||
        data?.data?.checkoutUrl ||
        (data.data && data.data.checkoutUrl);

      if (checkoutUrl) {
        window.location.href = checkoutUrl;
      } else {
        alert("Không nhận được link thanh toán!");
      }
    } catch (err) {
      console.error("❌ Lỗi gọi PayOS:", err);
      alert("Không thể kết nối máy chủ thanh toán!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold text-blue-400 text-center mb-8 flex items-center justify-center gap-2">
        📦 Danh sách đơn hàng
      </h1>

      {loading ? (
        <p className="text-center text-gray-400">Đang tải...</p>
      ) : orders.length === 0 ? (
        <p className="text-center text-gray-400">Bạn chưa có đơn hàng nào.</p>
      ) : (
        <div className="flex flex-col items-center gap-6">
          {orders.map((o) => (
            <div
              key={o.id}
              className="bg-gray-800 rounded-xl shadow-lg w-full max-w-3xl p-6 hover:shadow-blue-900/30 transition"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-blue-300">
                  Đơn hàng #{o.id.slice(-6)}
                </h2>
                <span
                  className={`px-3 py-1 rounded-md text-sm font-semibold ${
                    o.status === "pending"
                      ? "bg-yellow-600 text-yellow-100"
                      : o.status === "processing"
                      ? "bg-blue-600 text-blue-100"
                      : o.status === "success"
                      ? "bg-green-600 text-green-100"
                      : "bg-red-600 text-red-100"
                  }`}
                >
                  {o.status}
                </span>
              </div>

              {/* 🛒 Danh sách sản phẩm snapshot */}
              <div className="space-y-3 mb-4">
                {o.items?.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between bg-gray-700 p-3 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                      <div>
                        <p className="font-semibold">{item.productName}</p>
                        <p className="text-sm text-gray-400">
                          {item.quantity} ×{" "}
                          {item.price.toLocaleString("vi-VN")} VND
                        </p>
                      </div>
                    </div>
                    <p className="text-green-400 font-semibold">
                      {(item.price * item.quantity).toLocaleString("vi-VN")} VND
                    </p>
                  </div>
                ))}
              </div>

              {/* Tổng tiền + thời gian */}
              <div className="flex justify-between items-center border-t border-gray-700 pt-3">
                <div className="text-gray-400 text-sm">
                  Ngày đặt:{" "}
                  {new Date(o.createdAt).toLocaleString("vi-VN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </div>
                <div className="text-right">
                  <p className="text-green-400 font-semibold">
                    Tổng: {o.totalAmount.toLocaleString("vi-VN")} VND
                  </p>
                </div>
              </div>

              {/* 🔘 Nút hành động */}
              <div className="text-right mt-4 flex justify-end gap-3">
                <button
                  onClick={() => navigate(`/orders/${o.id}`)}
                  className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-md text-sm"
                >
                  Xem chi tiết →
                </button>

                {o.status === "pending" && (
                  <button
                    onClick={() => handlePay(o.id)}
                    className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md text-sm"
                  >
                    Thanh toán 💳
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
