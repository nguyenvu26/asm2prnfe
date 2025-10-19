import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ✅ Lấy danh sách sản phẩm
  useEffect(() => {
    fetch("http://103.200.20.149:8017/api/Products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("❌ Lỗi tải sản phẩm:", err))
      .finally(() => setLoading(false));
  }, []);

  // 🛒 Hàm thêm vào giỏ hàng
  const handleAddToCart = async (productId) => {
    if (!token) {
      alert("⚠️ Bạn cần đăng nhập để thêm sản phẩm vào giỏ!");
      return;
    }

    try {
      const res = await fetch("http://103.200.20.149:8017/api/Cart", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: productId,
          quantity: 1, // mặc định thêm 1 sản phẩm
        }),
      });

      if (res.ok) {
        const msg = await res.text();
        if (msg.includes("Added")) {
          alert("✅ Thêm vào giỏ thành công!");
        } else {
          alert("⚠️ " + msg);
        }
      } else {
        const err = await res.text();
        alert("❌ Lỗi thêm vào giỏ: " + err);
      }
    } catch (err) {
      console.error("💥 Add to cart error:", err);
      alert("Không thể thêm vào giỏ, thử lại sau!");
    }
  };

  // 🖼️ Giao diện
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      {/* ✅ Hero section */}
      <section
        className="text-center py-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="bg-black bg-opacity-60 py-16 px-6">
          <h2 className="text-4xl font-bold text-blue-300 mb-4 drop-shadow-lg">
            Khám phá công nghệ tương lai
          </h2>
          <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
            Chào mừng bạn đến với TechHub – điểm đến hàng đầu cho những sản phẩm
            công nghệ sáng tạo nhất.
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md font-semibold shadow-md transition">
            Mua sắm ngay
          </button>
        </div>
      </section>

      {/* ✅ Product section */}
      <section className="px-8 py-12">
        <h3 className="text-2xl font-semibold mb-6 border-b border-gray-700 pb-2">
          Sản phẩm nổi bật
        </h3>

        {loading ? (
          <p className="text-gray-400 text-center">Đang tải sản phẩm...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-[1.02] hover:shadow-blue-900/30 transition"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-48 w-full object-cover"
                />
                <div className="p-4 flex flex-col justify-between h-52">
                  <div>
                    <h4 className="text-lg font-semibold mb-1">{p.name}</h4>
                    <p className="text-gray-400 text-sm mb-3">
                      {p.description}
                    </p>
                  </div>
                  <div>
                    <p className="text-blue-400 font-semibold mb-3">
                      {p.price.toLocaleString()} VND
                    </p>
                    <div className="flex justify-between">
                      <button
                        onClick={() => navigate(`/product/${p.id}`)}
                        className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded-md text-sm transition duration-200"
                      >
                        Xem chi tiết
                      </button>

                      <button
                        onClick={() => handleAddToCart(p.id)}
                        className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded-md text-sm"
                      >
                        Thêm vào giỏ
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
