# MoCake Web Application

Ứng dụng web quản lý tiệm bánh được xây dựng với Spring Boot (Backend) và ReactJS (Frontend).

## Công nghệ sử dụng

### Backend
- **Spring Boot 3.2.0**
- **Spring Security** - Authentication & Authorization với JWT
- **Spring Data JPA** - ORM và Database
- **MySQL** - Database
- **Thymeleaf** - Template engine (tùy chọn)
- **Maven** - Dependency management

### Frontend
- **React 18.2.0**
- **React Router** - Routing
- **React Bootstrap** - UI Components
- **Axios** - HTTP Client

## Cấu trúc dự án

```
mocakeweb/
├── src/main/java/com/mocake/
│   ├── entity/          # Entity models (User, Cake, Category, Order, OrderItem)
│   ├── repository/       # JPA Repositories
│   ├── service/          # Business logic layer
│   ├── controller/       # REST API Controllers
│   ├── dto/              # Data Transfer Objects
│   ├── security/          # Security configuration
│   ├── config/           # Configuration classes
│   └── util/             # Utility classes (JWT)
├── src/main/resources/
│   └── application.properties
└── frontend/
    ├── src/
    │   ├── components/   # React components
    │   ├── pages/        # Page components
    │   ├── services/     # API services
    │   └── context/      # React Context (Auth)
    └── package.json
```

## Cài đặt và chạy

### Yêu cầu
- Java 17+
- Maven 3.6+
- Node.js 16+ và npm
- MySQL 8.0+

### Backend Setup

1. **Tạo database MySQL:**
```sql
CREATE DATABASE mocake_db;
```

2. **Cấu hình database trong `application.properties`:**
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/mocake_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=your_password
```

3. **Chạy Spring Boot application:**
```bash
mvn spring-boot:run
```

Backend sẽ chạy tại: `http://localhost:8080`

### Frontend Setup

1. **Cài đặt dependencies:**
```bash
cd frontend
npm install
```

2. **Chạy React development server:**
```bash
npm start
```

Frontend sẽ chạy tại: `http://localhost:3000`

## Tính năng

### 👤 Người xem (Visitor)
- ✅ Xem danh sách bánh
- ✅ Xem chi tiết bánh
- ✅ Tìm kiếm / lọc bánh theo danh mục
- ✅ Đăng ký tài khoản

### 🛒 Khách hàng (Customer)
- ✅ Xem sản phẩm
- ✅ Thêm bánh vào giỏ hàng
- ✅ Điều chỉnh số lượng trong giỏ
- ✅ Xóa bánh khỏi giỏ
- ✅ Đặt hàng
- ✅ Xem lịch sử đơn hàng

### 👨‍💼 Admin
- ✅ CRUD bánh (Tạo, Đọc, Sửa, Xóa)
- ✅ Quản lý danh mục bánh
- ✅ Xem danh sách khách hàng
- ✅ Xem danh sách đơn hàng
- ✅ Cập nhật trạng thái đơn hàng:
  - Chờ xác nhận (PENDING)
  - Đã xác nhận (CONFIRMED)
  - Đang làm (IN_PROGRESS)
  - Hoàn thành (COMPLETED)
  - Đã hủy (CANCELLED)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập

### Cakes (Public)
- `GET /api/cakes` - Lấy danh sách bánh (có thể filter theo categoryId, keyword)
- `GET /api/cakes/{id}` - Lấy chi tiết bánh
- `GET /api/cakes/category/{categoryId}` - Lấy bánh theo danh mục
- `GET /api/cakes/search?keyword=...` - Tìm kiếm bánh

### Categories (Public)
- `GET /api/categories` - Lấy danh sách danh mục
- `GET /api/categories/{id}` - Lấy chi tiết danh mục

### Orders (Customer)
- `POST /api/orders/create` - Tạo đơn hàng
- `GET /api/orders/customer/my-orders` - Lấy đơn hàng của tôi
- `GET /api/orders/{id}` - Lấy chi tiết đơn hàng

### Admin
- `POST /api/admin/cakes` - Tạo bánh mới
- `PUT /api/admin/cakes/{id}` - Cập nhật bánh
- `DELETE /api/admin/cakes/{id}` - Xóa bánh
- `POST /api/admin/categories` - Tạo danh mục mới
- `PUT /api/admin/categories/{id}` - Cập nhật danh mục
- `DELETE /api/admin/categories/{id}` - Xóa danh mục
- `GET /api/admin/orders` - Lấy tất cả đơn hàng
- `PUT /api/admin/orders/{id}/status` - Cập nhật trạng thái đơn hàng
- `GET /api/admin/users` - Lấy danh sách người dùng
- `GET /api/admin/users/customers` - Lấy danh sách khách hàng

## Tạo tài khoản Admin

Để tạo tài khoản admin, bạn có thể:
1. Tạo user với role ADMIN trực tiếp trong database
2. Hoặc thêm endpoint để tạo admin (cần bảo mật)

## Lưu ý

- JWT token được lưu trong localStorage
- Giỏ hàng được lưu trong localStorage (sẽ mất khi clear cache)
- Cần cấu hình CORS đúng để frontend và backend giao tiếp
- File upload chưa được implement (cần thêm service upload ảnh)

## Tác giả

MoCake Web Application


