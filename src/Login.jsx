import React, { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://103.200.20.149:8017/api/Auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Đăng nhập thất bại!");
      }

      const data = await res.json();
      localStorage.setItem("token", data.token);
      alert("Đăng nhập thành công!");
      window.location.href = "/";
    } catch (err) {
      console.error("❌ Lỗi đăng nhập:", err);
      setError("Email hoặc mật khẩu không đúng!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 relative z-[9999]">
      {/* form box */}
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md relative z-[10000] pointer-events-auto">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Đăng nhập
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Chào mừng trở lại! Vui lòng nhập thông tin đăng nhập của bạn.
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* email */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Nhập email của bạn"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* password */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700">
              Mật khẩu
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Nhập mật khẩu của bạn"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* error */}
          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          {/* submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            } text-white font-medium py-2 rounded-lg transition`}
          >
            {loading ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Chưa có tài khoản?{" "}
          <a href="/register" className="text-blue-600 hover:underline">
            Đăng ký
          </a>
        </p>
          <div className="text-center mt-4">
          <a
            href="/"
            className="inline-block text-blue-500 hover:text-blue-700 text-sm font-medium transition"
          >
            ⬅️ Quay về trang chủ
          </a>
        </div>
      </div>
    </div>
  );
}
