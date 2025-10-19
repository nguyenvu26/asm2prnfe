import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: null,
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      const file = files[0];
      setFormData({ ...formData, image: file });
      setPreview(URL.createObjectURL(file));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Bạn cần đăng nhập trước khi đăng sản phẩm!");
      navigate("/login");
      return;
    }

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("price", formData.price);
    if (formData.image) data.append("image", formData.image);

    try {
      setLoading(true);
      const res = await fetch("http://103.200.20.149:8017/api/Products", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: data,
      });

      if (res.ok) {
        alert("✅ Đăng sản phẩm thành công!");
        navigate("/product-manager", { state: { reload: true } });
      } else {
        const err = await res.text();
        alert("❌ Lỗi khi đăng sản phẩm: " + err);
      }
    } catch (error) {
      console.error(error);
      alert("❌ Đã xảy ra lỗi!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-10">
      <div className="max-w-2xl mx-auto bg-gray-800 p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-blue-400 mb-6 text-center">
          Thêm sản phẩm mới
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-gray-300 mb-1">Tên sản phẩm</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-2 rounded-md bg-gray-700 border border-gray-600 focus:border-blue-400 outline-none"
              placeholder="Nhập tên sản phẩm..."
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-1">Mô tả</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full p-2 rounded-md bg-gray-700 border border-gray-600 focus:border-blue-400 outline-none"
              placeholder="Nhập mô tả chi tiết..."
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-1">Giá (VND)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              className="w-full p-2 rounded-md bg-gray-700 border border-gray-600 focus:border-blue-400 outline-none"
              placeholder="Nhập giá sản phẩm..."
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Ảnh sản phẩm</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="block w-full text-sm text-gray-300"
            />
            {preview && (
              <img
                src={preview}
                alt="preview"
                className="mt-3 w-full rounded-lg border border-gray-600 object-cover"
              />
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md font-semibold transition disabled:opacity-50"
          >
            {loading ? "Đang đăng..." : "Đăng sản phẩm"}
          </button>
        </form>
      </div>
    </div>
  );
}
