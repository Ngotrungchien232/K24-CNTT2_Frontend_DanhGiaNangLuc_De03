// Tự kiểm tra nhanh Mục 4.1 (không sửa). Chạy: npm run tu-kiem-tra
// Chỉ kiểm tra vài trường hợp cơ bản. Đạt hết ở đây chưa chắc được đủ điểm.
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import sampleproducts from "../src/data/sample.js";

const components = import.meta.glob("../src/components/*.jsx", { eager: true });
const productTable = components["../src/components/productTable.jsx"]?.default;

describe("Mục 4.1 – tự kiểm tra", () => {
  it("Có component productTable trong src/components/productTable.jsx", () => {
    expect(
      productTable,
      "Chưa có src/components/productTable.jsx (export default)",
    ).toBeTypeOf("function");
  });

  it('productTable hiển thị đủ 8 sản phẩm mẫu (data-testid="product-row")', () => {
    if (!productTable) return expect.fail("Chưa có productTable");
    render(
      <MemoryRouter>
        <productTable products={sampleproducts} />
      </MemoryRouter>,
    );
    expect(screen.getAllByTestId("product-row")).toHaveLength(8);
  });

  it('Có nhãn trạng thái (data-testid="product-status")', () => {
    if (!productTable) return expect.fail("Chưa có productTable");
    render(
      <MemoryRouter>
        <productTable products={sampleproducts} />
      </MemoryRouter>,
    );
    expect(screen.getAllByTestId("product-status").length).toBeGreaterThan(0);
  });
});
