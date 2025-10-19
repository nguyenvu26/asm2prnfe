import React, { useEffect, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

export default function Layout() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Đã đăng xuất!");
    navigate("/login");
    
  };

  return (
   <div className="min-h-screen bg-gray-900 text-white font-sans relative z-[1]">

      {/* ✅ Navbar (dùng chung cho toàn bộ app) */}
      <nav className="flex justify-between items-center px-8 py-4 bg-gray-800 shadow-lg">
        <h1 className="text-2xl font-bold text-blue-400">TechHub</h1>

        {!isLoggedIn ? (
          <div className="flex gap-6">
            <Link to="/" className="hover:text-blue-400 transition">
              Trang chủ
            </Link>
            <Link to="/login" className="hover:text-blue-400 transition">
              Đăng nhập
            </Link>
            <Link to="/register" className="hover:text-blue-400 transition">
              Đăng ký
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-6">
            <Link to="/" className="hover:text-blue-400 transition">
              Trang chủ
            </Link>
            <Link to="/cart" className="hover:text-blue-400 transition">
              Giỏ hàng
            </Link>
            <Link to="/orders" className="hover:text-blue-400 transition">
              Đơn hàng
            </Link>
            <Link to="/profile" className="hover:text-blue-400 transition">
              Hồ sơ
            </Link>

            <Link
              to="/product-manager"
              className="border border-blue-400 text-blue-400 hover:bg-blue-500 hover:text-white px-3 py-1 rounded-md text-sm transition"
            >
              Quản lý sản phẩm
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 hover:text-red-400 transition"
            >
              <i className="fa-solid fa-right-from-bracket"></i> Đăng xuất
            </button>

            <img
              src="https://res.cloudinary.com/dwyktmnqb/image/upload/v1760517241/schand_user_avatars/smuaftums6p8pd8yzyih.jpg"
              alt="User Avatar"
              className="w-10 h-10 rounded-full border-2 border-blue-400 object-cover"
            />
          </div>
        )}
      </nav>

      {/* ✅ Outlet để hiển thị trang con */}
      <div>
        <Outlet />
      </div>

      {/* ✅ Footer dùng chung */}
      <footer className="bg-gray-800 py-6 text-center text-gray-400 text-sm mt-10">
        <p>© 2025 TechHub. All rights reserved.</p>
      </footer>
    </div>
  );
}
