import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

import Layout from "./components/Layout.jsx";
import App from "./App.jsx";
import Register from "./Register.jsx";
import Login from "./Login.jsx";
import ProductManager from "./ProductManager.jsx";
import ProductDetail from "./ProductDetail.jsx";
import AddProduct from "./AddProduct.jsx";
import EditProduct from "./EditProduct.jsx";
import Cart from "./Cart.jsx";
import OrderList from "./OrderList";
import OrderDetail from "./OrderDetail";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
            <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        {/* ✅ Layout bao ngoài (navbar + footer) */}
        <Route element={<Layout />}>
          <Route path="/" element={<App />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
<Route path="/product-manager" element={<ProductManager key={Date.now()} />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/edit-product/:id" element={<EditProduct />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<OrderList />} />
          <Route path="/orders/:id" element={<OrderDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
