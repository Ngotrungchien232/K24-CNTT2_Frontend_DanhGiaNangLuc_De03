import { useEffect, useState } from "react";
import axios from "axios";
import api from "../api/axiosClient.js";

export default function useProductSearch({
  q = "",
  category = "",
  status = "",
  page = 1,
  limit = 12,
} = {}) {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get("/products", {
          params: { q, category, status, page, limit },
          signal: controller.signal,
        });
        setData(res.data.data);
        setTotal(res.data.total);
      } catch (err) {
        if (axios.isCancel(err) || controller.signal.aborted) return;
        setError(
          err.response?.data?.message ||
            err.message ||
            "Không thể tải danh sách sản phẩm",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, [q, category, status, page, limit, reloadKey]);

  function refresh() {
    setReloadKey((prev) => prev + 1);
  }

  return { data, total, loading, error, refresh };
}
