import { useState } from "react";
import { validateProduct } from "../utils/productHelpers.js";

const EMPTY_FORM = {
  name: "",
  sku: "",
  category: "",
  price: "",
  stock: "",
  status: "active",
};

export default function ProductForm({
  initialValues = EMPTY_FORM,
  categories = [],
  saving = false,
  serverErrors = {},
  onClearServerError,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    name: initialValues.name ?? "",
    sku: initialValues.sku ?? "",
    category: initialValues.category ?? "",
    price: initialValues.price ?? "",
    stock: initialValues.stock ?? "",
    status: initialValues.status ?? "active",
  });
  const [clientErrors, setClientErrors] = useState({});

  const errors = { ...clientErrors, ...serverErrors };

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (clientErrors[name]) {
      setClientErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (serverErrors[name]) {
      onClearServerError?.(name);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (saving) return;

    const nextErrors = validateProduct(form);
    if (Object.keys(nextErrors).length > 0) {
      setClientErrors(nextErrors);
      return;
    }

    setClientErrors({});
    onSubmit({
      name: form.name.trim(),
      sku: form.sku,
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      status: form.status,
    });
  }

  return (
    <form
      className="product-form"
      data-testid="product-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="form-group">
        <label htmlFor="name">Tên sản phẩm</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="Nhập tên sản phẩm"
        />
        {errors.name && (
          <p className="field-error" data-testid="field-error-name">
            {errors.name}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="sku">SKU</label>
        <input
          id="sku"
          name="sku"
          type="text"
          value={form.sku}
          onChange={handleChange}
          placeholder="VD: PHON-001"
        />
        {errors.sku && (
          <p className="field-error" data-testid="field-error-sku">
            {errors.sku}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="category">Danh mục</label>
        <select
          id="category"
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option value="">Chọn danh mục</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="field-error" data-testid="field-error-category">
            {errors.category}
          </p>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="price">Giá (VNĐ)</label>
          <input
            id="price"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            placeholder="VD: 7490000"
          />
          {errors.price && (
            <p className="field-error" data-testid="field-error-price">
              {errors.price}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="stock">Tồn kho</label>
          <input
            id="stock"
            name="stock"
            type="number"
            value={form.stock}
            onChange={handleChange}
            placeholder="VD: 10"
          />
          {errors.stock && (
            <p className="field-error" data-testid="field-error-stock">
              {errors.stock}
            </p>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="status">Trạng thái</label>
        <select
          id="status"
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="active">Đang kinh doanh</option>
          <option value="inactive">Ngừng kinh doanh</option>
        </select>
        {errors.status && (
          <p className="field-error" data-testid="field-error-status">
            {errors.status}
          </p>
        )}
      </div>

      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Huỷ
        </button>
        <button
          type="submit"
          className="btn-primary"
          data-testid="submit-button"
          disabled={saving}
        >
          {saving ? "Đang lưu..." : "Lưu sản phẩm"}
        </button>
      </div>
    </form>
  );
}
