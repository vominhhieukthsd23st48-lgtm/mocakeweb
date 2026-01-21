package com.mocake.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartItem {
    private Long cakeId;
    private String cakeName;
    private String cakeImage;
    private BigDecimal price;
    private Integer quantity;
    private BigDecimal subtotal;
}


