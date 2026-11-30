import { useState } from "react";

export default function AddProductForm({ onAdd }) {
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [status, setStatus] = useState("active");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      name,
      sku,
      category,
      price: Number(price),
      stock: Number(stock),
      status,
    };
    onAdd(newProduct);

    // làm sạch
    setName("");
    setSku("");
    setCategory("");
    setPrice("");
    setStock("");
    setStatus("active");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Tên sản phẩm"
        required
      />
      <input
        type="text"
        value={sku}
        onChange={(e) => setSku(e.target.value)}
        placeholder="SKU"
        required
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      >
        <option value="">Chọn danh mục</option>
        <option value="phone">Điện thoại</option>
        <option value="laptop">Laptop</option>
        <option value="tablet">Máy tính bảng</option>
        <option value="audio">Tai nghe</option>
        <option value="watch">Đồng hồ thông minh</option>
      </select>
      <input
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Giá"
        required
      />
      <input
        type="number"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        placeholder="Tồn kho"
        required
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        required
      >
        <option value="active">Đang bán</option>
        <option value="inactive">Ngừng bán</option>
      </select>
      <button type="submit">Thêm sản phẩm</button>
    </form>
  );
}
