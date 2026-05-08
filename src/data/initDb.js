import initSqlJs from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url';

let dbInstance = null;

export async function initializeDatabase() {
  if (dbInstance) return dbInstance;
  
  const SQL = await initSqlJs({
    // Sử dụng Vite asset import để tự động giải quyết đúng đường dẫn file wasm
    locateFile: () => wasmUrl
  });
  
  const db = new SQL.Database();
  
  // ==========================================
  // MOCK DATA GENERATION
  // ==========================================

  // 1. Users Table (with dirty data: NULLs, Duplicates)
  db.run(`
    CREATE TABLE users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name VARCHAR(255),
      email VARCHAR(255),
      role VARCHAR(50),
      phone_number VARCHAR(20)
    );
    INSERT INTO users (name, email, role, phone_number) VALUES 
      ('Nguyen Van A', 'a@gmail.com', 'user', '0901234567'),
      ('Tran Thi B', 'b@gmail.com', 'admin', '0912345678'),
      ('Le Van C', 'c@gmail.com', 'user', '0923456789'),
      (NULL, 'd@gmail.com', 'user', NULL),  -- Lỗi 1: Tên bị thiếu, phone bị thiếu
      ('Hoang Van E', 'e@yahoo.com', 'user', NULL), -- Lỗi 2: Thiếu phone_number (Chưa từng mua hàng)
      ('Nguyen Van A', 'a@gmail.com', 'user', '0901234567'), -- Lỗi 3: Dữ liệu trùng lặp
      ('Vu Thi F', 'f@gmail.com', 'user', '0988888888'); -- User hợp lệ nhưng chưa từng mua hàng
  `);

  // 2. Orders Table
  db.run(`
    CREATE TABLE orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_code VARCHAR(50),
      user_id INTEGER,
      product_id INTEGER,
      total_amount DECIMAL(10, 2),
      status VARCHAR(50)
    );
    INSERT INTO orders (order_code, user_id, product_id, total_amount, status) VALUES 
      ('ORD-001', 1, 101, 250.00, 'completed'),
      ('ORD-002', 2, 102, 150.50, 'completed'),
      ('ORD-003', 3, 103, 300.00, 'pending'),
      ('ORD-003', 4, 105, 500.00, 'completed'), -- Lỗi 1: Trùng order_code
      ('ORD-004', 1, 106, -50.00, 'completed'), -- Lỗi 2: total_amount âm
      ('ORD-005', 2, 107, 0.00, 'completed'),   -- Lỗi 3: total_amount = 0
      ('ORD-006', 999, 104, 50.00, 'completed'), -- Lỗi 4: user_id 999 không tồn tại (Orphan)
      ('ORD-007', 888, 108, 100.00, 'pending'); -- Lỗi 5: user_id 888 không tồn tại (Orphan 2)
  `);

  // 3. System Logs Table (Large table for GROUP BY / Filtering)
  db.run(`
    CREATE TABLE system_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      level VARCHAR(20),
      message TEXT,
      created_at DATETIME
    );
  `);
  
  // Insert many logs
  const logs = [
    "('INFO', 'User logged in', '2023-01-01 10:00:00')",
    "('INFO', 'Page viewed', '2023-01-01 10:05:00')",
    "('WARNING', 'High memory usage', '2023-01-01 10:10:00')",
    "('ERROR', 'Database connection failed', '2023-01-01 10:15:00')",
    "('INFO', 'User logged out', '2023-01-01 10:20:00')",
    "('INFO', 'Payment processed', '2023-01-01 10:25:00')",
    "('ERROR', 'Payment failed: Insufficient funds', '2023-01-01 10:30:00')",
    "('WARNING', 'Slow response time', '2023-01-01 10:35:00')",
    "('INFO', 'System reboot', '2023-01-01 10:40:00')"
  ];
  db.run(`INSERT INTO system_logs (level, message, created_at) VALUES ${logs.join(',')};`);

  dbInstance = db;
  return db;
}

// Hàm lấy schema của DB để hiển thị ở cột 3
export function getDbSchema(db) {
  if (!db) return [];
  
  const tablesResult = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name != 'sqlite_sequence';");
  if (tablesResult.length === 0) return [];
  
  const tables = tablesResult[0].values.map(v => v[0]);
  const schema = [];
  
  for (const tableName of tables) {
    const columnsResult = db.exec(`PRAGMA table_info(${tableName});`);
    if (columnsResult.length > 0) {
      const columns = columnsResult[0].values.map(row => ({
        name: row[1],
        type: row[2]
      }));
      schema.push({ name: tableName, columns });
    }
  }
  
  return schema;
}

// Hàm chấm điểm thông minh (So sánh độc lập thứ tự cột/hàng)
export function gradeQuery(userResult, expectedResult) {
  if (!userResult || userResult.length === 0) return { pass: false, message: "Truy vấn thành công nhưng không có kết quả trả về." };
  if (!expectedResult || expectedResult.length === 0) return { pass: false, message: "Bài học chưa có dữ liệu mẫu để chấm điểm." };
  
  try {
    const uRes = userResult[0];
    const userColumns = uRes.columns;
    const userRows = uRes.values;

    const eRes = expectedResult[0];
    const expectedColumns = eRes.columns;
    const expectedRows = eRes.values;
    
    if (userRows.length !== expectedRows.length) {
      return { pass: false, message: `Số lượng bản ghi chưa khớp (Mong đợi: ${expectedRows.length}, Thực tế: ${userRows.length})` };
    }

    // Convert to Array of Objects with sorted keys
    const userArr = userRows.map(row => {
      let obj = {};
      const sortedCols = [...userColumns].sort();
      sortedCols.forEach(colName => {
        const idx = userColumns.indexOf(colName);
        obj[colName] = row[idx];
      });
      return obj;
    });

    const expectedArr = expectedRows.map(row => {
      let obj = {};
      const sortedCols = [...expectedColumns].sort();
      sortedCols.forEach(colName => {
        const idx = expectedColumns.indexOf(colName);
        obj[colName] = row[idx];
      });
      return obj;
    });

    // Check columns count
    const eKeys = Object.keys(expectedArr[0] || {});
    const uKeys = Object.keys(userArr[0] || {});
    if (eKeys.length !== uKeys.length) {
      return { pass: false, message: `Số lượng cột chưa khớp (Mong đợi: ${eKeys.length}, Thực tế: ${uKeys.length})` };
    }

    // Sort rows to ignore order differences
    const sortFn = (a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b));
    const sortedUser = [...userArr].sort(sortFn);
    const sortedExpected = [...expectedArr].sort(sortFn);
    
    // Check values
    for (let i = 0; i < sortedUser.length; i++) {
      const uObj = sortedUser[i];
      const eObj = sortedExpected[i];
      
      for (const k of eKeys) {
        if (uObj[k] !== eObj[k]) {
          return { pass: false, message: "Dữ liệu trả về chưa khớp với mong đợi. Hãy kiểm tra lại logic lọc (WHERE) hoặc các cột được chọn." };
        }
      }
    }
    
    return { pass: true, message: "Correct" };
  } catch (err) {
    console.error("Grading error:", err);
    return { pass: false, message: "Có lỗi khi chấm điểm kết quả của bạn." };
  }
}
