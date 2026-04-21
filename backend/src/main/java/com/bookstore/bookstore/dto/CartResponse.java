package com.bookstore.bookstore.dto;

import java.math.BigDecimal;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class CartResponse {

    private List<CartItemResponse> items;
    private BigDecimal totalAmount;
}
