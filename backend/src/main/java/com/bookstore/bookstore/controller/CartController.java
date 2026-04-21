package com.bookstore.bookstore.controller;

import com.bookstore.bookstore.dto.CartItemRequest;
import com.bookstore.bookstore.dto.CartResponse;
import com.bookstore.bookstore.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public CartResponse getCart(Authentication authentication) {
        return cartService.getCart(authentication.getName());
    }

    @PostMapping("/items")
    public CartResponse addToCart(@Valid @RequestBody CartItemRequest request, Authentication authentication) {
        return cartService.addToCart(authentication.getName(), request);
    }

    @DeleteMapping("/items/{bookId}")
    public CartResponse removeFromCart(@PathVariable Long bookId, Authentication authentication) {
        return cartService.removeFromCart(authentication.getName(), bookId);
    }
}
