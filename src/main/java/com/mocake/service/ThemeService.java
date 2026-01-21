package com.mocake.service;

import com.mocake.dto.ThemeRequest;
import com.mocake.entity.Theme;
import com.mocake.repository.ThemeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ThemeService {
    private final ThemeRepository themeRepository;

    public List<Theme> getAllThemes() {
        return themeRepository.findAll();
    }

    public Theme getThemeById(Long id) {
        return themeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy chủ đề với ID: " + id));
    }

    @Transactional
    public Theme createTheme(ThemeRequest request) {
        if (themeRepository.existsByName(request.getName())) {
            throw new RuntimeException("Chủ đề đã tồn tại: " + request.getName());
        }

        Theme theme = new Theme();
        theme.setName(request.getName());
        theme.setDescription(request.getDescription());
        theme.setImageUrl(request.getImageUrl());
        return themeRepository.save(theme);
    }

    @Transactional
    public Theme updateTheme(Long id, ThemeRequest request) {
        Theme theme = getThemeById(id);

        // Check if name is being changed and if new name already exists
        if (!theme.getName().equals(request.getName()) && themeRepository.existsByName(request.getName())) {
            throw new RuntimeException("Chủ đề đã tồn tại: " + request.getName());
        }

        theme.setName(request.getName());
        theme.setDescription(request.getDescription());
        theme.setImageUrl(request.getImageUrl());
        return themeRepository.save(theme);
    }

    @Transactional
    public void deleteTheme(Long id) {
        Theme theme = getThemeById(id);
        themeRepository.delete(theme);
    }
}


