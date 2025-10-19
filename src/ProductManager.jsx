import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function ProductManager() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null); // ✅ ID sản phẩm đang chờ xóa
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  // ✅ Lấy danh sách sản phẩm của người dùng
  const fetchProducts = () => {
    if (!token) return;
    setLoading(true);

    fetch("http://103.200.20.149:8017/api/Products/my-products", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Lỗi khi tải sản phẩm của bạn");
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, [token, location.state?.reload]);

  // ✅ Xử lý xóa sản phẩm
  const confirmDelete = async () => {
    if (!deleteId) return;

    try {
      const res = await fetch(`http://103.200.20.149:8017/api/Products/${deleteId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setProducts(products.filter((p) => p.id !== deleteId));
        setDeleteId(null);
      } else {
        alert("❌ Không thể xóa sản phẩm.");
      }
    } catch (err) {
      console.error("❌ Lỗi khi xóa:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white px-8 py-10 relative">
      <h1 className="text-3xl font-bold mb-8 text-blue-400 text-center">
        Quản lý sản phẩm của bạn
      </h1>

      {/* ✅ Nút thêm sản phẩm */}
      <div className="text-center mb-8">
        <button
          onClick={() => navigate("/add-product")}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition"
        >
          + Thêm sản phẩm mới
        </button>
      </div>

      {loading ? (
        <p className="text-gray-400 text-center">Đang tải sản phẩm...</p>
      ) : products.length === 0 ? (
        <p className="text-gray-400 text-center">Bạn chưa đăng sản phẩm nào.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-[1.02] transition-transform duration-200"
            >
              <img src={p.image} alt={p.name} className="h-52 w-full object-cover" />
              <div className="p-5 flex flex-col justify-between">
                <div>
                  <h4 className="text-lg font-semibold mb-1">{p.name}</h4>
                  <p className="text-gray-400 text-sm mb-2">{p.description}</p>
                  <p className="text-blue-400 font-semibold mb-4 text-lg">
                    {p.price.toLocaleString()} VND
                  </p>
                </div>

                <div className="flex justify-between gap-3 mt-2">
                  <button
                    onClick={() => navigate(`/product/${p.id}`)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md transition"
                  >
                    Xem chi tiết
                  </button>

                  <button
                    onClick={() => navigate(`/edit-product/${p.id}`)}
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-2 rounded-md transition"
                  >
                    Sửa
                  </button>

                  <button
                    onClick={() => setDeleteId(p.id)} // ✅ Gọi modal
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-2 rounded-md transition"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ✅ Modal xác nhận xóa */}
      {deleteId && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition">
          <div className="bg-gray-800 rounded-xl p-6 shadow-2xl w-[90%] max-w-md text-center">
            <h2 className="text-2xl font-bold text-red-400 mb-3">
              Xóa sản phẩm này?
            </h2>
            <p className="text-gray-300 mb-6">
              Bạn có chắc muốn xóa sản phẩm này khỏi danh sách không?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={confirmDelete}
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-md font-semibold transition"
              >
                Xác nhận
              </button>
              <button
                onClick={() => setDeleteId(null)}
                className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded-md transition"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
