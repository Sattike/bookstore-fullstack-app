package com.bookstore.bookstore.service;

import com.bookstore.bookstore.dto.CartItemRequest;
import com.bookstore.bookstore.dto.CartItemResponse;
import com.bookstore.bookstore.dto.CartResponse;
import com.bookstore.bookstore.entity.Book;
import com.bookstore.bookstore.entity.CartItem;
import com.bookstore.bookstore.entity.User;
import com.bookstore.bookstore.exception.BadRequestException;
import com.bookstore.bookstore.exception.ResourceNotFoundException;
import com.bookstore.bookstore.repository.CartItemRepository;
import com.bookstore.bookstore.repository.UserRepository;
import java.math.BigDecimal;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartItemRepository cartItemRepository;
    private final UserRepository userRepository;
    private final BookService bookService;

    public CartResponse getCart(String email) {
        User user = findUserByEmail(email);
        return buildCartResponse(user.getId());
    }

    public CartResponse addToCart(String email, CartItemRequest request) {
        User user = findUserByEmail(email);
        Book book = bookService.findBook(request.getBookId());

        if (request.getQuantity() > book.getStock()) {
            throw new BadRequestException("Requested quantity exceeds available stock");
        }

        CartItem cartItem = cartItemRepository.findByUserIdAndBookId(user.getId(), book.getId())
                .orElseGet(CartItem::new);
        cartItem.setUser(user);
        cartItem.setBook(book);

        int newQuantity = request.getQuantity();
        if (cartItem.getId() != null) {
            newQuantity = cartItem.getQuantity() + request.getQuantity();
        }

        if (newQuantity > book.getStock()) {
            throw new BadRequestException("Total cart quantity exceeds available stock");
        }

        cartItem.setQuantity(newQuantity);
        cartItemRepository.save(cartItem);
        return buildCartResponse(user.getId());
    }

    public CartResponse removeFromCart(String email, Long bookId) {
        User user = findUserByEmail(email);
        CartItem cartItem = cartItemRepository.findByUserIdAndBookId(user.getId(), bookId)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found in cart"));
        cartItemRepository.delete(cartItem);
        return buildCartResponse(user.getId());
    }

    public List<CartItem> getCartItemsForUser(String email) {
        User user = findUserByEmail(email);
        return cartItemRepository.findByUserId(user.getId());
    }

    public void clearCart(Long userId) {
        cartItemRepository.deleteByUserId(userId);
    }

    public User findUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private CartResponse buildCartResponse(Long userId) {
        List<CartItemResponse> items = cartItemRepository.findByUserId(userId).stream()
                .map(this::mapCartItem)
                .toList();

        BigDecimal total = items.stream()
                .map(CartItemResponse::getSubtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new CartResponse(items, total);
    }

    private CartItemResponse mapCartItem(CartItem item) {
        BigDecimal subtotal = item.getBook().getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
        return new CartItemResponse(
                item.getBook().getId(),
                item.getBook().getTitle(),
                item.getBook().getImageUrl(),
                item.getBook().getPrice(),
                item.getQuantity(),
                item.getBook().getStock(),
                subtotal
        );
    }
}
