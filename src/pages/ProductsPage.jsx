import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import api from "../api/axiosClient.js";
import { categoryNames as defaultCategoryNames } from "../data/sample.js";
import { useToast } from "../context/ToastContext.jsx";
import useDebounce from "../hooks/useDebounce.js";
import useProductSearch from "../hooks/useProductSearch.js";
import ProductTable from "../components/ProductTable.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";

const PAGE_LIMIT = 12;

export default function ProductsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();

  const urlQ = (searchParams.get("q") ?? "").trim();
  const urlCategory = searchParams.get("category") ?? "";
  const urlStatus = searchParams.get("status") ?? "";
  const rawPage = Number(searchParams.get("page"));
  const urlPage = Number.isInteger(rawPage) && rawPage >= 1 ? rawPage : 1;

  const [searchText, setSearchText] = useState(searchParams.get("q") ?? "");
  const debouncedSearch = useDebounce(searchText, 300);

  const [categories, setCategories] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    api
      .get("/categories", { signal: controller.signal })
      .then((res) => setCategories(res.data))
      .catch((err) => {
        if (axios.isCancel(err) || controller.signal.aborted) return;
      });
    return () => controller.abort();
  }, []);

  const categoryMap = { ...defaultCategoryNames };
  for (const cat of categories) {
    categoryMap[cat.id] = cat.name;
  }

  function updateParams(patch, options = {}) {
    const next = new URLSearchParams();
    const nextQ = patch.q !== undefined ? patch.q : urlQ;
    const nextCategory =
      patch.category !== undefined ? patch.category : urlCategory;
    const nextStatus = patch.status !== undefined ? patch.status : urlStatus;
    const nextPage = patch.page !== undefined ? patch.page : urlPage;

    if (nextQ) next.set("q", nextQ);
    if (nextCategory) next.set("category", nextCategory);
    if (nextStatus) next.set("status", nextStatus);
    if (nextPage > 1) next.set("page", String(nextPage));

    setSearchParams(next, options);
  }

  // Đồng bộ từ URL vào ô tìm kiếm khi mở link trực tiếp hoặc bấm Back/Forward
  useEffect(() => {
    setSearchText(urlQ);
  }, [urlQ]);

  // Chỉ cập nhật URL sau khi người dùng ngừng gõ 300ms
  useEffect(() => {
    if (searchText !== debouncedSearch) return;
    const trimmed = debouncedSearch.trim();
    if (trimmed === urlQ) return;
    updateParams({ q: trimmed, page: 1 });
  }, [debouncedSearch, searchText, urlQ]);

  const {
    data: products,
    total,
    loading,
    error,
    refresh,
  } = useProductSearch({
    q: urlQ,
    category: urlCategory,
    status: urlStatus,
    page: urlPage,
    limit: PAGE_LIMIT,
  });

  const totalPages = Math.max(1, Math.ceil(total / PAGE_LIMIT));

  // Đưa trang vượt quá tổng số trang trên URL về trang cuối hợp lệ
  useEffect(() => {
    if (!loading && !error && total > 0 && urlPage > totalPages) {
      updateParams({ page: totalPages }, { replace: true });
    }
  }, [loading, error, total, urlPage, totalPages]);

  function handleCategoryChange(e) {
    updateParams({ category: e.target.value, page: 1 });
  }

  function handleStatusChange(e) {
    updateParams({ status: e.target.value, page: 1 });
  }

  function handlePageChange(nextPage) {
    if (nextPage < 1 || nextPage > totalPages) return;
    updateParams({ page: nextPage });
  }

  async function handleConfirmDelete() {
    if (!deleteTarget || deleting) return;
    setDeleting(true);
    try {
      await api.delete(`/products/${deleteTarget.id}`);
      setDeleteTarget(null);
      showToast("Đã xoá sản phẩm");
      if (products.length === 1 && urlPage > 1) {
        updateParams({ page: urlPage - 1 }, { replace: true });
      } else {
        refresh();
      }
    } catch (err) {
      setDeleteTarget(null);
      showToast(err.response?.data?.message || "Xoá sản phẩm thất bại");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <section>
      <div className="top">
        <h1>Sản phẩm</h1>
        <button
          type="button"
          className="btn-primary"
          data-testid="add-button"
          onClick={() => navigate("/products/new")}
        >
          Thêm sản phẩm
        </button>
      </div>

      <div className="toolbar">
        <input
          type="text"
          className="search-input"
          data-testid="search-input"
          placeholder="Tìm theo tên hoặc SKU..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <div className="filters">
          <select
            aria-label="Lọc theo danh mục"
            data-testid="category-filter"
            value={urlCategory}
            onChange={handleCategoryChange}
          >
            <option value="">Tất cả</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <select
            aria-label="Lọc theo trạng thái"
            data-testid="status-filter"
            value={urlStatus}
            onChange={handleStatusChange}
          >
            <option value="">Tất cả</option>
            <option value="active">Đang kinh doanh</option>
            <option value="inactive">Ngừng kinh doanh</option>
          </select>
        </div>
      </div>

      {loading && (
        <div className="state-box" data-testid="loading">
          Đang tải dữ liệu...
        </div>
      )}

      {!loading && error && (
        <div className="state-box error-box" data-testid="error-message">
          <p>{error}</p>
          <button
            type="button"
            className="btn-secondary"
            data-testid="retry-button"
            onClick={refresh}
          >
            Thử lại
          </button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="state-box" data-testid="empty-state">
          Không có sản phẩm nào.
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <>
          <ProductTable
            products={products}
            categoryNames={categoryMap}
            onEdit={(product) => navigate(`/products/${product.id}/edit`)}
            onDelete={(product) => setDeleteTarget(product)}
          />
          <div className="pagination" data-testid="pagination">
            <button
              type="button"
              className="btn-secondary"
              data-testid="page-prev"
              disabled={urlPage <= 1}
              onClick={() => handlePageChange(urlPage - 1)}
            >
              Trước
            </button>
            <span className="page-info" data-testid="page-current">
              {urlPage} / {totalPages}
            </span>
            <button
              type="button"
              className="btn-secondary"
              data-testid="page-next"
              disabled={urlPage >= totalPages}
              onClick={() => handlePageChange(urlPage + 1)}
            >
              Sau
            </button>
          </div>
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Xác nhận xoá sản phẩm"
        message={
          deleteTarget
            ? `Bạn có chắc muốn xoá "${deleteTarget.name}" (${deleteTarget.sku})?`
            : ""
        }
        deleting={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </section>
  );
}
