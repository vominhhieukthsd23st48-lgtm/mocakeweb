package com.mocake.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ThemeRequest {
    @NotBlank(message = "Tên chủ đề không được để trống")
    private String name;

    private String description;
    private String imageUrl;
}


