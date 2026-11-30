import { categoryNames } from "../data/sample.js";

export default function ProductRow({ product, onEdit, onDelete }) {
  const active = product.status === "active";
  return (
    <tr data-testid="product-row">
      <td data-label="Tên">{product.name}</td>
      <td data-label="SKU">{product.sku}</td>
      <td data-label="Danh mục">
        {categoryNames[product.category] || product.category}
      </td>
      <td data-label="Giá">{product.price.toLocaleString("vi-VN")} ₫</td>
      <td data-label="Tồn kho">
        {product.stock === 0 ? (
          <span className="red">Hết hàng</span>
        ) : (
          product.stock
        )}
      </td>
      <td data-label="Trạng thái">
        <span
          data-testid="product-status"
          className={active ? "badge green" : "badge"}
        >
          {active ? "Đang bán" : "Ngừng bán"}
        </span>
      </td>
      <td data-label="Thao tác">
        <button
          type="button"
          data-testid="edit-button"
          onClick={() => onEdit?.(product)}
        >
          Sửa
        </button>{" "}
        <button
          type="button"
          className="red"
          data-testid="delete-button"
          onClick={() => onDelete?.(product)}
        >
          Xoá
        </button>
      </td>
    </tr>
  );
}
