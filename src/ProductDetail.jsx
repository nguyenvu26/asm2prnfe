import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://103.200.20.149:8017/api/Products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Không thể tải thông tin sản phẩm");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Lỗi:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-900 text-gray-300">
        Đang tải sản phẩm...
      </div>
    );

  if (!product)
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-900 text-red-400">
        Không tìm thấy sản phẩm.
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-white py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto bg-gray-800 rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        {/* Hình sản phẩm */}
        <div className="bg-gray-900 flex justify-center items-center p-8">
          <img
            src={product.image}
            alt={product.name}
            className="rounded-xl max-h-[480px] w-auto object-contain shadow-lg"
          />
        </div>

        {/* Chi tiết sản phẩm */}
        <div className="p-10 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-blue-400 mb-3">
              {product.name}
            </h1>
            <p className="text-gray-400 text-sm mb-6">
              Mã sản phẩm: <span className="text-gray-300">{product.id}</span>
            </p>

            <h2 className="text-green-400 text-3xl font-semibold mb-6">
              {product.price.toLocaleString()} VND
            </h2>

            <div className="border-t border-gray-700 pt-4">
              <h3 className="text-xl font-semibold text-gray-200 mb-3">
                Mô tả sản phẩm
              </h3>
              <p className="text-gray-400 leading-relaxed text-justify">
                {product.description || "Sản phẩm chưa có mô tả chi tiết."}
              </p>
            </div>
          </div>

          {/* Nút hành động */}
          <div className="flex gap-4 mt-8">
            <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold shadow-md transition">
              🛒 Thêm vào giỏ hàng
            </button>
            <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition">
              💬 Liên hệ người bán
            </button>
          </div>
        </div>
      </div>

      {/* Thông tin phụ / Gợi ý */}
      <div className="max-w-6xl mx-auto mt-12 text-center text-gray-400 text-sm">
        <p>
          Sản phẩm thuộc hệ thống <span className="text-blue-400">Recloop Mart</span> —
          nơi giao thương hàng đầu cho cộng đồng người dùng công nghệ.
        </p>
      </div>
    </div>
  );
}
