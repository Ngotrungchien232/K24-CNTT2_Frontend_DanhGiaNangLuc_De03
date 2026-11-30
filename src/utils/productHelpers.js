const SKU_REGEX = /^[A-Z]{4}-\d{3}$/;

export function formatPrice(price) {
  return `${new Intl.NumberFormat("vi-VN").format(Number(price) || 0)} ₫`;
}

export function validateProduct(form) {
  const errors = {};
  const name = String(form.name ?? "").trim();
  if (name.length < 3 || name.length > 100) {
    errors.name = "Tên sản phẩm phải từ 3 đến 100 ký tự";
  }

  const sku = String(form.sku ?? "");
  if (!sku) {
    errors.sku = "Vui lòng nhập mã SKU";
  } else if (!SKU_REGEX.test(sku)) {
    errors.sku = "SKU phải đúng định dạng ABCD-123";
  }

  if (!form.category) {
    errors.category = "Vui lòng chọn danh mục";
  }

  const priceStr = String(form.price ?? "").trim();
  const price = Number(priceStr);
  if (priceStr === "" || Number.isNaN(price) || price <= 0) {
    errors.price = "Giá sản phẩm phải là số lớn hơn 0";
  }

  const stockStr = String(form.stock ?? "").trim();
  const stock = Number(stockStr);
  if (
    stockStr === "" ||
    Number.isNaN(stock) ||
    !Number.isInteger(stock) ||
    stock < 0
  ) {
    errors.stock = "Tồn kho phải là số nguyên không âm";
  }

  if (!["active", "inactive"].includes(form.status)) {
    errors.status = "Trạng thái không hợp lệ";
  }

  return errors;
}
