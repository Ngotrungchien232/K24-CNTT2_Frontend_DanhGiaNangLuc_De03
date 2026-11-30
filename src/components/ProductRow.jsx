import { categoryNames as defaultCategoryNames } from "../data/sample.js";
import { formatPrice } from "../utils/productHelpers.js";

export default function ProductRow({
  product,
  categoryNames = defaultCategoryNames,
  onEdit,
  onDelete,
}) {
  const isActive = product.status === "active";

  return (
    <tr data-testid="product-row">
      <td data-label="Tên" className="cell-name">
        {product.name}
      </td>
      <td data-label="SKU">{product.sku}</td>
      <td data-label="Danh mục">
        {categoryNames[product.category] || product.category}
      </td>
      <td data-label="Giá">{formatPrice(product.price)}</td>
      <td data-label="Tồn kho">
        {product.stock === 0 ? (
          <span className="stock-empty">Tạm hết</span>
        ) : (
          product.stock
        )}
      </td>
      <td data-label="Trạng thái">
        <span
          data-testid="product-status"
          className={isActive ? "badge badge-active" : "badge badge-inactive"}
        >
          {isActive ? "Đang kinh doanh" : "Ngừng kinh doanh"}
        </span>
      </td>
      <td data-label="Thao tác">
        <div className="action-buttons">
          <button
            type="button"
            className="btn-action"
            data-testid="edit-button"
            onClick={() => onEdit?.(product)}
          >
            Sửa
          </button>
          <button
            type="button"
            className="btn-action btn-delete"
            data-testid="delete-button"
            onClick={() => onDelete?.(product)}
          >
            Xoá
          </button>
        </div>
      </td>
    </tr>
  );
}
