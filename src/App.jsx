// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).
// Xoá đoạn return bên dưới khi bắt đầu làm bài.

import { useState } from "react";
import "./App.css";
import ProductTable from "./components/ProductTable.jsx";
import AddProductForm from "./components/AddProductForm.jsx";
import sampleProducts from "./data/sample.js";

export default function App() {
  const [products, setProducts] = useState(sampleProducts);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddProduct = (newProduct) => {
    setProducts([...products, newProduct]);
    setShowAddForm(false);
  };

  return (
    <div>
      <header className="header">TechZone Admin</header>
      <main className="main">
        <div className="top">
          <h1>Sản phẩm</h1>
          <button
            type="button"
            className="blue"
            onClick={() => setShowAddForm(true)}
          >
            Thêm sản phẩm
          </button>
        </div>
        {showAddForm && <AddProductForm onAdd={handleAddProduct} />}
        <div className="toolbar"></div>
        <div className="filter">
          <input
            type="text"
            placeholder="Tìm kiếm theo tên, SKU, danh mục..."
          />
          <select>
            <option value="">Tất cả danh mục</option>
            <option value="phone">Điện thoại</option>
            <option value="laptop">Laptop</option>
            <option value="tablet">Máy tính bảng</option>
            <option value="audio">Tai nghe</option>
            <option value="watch">Đồng hồ thông minh</option>
          </select>
        </div>
        <div className="summary">
          Hiển thị 1-10 trong tổng số {products.length} sản phẩm
        </div>
        <ProductTable products={products} />
      </main>
    </div>
  );
}
