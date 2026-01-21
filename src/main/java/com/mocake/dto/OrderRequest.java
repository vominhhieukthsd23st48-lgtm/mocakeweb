package com.mocake.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class OrderRequest {
    @NotEmpty(message = "Order items cannot be empty")
    private List<CartItem> items;

    @NotNull(message = "Total amount is required")
    private Double totalAmount;

    private String deliveryAddress;
    private String phoneNumber;
    private String notes;
}


