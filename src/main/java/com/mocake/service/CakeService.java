package com.mocake.service;

import com.mocake.entity.Cake;
import com.mocake.entity.Category;
import com.mocake.entity.Theme;
import com.mocake.repository.CakeRepository;
import com.mocake.repository.CategoryRepository;
import com.mocake.repository.ThemeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CakeService {
    private final CakeRepository cakeRepository;
    private final CategoryRepository categoryRepository;
    private final ThemeRepository themeRepository;

    public List<Cake> getAllCakes() {
        return cakeRepository.findAll();
    }

    public List<Cake> getAvailableCakes() {
        return cakeRepository.findByStatus(Cake.CakeStatus.AVAILABLE);
    }

    public Optional<Cake> getCakeById(Long id) {
        return cakeRepository.findById(id);
    }

    public List<Cake> getCakesByCategory(Long categoryId) {
        return cakeRepository.findByCategoryId(categoryId);
    }

    public List<Cake> searchCakes(String keyword) {
        return cakeRepository.searchByNameOrDescription(keyword);
    }

    public List<Cake> searchCakesByCategory(Long categoryId, String keyword) {
        if (categoryId == null) {
            return searchCakes(keyword);
        }
        return cakeRepository.searchByCategoryAndKeyword(categoryId, keyword);
    }

    public List<Cake> getCakesByTheme(Long themeId) {
        return cakeRepository.findByThemeId(themeId);
    }

    public List<Cake> searchCakesByTheme(Long themeId, String keyword) {
        if (themeId == null) {
            return searchCakes(keyword);
        }
        return cakeRepository.searchByThemeAndKeyword(themeId, keyword);
    }

    @Transactional
    public Cake createCake(Cake cake) {
        Category category = categoryRepository.findById(cake.getCategory().getId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        cake.setCategory(category);

        // Set theme if provided
        if (cake.getTheme() != null && cake.getTheme().getId() != null) {
            Theme theme = themeRepository.findById(cake.getTheme().getId())
                    .orElseThrow(() -> new RuntimeException("Theme not found"));
            cake.setTheme(theme);
        } else {
            cake.setTheme(null);
        }

        return cakeRepository.save(cake);
    }

    @Transactional
    public Cake updateCake(Long id, Cake cakeDetails) {
        Cake cake = cakeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cake not found"));

        cake.setName(cakeDetails.getName());
        cake.setDescription(cakeDetails.getDescription());
        cake.setPrice(cakeDetails.getPrice());
        cake.setImageUrl(cakeDetails.getImageUrl());
        cake.setStatus(cakeDetails.getStatus());

        if (cakeDetails.getCategory() != null && cakeDetails.getCategory().getId() != null) {
            Category category = categoryRepository.findById(cakeDetails.getCategory().getId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            cake.setCategory(category);
        }

        // Update theme if provided
        if (cakeDetails.getTheme() != null && cakeDetails.getTheme().getId() != null) {
            Theme theme = themeRepository.findById(cakeDetails.getTheme().getId())
                    .orElseThrow(() -> new RuntimeException("Theme not found"));
            cake.setTheme(theme);
        } else {
            cake.setTheme(null);
        }

        return cakeRepository.save(cake);
    }

    @Transactional
    public void deleteCake(Long id) {
        Cake cake = cakeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cake not found"));
        cakeRepository.delete(cake);
    }
}
