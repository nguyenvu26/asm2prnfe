import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`http://103.200.20.149:8017/api/Products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => console.error("❌ Lỗi khi tải sản phẩm:", err));
  }, [id]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const formData = new FormData();
    formData.append("name", product.name);
    formData.append("description", product.description);
    formData.append("price", product.price);
    if (imageFile) formData.append("image", imageFile);

    try {
      const res = await fetch(`http://103.200.20.149:8017/api/Products/${id}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (res.ok) {
        alert("✅ Cập nhật sản phẩm thành công!");
        navigate("/product-manager", { state: { reload: true } });
      } else {
        alert("❌ Không thể cập nhật sản phẩm.");
      }
    } catch (err) {
      console.error("❌ Lỗi khi cập nhật:", err);
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return <p className="text-gray-400 text-center mt-10">Đang tải dữ liệu...</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center py-10">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-2xl">
        <h2 className="text-3xl font-bold text-blue-400 mb-6 text-center">
          ✏️ Chỉnh sửa sản phẩm
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2 font-semibold">Tên sản phẩm</label>
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleChange}
              className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:border-blue-400 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Mô tả</label>
            <textarea
              name="description"
              value={product.description}
              onChange={handleChange}
              rows="4"
              className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:border-blue-400 focus:outline-none"
              required
            ></textarea>
          </div>

          <div>
            <label className="block mb-2 font-semibold">Giá (VND)</label>
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              className="w-full p-3 rounded-md bg-gray-700 border border-gray-600 focus:border-blue-400 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Ảnh sản phẩm</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full bg-gray-700 border border-gray-600 p-2 rounded-md"
            />
            {product.image && (
              <img
                src={product.image}
                alt="Product preview"
                className="mt-4 rounded-lg max-h-60 mx-auto"
              />
            )}
          </div>

          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={() => navigate("/product-manager")}
              className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-md"
            >
              Quay lại
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-md font-semibold disabled:opacity-50"
            >
              {saving ? "Đang lưu..." : "Lưu thay đổi"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
