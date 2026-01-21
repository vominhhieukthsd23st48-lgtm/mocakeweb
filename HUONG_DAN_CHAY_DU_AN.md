# Hướng dẫn chạy dự án MoCake

## Bước 1: Cấu hình Database

Bạn đã tạo database `mocake_db` rồi. Bây giờ cần kiểm tra file `src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD_HERE
```

**Nếu MySQL của bạn có password**, hãy cập nhật dòng `spring.datasource.password=` với password của bạn.

## Bước 2: Build và chạy Backend (Spring Boot)

### Cách 1: Chạy trong IntelliJ IDEA
1. Mở project trong IntelliJ IDEA
2. Đợi IntelliJ tự động download Maven dependencies (sẽ mất vài phút lần đầu)
3. Tìm file `MocakeWebApplication.java` trong `src/main/java/com/mocake/`
4. Click chuột phải → Run 'MocakeWebApplication'
5. Hoặc click vào nút Run (▶️) bên cạnh class

### Cách 2: Chạy bằng Maven command line
Mở Terminal/PowerShell trong thư mục dự án và chạy:

```bash
mvn clean install
mvn spring-boot:run
```

**Kiểm tra:**
- Backend sẽ chạy tại: `http://localhost:8080`
- Mở browser và vào: `http://localhost:8080/api/cakes` (sẽ trả về `[]` nếu chưa có dữ liệu)
- Kiểm tra console log, nếu thấy "Started MocakeWebApplication" là thành công!

## Bước 3: Chạy Frontend (ReactJS)

1. Mở Terminal/PowerShell mới
2. Di chuyển vào thư mục frontend:
```bash
cd frontend
```

3. Cài đặt dependencies (chỉ cần làm 1 lần):
```bash
npm install
```

4. Chạy React development server:
```bash
npm start
```

**Kiểm tra:**
- Frontend sẽ tự động mở browser tại: `http://localhost:3000`
- Nếu không tự mở, vào thủ công: `http://localhost:3000`

## Bước 4: Tạo tài khoản Admin đầu tiên

Sau khi backend và frontend đã chạy:

### Cách 1: Tạo qua Frontend (đơn giản nhất)
1. Vào `http://localhost:3000/register`
2. Đăng ký tài khoản mới (ví dụ: username: `admin`, email: `admin@mocake.com`)
3. Sau đó vào MySQL Workbench và chạy SQL:
```sql
USE mocake_db;
UPDATE users SET role = 'ADMIN' WHERE username = 'admin';
```

### Cách 2: Tạo trực tiếp trong MySQL
Chạy SQL sau trong MySQL Workbench:
```sql
USE mocake_db;

-- Tạo admin user (password: admin123)
-- Password đã được hash bằng BCrypt
INSERT INTO users (username, email, password, role, created_at, updated_at) 
VALUES (
    'admin', 
    'admin@mocake.com', 
    '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iwK8p6sO', 
    'ADMIN', 
    NOW(), 
    NOW()
);
```

**Lưu ý:** Password mặc định là `admin123` (đã được hash)

## Bước 5: Tạo dữ liệu mẫu (Optional)

Để test nhanh, bạn có thể tạo một số danh mục và bánh mẫu:

### Tạo danh mục:
```sql
USE mocake_db;

INSERT INTO categories (name, description, created_at, updated_at) VALUES
('Bánh sinh nhật', 'Các loại bánh sinh nhật đẹp mắt', NOW(), NOW()),
('Bánh lễ tình yêu', 'Bánh cho ngày Valentine', NOW(), NOW()),
('Bánh thôi nôi', 'Bánh cho bé 1 tuổi', NOW(), NOW()),
('Bánh 20/11', 'Bánh chúc mừng ngày Nhà giáo Việt Nam', NOW(), NOW());
```

### Tạo bánh mẫu:
```sql
USE mocake_db;

-- Lấy category_id từ bảng categories (thường là 1, 2, 3, 4)
INSERT INTO cakes (name, description, price, image_url, status, category_id, created_at, updated_at) VALUES
('Bánh sinh nhật Chocolate', 'Bánh sinh nhật vị chocolate thơm ngon', 500000, 'https://via.placeholder.com/300', 'AVAILABLE', 1, NOW(), NOW()),
('Bánh sinh nhật Dâu tây', 'Bánh sinh nhật với dâu tây tươi', 600000, 'https://via.placeholder.com/300', 'AVAILABLE', 1, NOW(), NOW()),
('Bánh Valentine trái tim', 'Bánh hình trái tim cho ngày Valentine', 450000, 'https://via.placeholder.com/300', 'AVAILABLE', 2, NOW(), NOW());
```

## Kiểm tra hoạt động

1. **Backend API:**
   - `http://localhost:8080/api/cakes` - Danh sách bánh
   - `http://localhost:8080/api/categories` - Danh mục

2. **Frontend:**
   - `http://localhost:3000` - Trang chủ
   - `http://localhost:3000/cakes` - Danh sách bánh
   - `http://localhost:3000/login` - Đăng nhập
   - `http://localhost:3000/admin` - Trang admin (cần đăng nhập với role ADMIN)

## Xử lý lỗi thường gặp

### Lỗi: "Access denied for user 'root'@'localhost'"
- Kiểm tra lại username và password trong `application.properties`
- Đảm bảo MySQL đang chạy

### Lỗi: "Port 8080 already in use"
- Đổi port trong `application.properties`: `server.port=8081`
- Hoặc tắt ứng dụng đang dùng port 8080

### Lỗi: "Port 3000 already in use"
- React sẽ tự động hỏi bạn có muốn dùng port khác không
- Hoặc đổi port: `PORT=3001 npm start`

### Lỗi: "Cannot find module"
- Chạy lại `npm install` trong thư mục `frontend`

### Lỗi: "Table doesn't exist"
- Spring Boot sẽ tự động tạo bảng khi chạy lần đầu
- Kiểm tra log console để xem có lỗi gì không

## Cấu trúc URL

- **Backend API:** `http://localhost:8080/api/...`
- **Frontend:** `http://localhost:3000/...`

Chúc bạn thành công! 🎂


