import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import api from "../api/axiosClient.js";
import { useToast } from "../context/ToastContext.jsx";
import ProductForm from "../components/ProductForm.jsx";

export default function ProductFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [categories, setCategories] = useState([]);
  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const [saving, setSaving] = useState(false);
  const [serverErrors, setServerErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setLoadError(null);
      setNotFound(false);

      try {
        const catRes = await api.get("/categories", {
          signal: controller.signal,
        });
        setCategories(catRes.data);

        if (isEdit) {
          const prodRes = await api.get(`/products/${id}`, {
            signal: controller.signal,
          });
          setInitialValues(prodRes.data);
        } else {
          setInitialValues({
            name: "",
            sku: "",
            category: "",
            price: "",
            stock: "",
            status: "active",
          });
        }
      } catch (err) {
        if (axios.isCancel(err) || controller.signal.aborted) return;
        if (err.response?.status === 404) {
          setNotFound(true);
          setLoadError("Không tìm thấy sản phẩm");
        } else {
          setLoadError(
            err.response?.data?.message ||
              err.message ||
              "Không thể tải dữ liệu",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, [id, isEdit, reloadKey]);

  function handleClearServerError(field) {
    setServerErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(payload) {
    if (saving) return;
    setSaving(true);
    setServerErrors({});
    setSubmitError("");

    try {
      if (isEdit) {
        await api.put(`/products/${id}`, payload);
        showToast("Đã cập nhật sản phẩm");
      } else {
        await api.post("/products", payload);
        showToast("Đã thêm sản phẩm");
      }
      navigate("/products");
    } catch (err) {
      const status = err.response?.status;
      const data = err.response?.data;

      if ((status === 400 || status === 409) && data?.field) {
        setServerErrors({ [data.field]: data.message });
      } else if (status === 409) {
        setServerErrors({ sku: data?.message || "SKU đã tồn tại" });
      } else if (status === 404) {
        setSubmitError("Không tìm thấy sản phẩm");
      } else {
        setSubmitError(data?.message || err.message || "Lưu sản phẩm thất bại");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="form-page">
      <div className="top">
        <h1>{isEdit ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h1>
      </div>

      {loading && (
        <div className="state-box" data-testid="loading">
          Đang tải dữ liệu...
        </div>
      )}

      {!loading && loadError && (
        <div className="state-box error-box" data-testid="error-message">
          <p>{loadError}</p>
          <div className="error-actions">
            {!notFound && (
              <button
                type="button"
                className="btn-secondary"
                data-testid="retry-button"
                onClick={() => setReloadKey((k) => k + 1)}
              >
                Thử lại
              </button>
            )}
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate("/products")}
            >
              Quay lại danh sách
            </button>
          </div>
        </div>
      )}

      {!loading && !loadError && initialValues && (
        <div className="card form-card">
          {submitError && (
            <div className="error-banner" data-testid="error-message">
              {submitError}
            </div>
          )}
          <ProductForm
            key={isEdit ? `edit-${id}` : "new"}
            initialValues={initialValues}
            categories={categories}
            saving={saving}
            serverErrors={serverErrors}
            onClearServerError={handleClearServerError}
            onSubmit={handleSubmit}
            onCancel={() => navigate("/products")}
          />
        </div>
      )}
    </section>
  );
}
