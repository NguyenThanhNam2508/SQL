# Hệ thống học SQL dành cho Kỹ sư QC/QA

Đây là một nền tảng học SQL thực hành trực tiếp trên trình duyệt, được thiết kế đặc thù dành cho Kỹ sư Đảm bảo Chất lượng (QA/QC) và Tester. Khóa học tập trung vào các kỹ năng kiểm thử dữ liệu (Data Testing), đối soát hệ thống và phát hiện các loại dữ liệu không hợp lệ (Dirty Data).

---

## 🚀 Tính năng chính

- **Môi trường thực hành Client-Side:** Sử dụng thư viện `sql.js` (WebAssembly) để tạo một cơ sở dữ liệu SQLite ngay trên trình duyệt. Không cần cài đặt hay kết nối Server.
- **Trình soạn thảo mã chuyên dụng:** Tích hợp Monaco Editor hỗ trợ nhận diện cú pháp SQL. Giao diện tùy chỉnh kích thước (Resizable Panels) để thuận tiện cho việc đối chiếu lý thuyết và gỡ lỗi.
- **Minh họa luồng thực thi (Execution Flow):** Hiển thị chi tiết thứ tự xử lý của CSDL (Ví dụ: `FROM → WHERE → SELECT`) giúp người học hiểu rõ bản chất câu lệnh.
- **Hệ thống chấm điểm tự động:** Tự động so khớp mảng dữ liệu (Result-based Validation) để xác nhận kết quả truy vấn của người dùng.
- **Dữ liệu mẫu (Mock Data) giả lập lỗi:** Cơ sở dữ liệu có sẵn các trường hợp lỗi thường gặp như: thiếu dữ liệu (NULL), sai logic (giá trị âm), dữ liệu trùng lặp và lỗi khóa ngoại (Orphan records).

---

## 📚 Lộ trình bài học

Hệ thống cung cấp 13 bài học từ cơ bản đến thực chiến:

1. **Kiến thức Cơ bản:** `SELECT`, `WHERE`.
2. **Kiểm tra dữ liệu:** `IS NULL`, Toán tử so sánh (`<=`, `>=`), `LIKE`.
3. **Thống kê và đối soát nâng cao:** `GROUP BY`, `HAVING`, `ORDER BY`, `LIMIT`, `LEFT JOIN`, `INNER JOIN`.
4. **Luyện tập qua Tình huống (User Story):**
   - *Phát hiện User Spam* (Tạo nhiều đơn hàng trùng mã).
   - *Thống kê Đơn hàng mồ côi* (Đơn hàng không có mã người dùng hợp lệ).
   - *Đối soát dữ liệu VIP* (Lọc và tính toán để bỏ qua các dữ liệu lỗi âm tiền).

---

## 🛠 Công nghệ sử dụng

- **React 19 & Vite**
- **Tailwind CSS v4 & Shadcn UI**
- **@monaco-editor/react**
- **sql.js** (SQLite trên nền WebAssembly)
- **react-resizable-panels**

---

## 🔧 Hướng dẫn cài đặt

1. **Tải dự án về máy:**
   \`\`\`bash
   git clone <repo-url>
   cd sql-qc-mastery
   \`\`\`

2. **Cài đặt thư viện:**
   \`\`\`bash
   npm install
   # Lưu ý: Cài đặt với cờ --legacy-peer-deps nếu gặp xung đột với react-resizable-panels
   \`\`\`

3. **Chạy ứng dụng (Môi trường Dev):**
   \`\`\`bash
   npm run dev
   \`\`\`

4. Mở trình duyệt và truy cập vào địa chỉ \`http://localhost:5173\`. Môi trường học tập đã sẵn sàng.
