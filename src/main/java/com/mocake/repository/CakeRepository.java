package com.mocake.repository;

import com.mocake.entity.Cake;
import com.mocake.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CakeRepository extends JpaRepository<Cake, Long> {
    List<Cake> findByCategory(Category category);

    List<Cake> findByCategoryId(Long categoryId);

    List<Cake> findByStatus(Cake.CakeStatus status);

    @Query("SELECT c FROM Cake c WHERE c.name LIKE %:keyword% OR c.description LIKE %:keyword%")
    List<Cake> searchByNameOrDescription(@Param("keyword") String keyword);

    @Query("SELECT c FROM Cake c WHERE c.category.id = :categoryId AND (c.name LIKE %:keyword% OR c.description LIKE %:keyword%)")
    List<Cake> searchByCategoryAndKeyword(@Param("categoryId") Long categoryId, @Param("keyword") String keyword);

    List<Cake> findByThemeId(Long themeId);

    @Query("SELECT c FROM Cake c WHERE c.theme.id = :themeId AND (c.name LIKE %:keyword% OR c.description LIKE %:keyword%)")
    List<Cake> searchByThemeAndKeyword(@Param("themeId") Long themeId, @Param("keyword") String keyword);
}
