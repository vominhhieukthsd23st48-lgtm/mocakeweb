package com.mocake.config;

import com.mocake.entity.Category;
import com.mocake.entity.User;
import com.mocake.repository.CategoryRepository;
import com.mocake.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

/**
 * Class để tự động tạo dữ liệu mẫu khi ứng dụng khởi động lần đầu
 * Chỉ chạy nếu database trống
 */
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Tạo admin user nếu chưa có hoặc update lại mật khẩu nếu đã có
        Optional<User> adminUser = userRepository.findByUsername("admin");
        if (adminUser.isEmpty()) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@mocake.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setFullName("Administrator");
            admin.setRole(User.Role.ADMIN);
            userRepository.save(admin);
            System.out.println("✅ Đã tạo tài khoản admin: username=admin, password=admin123");
        } else {
            // Reset password để đảm bảo đăng nhập được
            User admin = adminUser.get();
            admin.setPassword(passwordEncoder.encode("admin123"));
            // Đảm bảo role là ADMIN
            admin.setRole(User.Role.ADMIN);
            userRepository.save(admin);
            System.out.println("✅ Đã cập nhật/reset mật khẩu admin: username=admin, password=admin123");
        }

        // Tạo các danh mục mẫu nếu chưa có
        if (categoryRepository.count() == 0) {
            List<Category> categories = Arrays.asList(
                    createCategory("Bánh kem", "Các loại bánh kem thơm ngon, béo ngậy"),
                    createCategory("Bông lan trứng muối", "Bánh bông lan kết hợp với trứng muối đậm đà"),
                    createCategory("Bông lan kem trứng", "Bánh bông lan mềm mịn với kem trứng ngọt ngào"),
                    createCategory("Mousse chanh dây", "Bánh mousse chanh dây thanh mát, chua ngọt"),
                    createCategory("Tiramisu", "Bánh tiramisu Ý cổ điển, đậm vị cà phê"),
                    createCategory("Su kem", "Bánh su kem giòn tan, kem tươi mát lạnh"),
                    createCategory("Tart Mini", "Bánh tart mini xinh xắn, nhiều hương vị"));
            categoryRepository.saveAll(categories);
            System.out.println("✅ Đã tạo " + categories.size() + " danh mục mẫu");
        }
    }

    private Category createCategory(String name, String description) {
        Category category = new Category();
        category.setName(name);
        category.setDescription(description);
        return category;
    }
}
