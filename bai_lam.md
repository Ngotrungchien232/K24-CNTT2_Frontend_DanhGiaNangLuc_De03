# BÀI LÀM – ĐÁNH GIÁ NĂNG LỰC FRONTEND (K24)

- **Mã đề:** 03
- **Họ tên:** Ngô Trung Chiến
- **Lớp:** CNTT1
- **Link repository:** https://github.com/Ngotrungchien232/K24-CNTT2_Frontend_DanhGiaNangLuc_De03
- **Hệ điều hành (Windows/macOS):** Windows
- **Mã commit P2 đã nộp trước phút 90 (gõ `git log --oneline -1`):**
- **Phiên bản Node.js (gõ `node -v`):** v22.16.0

## 4.1. Giao diện danh sách sản phẩm

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục techzone_admin. Đánh dấu `[x]` vào các mục đã làm để tự kiểm tra.

- [x] 4.1.1. Bố cục trang
- [x] 4.1.2. Bảng sản phẩm
- [x] 4.1.3. Định dạng dữ liệu
- [x] 4.1.4. Hiển thị trên điện thoại

## 4.2. Thêm, sửa, xoá sản phẩm qua API

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục techzone_admin.

- [x] 4.2.1. Tải danh sách
- [x] 4.2.2. Form thêm sản phẩm
- [x] 4.2.3. Gửi form
- [x] 4.2.4. Sửa sản phẩm
- [x] 4.2.5. Xoá sản phẩm

## 4.3. Tìm kiếm, lọc và phân trang

> Pha 2 – mức AI-2 (được dùng AI, ghi nhật ký ở Mục 4.3.5).

> Mục 4.3.1 đến 4.3.3 và ý c của Mục 4.3.4 chấm trực tiếp trên mã nguồn.

- [x] 4.3.1. Tìm kiếm và lọc
- [x] 4.3.2. Phân trang
- [x] 4.3.3. Đồng bộ URL

### 4.3.4. Phản biện mã do AI sinh

#### a) Thao tác làm danh sách hiển thị sai

Các bước thao tác:

```text
1. Chạy API ở chế độ chậm bằng lệnh `npm run api:cham` (request có q bắt đầu bằng "dien" trễ 2,5 giây; các request khác trễ 0,1 giây) và gắn hook `src/ai/useProductSearch_ai.js` vào trang danh sách.
2. Mở `/products`, gõ từ khoá "dien" vào ô tìm kiếm và đợi 300ms để gửi request `GET /api/products?q=dien&page=1&limit=12`.
3. Ngay sau khi request "dien" được gửi (trước 2,5 giây), đổi từ khoá trong ô tìm kiếm thành "laptop" và đợi 300ms để gửi request `GET /api/products?q=laptop&page=1&limit=12`.
```

Kết quả hiển thị:

```text
Sau khoảng 0,1 giây từ lúc gửi request thứ hai, danh sách hiển thị đúng các sản phẩm Laptop. Tuy nhiên khoảng 2 giây sau đó, khi request "dien" trả về muộn, danh sách trên trang bị ghi đè thành các sản phẩm "Điện thoại..." mặc dù ô tìm kiếm và URL vẫn đang là "laptop".
```

Kết quả đúng:

```text
Danh sách hiển thị trên trang phải luôn khớp với từ khoá mới nhất ("laptop"); request cũ ("dien") phải bị huỷ hoặc kết quả của nó không được phép ghi đè lên giao diện.
```

#### b) Vì sao hook hiển thị sai

Hook `useProductSearch_ai.js` không sử dụng `AbortController` để huỷ request cũ và không kiểm tra tính hợp lệ của effect khi tham số thay đổi. Khi request gửi trước (`q=dien`) phản hồi chậm hơn request gửi sau (`q=laptop`), lệnh `setData(res.data.data)` của request cũ hoàn thành sau cùng nên đã ghi đè dữ liệu mới (lỗi race condition).

#### c) Hook đã sửa

> Chấm trực tiếp trên file src/hooks/useProductSearch.js và trang danh sách.

### 4.3.5. Nhật ký dùng AI (giữ – sửa – loại bỏ)

> Ghi ít nhất 2 lần dùng AI có ảnh hưởng đến mã nộp. Không dùng AI trong Pha 2 thì xoá bảng và ghi "Không sử dụng AI trong Pha 2".

| Lần | Câu lệnh chính gửi cho AI                                                                                                           | Đoạn mã hoặc ý AI đưa ra (file)                                                                                                                                                              | Quyết định (giữ/sửa/loại bỏ) | Lý do                                                                                                                                                                                                          | Bằng chứng kiểm chứng (chạy thử gì, kết quả)                                                                                                                                                          |
| --- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Viết custom hook useProductSearch dùng AbortController để huỷ request cũ khi tham số đổi và tránh race condition.                   | Tạo `AbortController` trong `useEffect`, truyền `signal` vào `api.get('/products')`, bỏ qua `axios.isCancel(err)` và gọi `controller.abort()` khi cleanup (`src/hooks/useProductSearch.js`). | Sửa                          | Bổ sung kiểm tra `!controller.signal.aborted` trong `finally` trước khi `setLoading(false)` và thêm `reloadKey` cho nút Thử lại / sau khi xoá để request bị huỷ không tắt nhầm trạng thái tải của request mới. | Chạy kiểm thử với `mock-api/server.js --mode cham`: chuyển từ `"dien"` (2,5s) sang `"laptop"` (0,1s), log server ghi nhận request `"dien"` có `aborted: true` và danh sách giữ nguyên kết quả Laptop. |
| 2   | Tư vấn cách kết hợp debounce 300ms cho ô tìm kiếm với `useSearchParams` để hỗ trợ mở URL trực tiếp và bấm Back/Forward trình duyệt. | Tạo hook `useDebounce` (`src/hooks/useDebounce.js`) và đồng bộ giữa `searchText` với `urlQ` từ `useSearchParams` (`src/pages/ProductsPage.jsx`).                                             | Sửa                          | Thêm điều kiện `searchText === debouncedSearch` trước khi cập nhật URL để khi bấm Back/Forward không bị giá trị debounce cũ ghi đè ngược, đồng thời dùng `.trim()` bỏ qua từ khoá chỉ gồm khoảng trắng.        | Chạy test kiểm tra: gõ liên tiếp `"d" -> "di" -> "die" -> "dien"` chỉ gửi 1 request `GET /api/products?q=dien`; mở thẳng URL có tham số và bấm Back/Forward hiển thị khớp URL.                        |
| 3   | Gợi ý CSS responsive cho bảng sản phẩm dưới 768px không bị cuộn ngang ở 375px và khớp mockup.                                       | Chuyển từng dòng `tr` thành thẻ dọc với `td::before` đọc `data-label` và bọc hai nút Sửa/Xoá trong `.action-buttons` (`src/components/ProductRow.jsx`, `src/App.css`).                       | Giữ                          | Bọc hai nút vào cùng một khối giúp nhãn "Thao tác" nằm bên trái và hai nút nằm cạnh nhau bên phải đúng theo `mobile.png`, tránh tràn ngang.                                                                    | Chạy `npm run tu-kiem-tra` đạt 3/3 test và `npx vite build` biên dịch thành công.                                                                                                                     |

## Ghi chú (không tính điểm)

- Từ khoá chỉ có khoảng trắng (ví dụ `"   "`): cắt khoảng trắng bằng `.trim()`; nếu rỗng thì không đưa `q` lên URL và không gọi lại API dư thừa.
- Số trang trên URL không hợp lệ (`page=-3`, `page=0`, `page=abc`): kiểm tra `Number.isInteger(rawPage) && rawPage >= 1`, nếu không đạt thì chuẩn hoá về trang `1`.
- Số trang vượt quá tổng số trang (`page=999`): sau khi tải xong dữ liệu có `total > 0`, tự động dùng `setSearchParams(..., { replace: true })` để đưa về trang cuối hợp lệ (`totalPages`).
