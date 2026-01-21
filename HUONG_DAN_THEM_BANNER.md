# Hướng dẫn thêm Banner/Hình nền cho trang web

## Cách 1: Thêm hình nền vào thư mục public (Đơn giản nhất)

1. **Tạo thư mục images trong public:**
   - Tạo thư mục: `frontend/public/images/`
   - Đặt file banner của bạn vào đó với tên: `banner-bg.jpg`

2. **File banner sẽ tự động hiển thị:**
   - Banner component đã được cấu hình để tìm file tại `/images/banner-bg.jpg`
   - Nếu file không tồn tại, sẽ hiển thị gradient màu tím làm nền

## Cách 2: Thay đổi hình nền trong CSS

1. **Mở file:** `frontend/src/components/layout/Banner.css`

2. **Thay đổi dòng:**
```css
background-image: url('/images/banner-bg.jpg');
```

   Thành đường dẫn đến file của bạn, ví dụ:
```css
background-image: url('/images/my-banner.jpg');
```

## Cách 3: Upload banner qua Admin (Nâng cao)

Nếu muốn admin có thể upload banner, cần:
1. Tạo endpoint upload banner
2. Lưu URL banner vào database hoặc config
3. Load banner URL từ API

## Kích thước khuyến nghị cho banner:

- **Độ rộng:** 1920px - 2560px
- **Độ cao:** 800px - 1200px
- **Định dạng:** JPG, PNG
- **Kích thước file:** < 2MB (để tải nhanh)

## Lưu ý:

- Banner sẽ có overlay màu tím để text dễ đọc
- Có thể điều chỉnh độ trong suốt của overlay trong `Banner.css`
- Banner có hiệu ứng parallax (background-attachment: fixed)
- Responsive trên mobile


