export const lessons = [
  {
    id: "basic-1",
    title: "1. Lấy dữ liệu cơ bản (SELECT)",
    level: "Cơ bản",
    description: `## Tư duy Ngôn ngữ
> "Tôi muốn LẤY TẤT CẢ thông tin (SELECT *) TỪ (FROM) bảng danh sách người dùng (users)."

## Công thức & Luồng thực thi
**Công thức:**
\`\`\`sql
SELECT * FROM ten_bang;
\`\`\`
**Luồng thực thi:** 
Máy tính sẽ tìm bảng dữ liệu ở \`FROM\` trước để xác định nguồn dữ liệu, sau đó mới thực hiện lệnh \`SELECT\` để nhặt các dữ liệu cần thiết ra.

## Chú thích chi tiết
- \`SELECT\`: Hành động ra lệnh cho máy chủ lấy dữ liệu.
- \`*\`: Ký tự đại diện mang ý nghĩa "tất cả các cột".
- \`FROM\`: Chỉ định nguồn dữ liệu (lấy từ bảng nào).
- \`ten_bang\`: Tên của bảng chứa dữ liệu (ví dụ: \`users\`).

## Ví dụ Minh họa
**Input (Bảng \`users\`)**
| id | name | role |
|---|---|---|
| 1 | Nguyen Van A | admin |

**Output (Kết quả của \`SELECT *\`)**
| id | name | role |
|---|---|---|
| 1 | Nguyen Van A | admin |

## Lưu ý kỹ thuật
- **Lỗi cú pháp phổ biến:** Gõ sai tên bảng (ví dụ gõ \`user\` thay vì \`users\`), dẫn đến lỗi "Table does not exist".
- **Clean Code:** Viết hoa các từ khóa SQL (\`SELECT\`, \`FROM\`) và viết thường tên bảng/cột.

---
### 🎯 Nhiệm vụ của bạn:
Viết câu lệnh SQL để lấy tất cả các cột và dữ liệu từ bảng \`users\`.`,
    defaultQuery: "",
    hintQuery: "-- Gợi ý: Hãy dùng lệnh SELECT * kết hợp với bảng users.",
    solutionQuery: "SELECT * FROM users;",
    executionFlow: "Execution Flow: FROM (1) → SELECT (2)"
  },
  {
    id: "basic-2",
    title: "2. Lọc dữ liệu cụ thể (WHERE)",
    level: "Cơ bản",
    description: `## Tư duy Ngôn ngữ
> "Tôi muốn LẤY TẤT CẢ thông tin (SELECT *) TỪ (FROM) bảng người dùng (users), NƠI MÀ (WHERE) vai trò là admin (role = 'admin')."

## Công thức & Luồng thực thi
**Công thức:**
\`\`\`sql
SELECT * FROM ten_bang WHERE ten_cot = 'gia_tri';
\`\`\`
**Luồng thực thi:** 
1. \`FROM\`: Xác định bảng chứa dữ liệu.
2. \`WHERE\`: Lọc qua từng dòng, chỉ giữ lại những dòng thỏa mãn điều kiện.
3. \`SELECT\`: Hiển thị dữ liệu từ những dòng đã lọc.

## Chú thích chi tiết
- \`WHERE\`: Mệnh đề lọc dữ liệu. Không có nó, bạn sẽ lấy toàn bộ dữ liệu.
- \`=\`: Toán tử so sánh bằng. 
- \`'admin'\`: Chuỗi ký tự (String) phải được bọc trong cặp dấu nháy đơn.

## Ví dụ Minh họa
**Input**
| id | name | role |
|---|---|---|
| 1 | Nguyen Van A | user |
| 2 | Tran Thi B | admin |

**Output**
| id | name | role |
|---|---|---|
| 2 | Tran Thi B | admin |

## Lưu ý kỹ thuật
- **Lỗi cú pháp phổ biến:** Quên dấu nháy đơn khi so sánh chuỗi (ví dụ: \`WHERE role = admin\`). Hệ thống sẽ nhầm \`admin\` là tên một cột khác và báo lỗi "column admin does not exist".

---
### 🎯 Nhiệm vụ của bạn:
Lấy ra danh sách các người dùng có quyền quản trị (\`role\` là 'admin') trong bảng \`users\`.`,
    defaultQuery: "",
    hintQuery: "-- Gợi ý: Dùng mệnh đề WHERE role = 'admin'",
    solutionQuery: "SELECT * FROM users WHERE role = 'admin';",
    executionFlow: "Execution Flow: FROM (1) → WHERE (2) → SELECT (3)"
  },
  {
    id: "qc-1",
    title: "3. Kiểm tra trường bắt buộc (IS NULL)",
    level: "Trung cấp (Trọng tâm QC)",
    description: `## Tư duy Ngôn ngữ
> "Tôi muốn LẤY TẤT CẢ thông tin (SELECT *) TỪ (FROM) bảng người dùng (users), NƠI MÀ (WHERE) số điện thoại bị bỏ trống (phone_number IS NULL)."

## Công thức & Luồng thực thi
**Công thức:**
\`\`\`sql
SELECT * FROM ten_bang WHERE ten_cot IS NULL;
\`\`\`
**Luồng thực thi:** 
1. \`FROM\`: Tìm bảng chứa dữ liệu.
2. \`WHERE\`: Giữ lại các dòng bị thiếu dữ liệu ở cột chỉ định.
3. \`SELECT\`: Hiển thị kết quả.

## Chú thích chi tiết
- \`IS NULL\`: Từ khóa kiểm tra trạng thái vô định (trống hoàn toàn). Trạng thái NULL hoàn toàn khác với số 0 hay chuỗi rỗng "".

## Ví dụ Minh họa
**Input**
| id | name | phone_number |
|---|---|---|
| 1 | Nguyen Van A | 0901234567 |
| 2 | Hoang Van E | NULL |

**Output**
| id | name | phone_number |
|---|---|---|
| 2 | Hoang Van E | NULL |

## Lưu ý kỹ thuật
- **Lỗi cú pháp:** Viết \`phone_number = NULL\` thay vì \`phone_number IS NULL\`. Phép so sánh \`=\` với NULL sẽ luôn trả về sai.

---
### 🎯 Nhiệm vụ của bạn:
Hãy tìm tất cả các người dùng bị thiếu số điện thoại (\`phone_number\` là NULL) trong bảng \`users\`.`,
    defaultQuery: "",
    hintQuery: "-- Gợi ý: Dùng mệnh đề WHERE kết hợp với từ khóa IS NULL",
    solutionQuery: "SELECT * FROM users WHERE phone_number IS NULL;",
    executionFlow: "Execution Flow: FROM (1) → WHERE (2) → SELECT (3)"
  },
  {
    id: "qc-2",
    title: "4. Kiểm tra giá trị biên (Toán tử)",
    level: "Trung cấp (Trọng tâm QC)",
    description: `## Tư duy Ngôn ngữ
> "Tôi muốn LẤY TẤT CẢ thông tin (SELECT *) TỪ (FROM) bảng đơn hàng (orders), NƠI MÀ (WHERE) tổng tiền nhỏ hơn hoặc bằng 0 (total_amount <= 0)."

## Công thức & Luồng thực thi
**Công thức:**
\`\`\`sql
SELECT * FROM ten_bang WHERE ten_cot <= gia_tri;
\`\`\`
**Luồng thực thi:** 
1. \`FROM\`: Tìm bảng chứa dữ liệu.
2. \`WHERE\`: Giữ lại các dòng thỏa mãn biểu thức toán học.
3. \`SELECT\`: Hiển thị kết quả.

## Chú thích chi tiết
- \`<=\`: Toán tử so sánh nhỏ hơn hoặc bằng. Tương tự có \`>=\`, \`<\`, \`>\`, \`<>\` (khác).

## Ví dụ Minh họa
**Input**
| id | order_code | total_amount |
|---|---|---|
| 1 | ORD-001 | 250.00 |
| 2 | ORD-004 | -50.00 |
| 3 | ORD-005 | 0.00 |

**Output**
| id | order_code | total_amount |
|---|---|---|
| 2 | ORD-004 | -50.00 |
| 3 | ORD-005 | 0.00 |

## Lưu ý kỹ thuật
- **Lỗi cú pháp:** Khi test giá trị biên, nên gom luôn dấu \`=\` (tức \`<=\` hoặc \`>=\`) để bắt triệt để lỗi. Tránh viết \`< 0 OR = 0\`.

---
### 🎯 Nhiệm vụ của bạn:
Hãy tìm các hóa đơn trong bảng \`orders\` có tổng tiền (\`total_amount\`) bé hơn hoặc bằng 0.`,
    defaultQuery: "",
    hintQuery: "-- Gợi ý: Truy vấn bảng orders, điều kiện total_amount <= 0",
    solutionQuery: "SELECT * FROM orders WHERE total_amount <= 0;",
    executionFlow: "Execution Flow: FROM (1) → WHERE (2) → SELECT (3)"
  },
  {
    id: "qc-3",
    title: "5. Tìm kiếm chuỗi (LIKE)",
    level: "Trung cấp (Trọng tâm QC)",
    description: `## Tư duy Ngôn ngữ
> "Tôi muốn LẤY TẤT CẢ thông tin (SELECT *) TỪ (FROM) bảng người dùng (users), NƠI MÀ (WHERE) email CÓ CHỨA ĐUÔI (LIKE '%@gmail.com')."

## Công thức & Luồng thực thi
**Công thức:**
\`\`\`sql
SELECT * FROM ten_bang WHERE ten_cot LIKE 'mau_chuoi%';
\`\`\`
**Luồng thực thi:** 
1. \`FROM\`: Tìm bảng chứa dữ liệu.
2. \`WHERE\`: Sử dụng thuật toán so khớp chuỗi để lọc các dòng khớp với quy tắc \`LIKE\`.
3. \`SELECT\`: Hiển thị kết quả.

## Chú thích chi tiết
- \`LIKE\`: Từ khóa dùng để tìm kiếm theo mẫu (Pattern Matching).
- \`%\`: Dấu đại diện cho "bất kỳ chuỗi ký tự nào". 
  - \`'%@gmail.com'\`: Nghĩa là chuỗi kết thúc bằng '@gmail.com'.
  - \`'Nguyen%'\`: Nghĩa là chuỗi bắt đầu bằng chữ 'Nguyen'.

## Ví dụ Minh họa
**Input**
| id | name | email |
|---|---|---|
| 1 | Nguyen A | a@gmail.com |
| 2 | Le B | b@yahoo.com |

**Output**
| id | name | email |
|---|---|---|
| 1 | Nguyen A | a@gmail.com |

## Lưu ý kỹ thuật
- **Lỗi cú pháp:** Quên dùng dấu \`%\` khi chạy lệnh \`LIKE\`, khiến lệnh \`LIKE\` hoạt động giống hệt lệnh \`=\` thông thường.

---
### 🎯 Nhiệm vụ của bạn:
Lấy ra danh sách các user có email đăng ký thuộc hệ thống Gmail (\`email\` có đuôi là \`@gmail.com\`).`,
    defaultQuery: "",
    hintQuery: "-- Gợi ý: Dùng email LIKE '%@gmail.com'",
    solutionQuery: "SELECT * FROM users WHERE email LIKE '%@gmail.com';",
    executionFlow: "Execution Flow: FROM (1) → WHERE (2) → SELECT (3)"
  },
  {
    id: "adv-1",
    title: "6. Thống kê lỗi hệ thống (GROUP BY)",
    level: "Nâng cao",
    description: `## Tư duy Ngôn ngữ
> "Tôi muốn LẤY mức độ lỗi (SELECT level) và ĐẾM SỐ LƯỢNG (count) TỪ (FROM) bảng system_logs, NHÓM THEO (GROUP BY) từng mức độ lỗi."

## Công thức & Luồng thực thi
**Công thức:**
\`\`\`sql
SELECT cot_phan_loai, count(*) as count FROM ten_bang GROUP BY cot_phan_loai;
\`\`\`
**Luồng thực thi:** 
1. \`FROM\`: Vào bảng chứa dữ liệu.
2. \`GROUP BY\`: Gom tất cả các dòng có chung giá trị ở \`cot_phan_loai\` lại thành các nhóm riêng biệt.
3. \`SELECT\`: Ở mỗi nhóm, lấy ra tên nhóm và thực hiện phép đếm (\`count\`).

## Chú thích chi tiết
- \`count(*)\`: Hàm tổng hợp đếm số dòng trong mỗi nhóm.
- \`GROUP BY\`: Từ khóa nhóm dữ liệu. Bất cứ cột nào xuất hiện ở \`SELECT\` (trừ các hàm đếm, tính tổng) thì bắt buộc phải có mặt ở \`GROUP BY\`.
- \`as count\`: Đặt tên giả (Alias) cho cột kết quả.

## Ví dụ Minh họa
**Input (Bảng \`system_logs\`)**
| id | level | message |
|---|---|---|
| 1 | INFO | User logged in |
| 2 | ERROR | Connection failed |
| 3 | INFO | Payment done |

**Output**
| level | count |
|---|---|
| INFO | 2 |
| ERROR | 1 |

## Lưu ý kỹ thuật
- **Lỗi cú pháp phổ biến:** Quên liệt kê cột phân loại vào \`GROUP BY\` dù đã gọi nó ở \`SELECT\`. Đây là lỗi kinh điển.

---
### 🎯 Nhiệm vụ của bạn:
Đếm số lượng log phân theo từng \`level\` trong bảng \`system_logs\`. Kết quả trả về gồm 2 cột: \`level\` và \`count\`.`,
    defaultQuery: "",
    hintQuery: "-- Gợi ý: Dùng hàm đếm count(*) và nhóm bằng GROUP BY level",
    solutionQuery: "SELECT level, count(*) as count FROM system_logs GROUP BY level;",
    executionFlow: "Execution Flow: FROM (1) → GROUP BY (2) → SELECT (3)"
  },
  {
    id: "adv-2",
    title: "7. Tìm dữ liệu trùng lặp (HAVING)",
    level: "Nâng cao",
    description: `## Tư duy Ngôn ngữ
> "Tôi muốn LẤY mã đơn hàng (SELECT order_code) và ĐẾM SỐ LƯỢNG (count) TỪ (FROM) bảng orders, NHÓM THEO mã đơn hàng (GROUP BY), CHỈ GIỮ LẠI (HAVING) những mã xuất hiện lớn hơn 1 lần."

## Công thức & Luồng thực thi
**Công thức:**
\`\`\`sql
SELECT cot_nhom, count(*) FROM ten_bang GROUP BY cot_nhom HAVING count(*) > 1;
\`\`\`
**Luồng thực thi:** 
1. \`FROM\`: Vào bảng dữ liệu.
2. \`GROUP BY\`: Gom nhóm các dòng theo \`cot_nhom\`.
3. \`HAVING\`: **Lọc các nhóm** thỏa mãn điều kiện. (Khác với WHERE là lọc từng dòng TRƯỚC khi gom nhóm).
4. \`SELECT\`: Hiển thị kết quả của các nhóm qua ải HAVING.

## Chú thích chi tiết
- \`HAVING\`: Cặp bài trùng của \`GROUP BY\`. Dùng để áp dụng điều kiện cho các hàm tổng hợp (COUNT, SUM) mà \`WHERE\` không làm được.

## Ví dụ Minh họa
**Input (Bảng \`orders\`)**
| id | order_code |
|---|---|
| 1 | ORD-001 |
| 2 | ORD-003 |
| 3 | ORD-003 |

**Output**
| order_code | count |
|---|---|
| ORD-003 | 2 |

## Lưu ý kỹ thuật
- **Lỗi cú pháp:** Dùng \`WHERE count(*) > 1\`. CSDL sẽ báo lỗi ngay vì WHERE không hiểu các hàm tổng hợp. Bắt buộc phải dùng \`HAVING\`.

---
### 🎯 Nhiệm vụ của bạn:
Tìm ra các mã đơn hàng bị trùng lặp (xuất hiện nhiều hơn 1 lần) trong bảng \`orders\`. Trả về 2 cột: \`order_code\` và \`count\`.`,
    defaultQuery: "",
    hintQuery: "-- Gợi ý: Gom nhóm theo order_code và lọc nhóm bằng HAVING count(*) > 1",
    solutionQuery: "SELECT order_code, count(*) as count FROM orders GROUP BY order_code HAVING count(*) > 1;",
    executionFlow: "Execution Flow: FROM (1) → GROUP BY (2) → HAVING (3) → SELECT (4)"
  },
  {
    id: "adv-3",
    title: "8. Sắp xếp & Giới hạn (ORDER BY, LIMIT)",
    level: "Nâng cao",
    description: `## Tư duy Ngôn ngữ
> "Tôi muốn LẤY TẤT CẢ thông tin (SELECT *) TỪ (FROM) bảng system_logs, SẮP XẾP THEO (ORDER BY) thời gian tạo TỪ MỚI ĐẾN CŨ (DESC), VÀ CHỈ LẤY (LIMIT) 3 dòng đầu tiên."

## Công thức & Luồng thực thi
**Công thức:**
\`\`\`sql
SELECT * FROM ten_bang ORDER BY ten_cot DESC LIMIT 3;
\`\`\`
**Luồng thực thi:** 
1. \`FROM\`: Lấy dữ liệu từ bảng.
2. \`SELECT\`: Chọn các cột cần thiết.
3. \`ORDER BY\`: Xếp lại thứ tự kết quả vừa lấy được.
4. \`LIMIT\`: Chỉ "cắt" lấy đúng N dòng đầu tiên của kết quả đã xếp.

## Chú thích chi tiết
- \`ORDER BY\`: Khai báo tiêu chí sắp xếp.
- \`DESC\`: Giảm dần (Z-A, Mới-Cũ, Lớn-Nhỏ). Ngược lại là \`ASC\` (Tăng dần - mặc định).
- \`LIMIT\`: Giới hạn số dòng trả về. Rất hữu ích khi phân trang hoặc tìm Top N.

## Ví dụ Minh họa
**Input**
| id | message | created_at |
|---|---|---|
| 1 | Login | 10:00:00 |
| 2 | Failed | 10:15:00 |
| 3 | Reboot | 10:40:00 |

**Output (ORDER BY created_at DESC LIMIT 1)**
| id | message | created_at |
|---|---|---|
| 3 | Reboot | 10:40:00 |

## Lưu ý kỹ thuật
- **Lỗi cú pháp:** Gọi lệnh \`LIMIT\` trước lệnh \`ORDER BY\`. Trong SQL, \`LIMIT\` luôn phải nằm ở cuối cùng của câu lệnh.

---
### 🎯 Nhiệm vụ của bạn:
Lấy ra 3 dòng log mới nhất từ bảng \`system_logs\` (Sắp xếp theo cột \`created_at\` giảm dần và giới hạn 3 dòng).`,
    defaultQuery: "",
    hintQuery: "-- Gợi ý: ORDER BY created_at DESC sau đó dùng LIMIT 3",
    solutionQuery: "SELECT * FROM system_logs ORDER BY created_at DESC LIMIT 3;",
    executionFlow: "Execution Flow: FROM (1) → SELECT (2) → ORDER BY (3) → LIMIT (4)"
  },
  {
    id: "adv-4",
    title: "9. Kiểm tra tính toàn vẹn (LEFT JOIN)",
    level: "Nâng cao",
    description: `## Tư duy Ngôn ngữ
> "Tôi muốn LẤY TẤT CẢ TỪ BẢNG ĐƠN HÀNG (SELECT orders.*) TỪ (FROM) bảng orders, MÓC NỐI TRÁI (LEFT JOIN) với bảng users DỰA TRÊN (ON) ID người dùng, NƠI MÀ (WHERE) thông tin người dùng bị trống (users.id IS NULL)."

## Công thức & Luồng thực thi
**Công thức:**
\`\`\`sql
SELECT A.* FROM A LEFT JOIN B ON A.b_id = B.id WHERE B.id IS NULL;
\`\`\`
**Luồng thực thi:** 
1. \`FROM A LEFT JOIN B ON...\`: Lấy toàn bộ dòng của bảng A (orders), gắn dòng tương ứng của bảng B (users) sang cạnh bên dựa vào chìa khóa kết nối (ON). Nếu bảng A trỏ vào ID không tồn tại ở bảng B, các cột của B sẽ bị biến thành NULL.
2. \`WHERE B.id IS NULL\`: Lọc ra những dòng rác mà thông tin bảng B bị NULL.
3. \`SELECT A.*\`: Hiển thị thông tin bảng A của các dòng rác đó.

## Chú thích chi tiết
- \`LEFT JOIN\`: Phép kết nối ưu tiên bảng bên trái. Luôn giữ mọi dòng của bảng trái.
- \`ON\`: Điều kiện để khớp hai bảng với nhau.

## Ví dụ Minh họa
**Bảng Orders (A)**: Có đơn hàng \`user_id = 999\`.
**Bảng Users (B)**: Không có ai mang \`id = 999\`.
**Kết quả LEFT JOIN tạm thời**: \`[order_id, user_id=999, user.id=NULL, user.name=NULL]\`
**Kết quả Output**:
| id | order_code | user_id |
|---|---|---|
| 7 | ORD-006 | 999 |

## Lưu ý kỹ thuật
- **Lỗi cú pháp:** Quên mệnh đề \`ON\`. Khác với WHERE, mệnh đề ON là bắt buộc khi gọi lệnh JOIN để xác định quy tắc kết nối.

---
### 🎯 Nhiệm vụ của bạn:
Viết lệnh tìm các đơn hàng mồ côi (\`user_id\` trong \`orders\` không khớp với bất kỳ \`id\` nào trong bảng \`users\`). Trả về tất cả các cột của bảng \`orders\`.`,
    defaultQuery: "",
    hintQuery: "-- Gợi ý: LEFT JOIN users ON orders.user_id = users.id và WHERE users.id IS NULL",
    solutionQuery: "SELECT orders.* FROM orders LEFT JOIN users ON orders.user_id = users.id WHERE users.id IS NULL;",
    executionFlow: "Execution Flow: FROM & LEFT JOIN (1) → ON (2) → WHERE (3) → SELECT (4)"
  },
  {
    id: "adv-5",
    title: "10. Truy vấn chéo đa bảng (JOIN & WHERE)",
    level: "Nâng cao",
    description: `## Tư duy Ngôn ngữ
> "Tôi muốn LẤY TÊN VÀ MÃ ĐƠN (SELECT users.name, orders.order_code, orders.total_amount) TỪ (FROM) bảng orders, KẾT NỐI CHẶT (JOIN) với bảng users DỰA TRÊN (ON) chìa khóa ID, NƠI MÀ (WHERE) số tiền bị sai (total_amount <= 0)."

## Công thức & Luồng thực thi
**Công thức:**
\`\`\`sql
SELECT A.col1, B.col2 FROM A JOIN B ON A.b_id = B.id WHERE A.col3 <= 0;
\`\`\`
**Luồng thực thi:** 
1. \`FROM & JOIN ON\`: Gắn chặt hai bảng lại với nhau. Chỉ những dòng khớp nhau ở cả 2 bảng mới được giữ lại.
2. \`WHERE\`: Lọc ra các dòng đơn hàng bị lỗi (tiền <= 0).
3. \`SELECT\`: Chỉ lấy ra các cột đích danh cần thiết để báo lỗi (Tên người bị lỗi, Mã đơn lỗi, Số tiền lỗi).

## Chú thích chi tiết
- \`JOIN\` (hay \`INNER JOIN\`): Khác với LEFT JOIN, INNER JOIN chỉ lấy các dòng khớp hoàn hảo ở cả hai bên.
- \`A.col\`: Cú pháp \`Ten_Bang.Ten_Cot\` dùng để chỉ định rõ mình muốn lấy cột của bảng nào để tránh CSDL bị bối rối (Ambiguous column name).

## Ví dụ Minh họa
**Output (Đơn hàng lỗi thuộc về ai)**
| name | order_code | total_amount |
|---|---|---|
| Nguyen Van A | ORD-004 | -50.00 |
| Tran Thi B | ORD-005 | 0.00 |

## Lưu ý kỹ thuật
- **Lỗi cú pháp:** Lỗi Ambiguous column name. Xảy ra khi bạn lấy cột \`id\` (SELECT id) mà không chỉ định rõ là lấy từ bảng nào (\`users.id\` hay \`orders.id\`).

---
### 🎯 Nhiệm vụ của bạn:
Lấy ra Tên người dùng (\`users.name\`), Mã đơn hàng (\`orders.order_code\`) và Số tiền (\`orders.total_amount\`) của những hóa đơn có tổng tiền bé hơn hoặc bằng 0.`,
    defaultQuery: "",
    hintQuery: "-- Gợi ý: Lệnh JOIN users ON orders.user_id = users.id. Hãy gọi đích danh cột users.name",
    solutionQuery: "SELECT users.name, orders.order_code, orders.total_amount FROM orders JOIN users ON orders.user_id = users.id WHERE orders.total_amount <= 0;",
    executionFlow: "Execution Flow: FROM & JOIN (1) → ON (2) → WHERE (3) → SELECT (4)"
  },
  {
    id: "prac-1",
    title: "13. Truy tìm User Spam",
    level: "Luyện tập 1",
    description: `## Tình huống giả định (User Story)
Hệ thống Ecommerce đang bị tấn công spam click do lỗi Frontend. Cụ thể, một số người dùng nhấn nút "Thanh toán" liên tục khiến hệ thống tạo ra nhiều đơn hàng có cùng chung một mã \`order_code\`. Quản lý yêu cầu đội QC tìm xem ai là người đang thao tác gây ra lỗi này để tiến hành phân tích log hệ thống.

## Công thức & Luồng thực thi
- Phân tích yêu cầu: Chúng ta cần danh sách người dùng (bảng \`users\`) và các mã đơn hàng trùng lặp của họ (bảng \`orders\`).
- Kỹ thuật sử dụng: \`JOIN\` (để nối tên người dùng vào đơn hàng), \`GROUP BY\` (để nhóm các đơn hàng theo mã), và \`HAVING count(*) > 1\` (để lọc ra các mã bị trùng lặp).

**Luồng thực thi:** 
1. \`FROM & JOIN ON\`: Nối bảng \`orders\` với \`users\`.
2. \`GROUP BY\`: Nhóm kết quả lại theo \`order_code\` (hoặc có thể kèm \`users.name\`).
3. \`HAVING\`: Lọc ra nhóm có \`count(*) > 1\`.
4. \`SELECT\`: Lấy ra tên người dùng và mã đơn hàng lỗi.

## Lưu ý kỹ thuật
- **Lỗi cú pháp:** Bạn bắt buộc phải gọi các cột được chọn (như \`users.name\`, \`orders.order_code\`) vào trong \`GROUP BY\`, nếu không CSDL sẽ báo lỗi.

---
### 🎯 Nhiệm vụ của bạn:
Lấy ra Tên người dùng (\`users.name\`) và Mã đơn hàng (\`orders.order_code\`) của những hóa đơn xuất hiện nhiều hơn 1 lần trong hệ thống.`,
    defaultQuery: "",
    hintQuery: "-- Gợi ý: Dùng JOIN kết nối 2 bảng. GROUP BY orders.order_code, users.name HAVING count(*) > 1",
    solutionQuery: "SELECT users.name, orders.order_code FROM orders JOIN users ON orders.user_id = users.id GROUP BY orders.order_code, users.name HAVING count(*) > 1;",
    executionFlow: "Execution Flow: FROM & JOIN (1) → ON (2) → GROUP BY (3) → HAVING (4) → SELECT (5)"
  },
  {
    id: "prac-2",
    title: "14. Đơn hàng mồ côi",
    level: "Luyện tập 1",
    description: `## Tình huống giả định (User Story)
Một đồng nghiệp bên team Backend vừa chạy một script để dọn dẹp các tài khoản user rác. Tuy nhiên, cậu ấy quên không xóa các đơn hàng liên kết với các user đó, tạo ra hiện tượng "Đơn hàng mồ côi" (Orders không có User). Team Leader yêu cầu bạn viết một script SQL tính toán tổng quy mô lỗi (tổng số lượng đơn và tổng thiệt hại) để làm báo cáo sự cố (Incident Report).

## Công thức & Luồng thực thi
- Phân tích yêu cầu: Tìm các đơn hàng mồ côi bằng cách dùng \`LEFT JOIN\` từ \`orders\` sang \`users\`, sau đó lọc \`users.id IS NULL\`. Cuối cùng, thực hiện phép tính tổng \`COUNT\` và \`SUM\` trên các đơn hàng đó.

**Luồng thực thi:** 
1. \`FROM & LEFT JOIN ON\`: Dùng \`orders\` làm gốc, móc nối với \`users\`.
2. \`WHERE\`: Giữ lại các dòng \`users.id IS NULL\`.
3. \`SELECT\`: Chạy hàm \`COUNT(*)\` và \`SUM(total_amount)\`.

## Lưu ý kỹ thuật
- **Lỗi cú pháp:** Nhầm lẫn giữa \`LEFT JOIN\` và \`INNER JOIN\`. Nếu bạn dùng \`INNER JOIN\`, những đơn hàng mồ côi sẽ bị văng ra khỏi bảng kết quả ngay lập tức, và truy vấn của bạn sẽ đếm ra số 0 tròn trĩnh!

---
### 🎯 Nhiệm vụ của bạn:
Tính tổng số lượng đơn hàng (\`orphan_count\`) và tổng giá trị thiệt hại (\`total_loss\`) của tất cả các hóa đơn không thuộc về bất kỳ user hợp lệ nào. Trả về đúng 2 cột: \`orphan_count\` và \`total_loss\`.`,
    defaultQuery: "",
    hintQuery: "-- Gợi ý: SELECT count(*) as orphan_count, sum(total_amount) as total_loss FROM orders LEFT JOIN users ON ... WHERE users.id IS NULL;",
    solutionQuery: "SELECT count(*) as orphan_count, sum(total_amount) as total_loss FROM orders LEFT JOIN users ON orders.user_id = users.id WHERE users.id IS NULL;",
    executionFlow: "Execution Flow: FROM & LEFT JOIN (1) → ON (2) → WHERE (3) → SELECT & CALCULATE (4)"
  },
  {
    id: "prac-3",
    title: "15. Đối soát VIP",
    level: "Luyện tập 1",
    description: `## Tình huống giả định (User Story)
Bộ phận Chăm sóc khách hàng (CSKH) đang xin danh sách các tài khoản VIP (có tổng chi tiêu thực tế lớn hơn 300$) để tặng quà sinh nhật. Hệ thống DB của chúng ta có chứa nhiều lỗi, bao gồm các đơn hàng âm tiền, hoặc bằng 0 đồng. Nếu không cẩn thận, chúng ta sẽ tặng quà nhầm cho các user lợi dụng lỗi để spam đơn hàng rác.

## Công thức & Luồng thực thi
- Phân tích yêu cầu: 
  1. Loại bỏ các hóa đơn lỗi (\`total_amount <= 0\`).
  2. Gom nhóm theo tên người dùng.
  3. Tính tổng tiền chi tiêu của từng người.
  4. Chỉ giữ lại những người có tổng tiền > 300$.

**Luồng thực thi:** 
1. \`FROM & JOIN ON\`: Nối bảng dữ liệu lại với nhau.
2. \`WHERE\`: Cực kỳ quan trọng! Phải lọc bỏ \`total_amount <= 0\` ngay lập tức trước khi thực hiện tính toán.
3. \`GROUP BY\`: Nhóm theo \`users.name\`.
4. \`HAVING\`: Tính tổng \`sum(orders.total_amount)\` và lọc \`> 300\`.
5. \`SELECT\`: Lấy ra tên người dùng và tổng chi tiêu.

## Lưu ý kỹ thuật
- **Lỗi QC thường gặp:** Nếu bạn dùng \`HAVING sum(total_amount) > 300\` mà quên không lọc hóa đơn \`<= 0\` bằng \`WHERE\`, hệ thống có thể sẽ cộng trừ lẫn lộn hóa đơn âm vào tổng tiền của người dùng, dẫn đến kết quả phân tích bị sai lệch tồi tệ.

---
### 🎯 Nhiệm vụ của bạn:
Lấy ra Tên người dùng (\`users.name\`) và Tổng chi tiêu (\`total_spent\`) của những user có tổng tiền chi tiêu lớn hơn 300. Nhớ loại bỏ các hóa đơn lỗi (<= 0) ra khỏi phép tính.`,
    defaultQuery: "",
    hintQuery: "-- Gợi ý: WHERE orders.total_amount > 0 GROUP BY users.name HAVING sum(orders.total_amount) > 300",
    solutionQuery: "SELECT users.name, sum(orders.total_amount) as total_spent FROM orders JOIN users ON orders.user_id = users.id WHERE orders.total_amount > 0 GROUP BY users.name HAVING sum(orders.total_amount) > 300;",
    executionFlow: "Execution Flow: FROM & JOIN (1) → ON (2) → WHERE (3) → GROUP BY (4) → HAVING (5) → SELECT (6)"
  }
];
