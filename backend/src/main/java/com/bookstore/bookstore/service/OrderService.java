package com.bookstore.bookstore.service;

import com.bookstore.bookstore.dto.OrderItemResponse;
import com.bookstore.bookstore.dto.OrderResponse;
import com.bookstore.bookstore.entity.Book;
import com.bookstore.bookstore.entity.BookOrder;
import com.bookstore.bookstore.entity.CartItem;
import com.bookstore.bookstore.entity.OrderItem;
import com.bookstore.bookstore.entity.User;
import com.bookstore.bookstore.exception.BadRequestException;
import com.bookstore.bookstore.repository.BookRepository;
import com.bookstore.bookstore.repository.OrderRepository;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final CartService cartService;
    private final OrderRepository orderRepository;
    private final BookRepository bookRepository;

    @Transactional
    public OrderResponse placeOrder(String email) {
        User user = cartService.findUserByEmail(email);
        List<CartItem> cartItems = cartService.getCartItemsForUser(email);

        if (cartItems.isEmpty()) {
            throw new BadRequestException("Cart is empty");
        }

        BookOrder order = new BookOrder();
        order.setUser(user);
        order.setOrderDate(LocalDateTime.now());
        order.setStatus("PLACED");

        List<OrderItem> orderItems = new ArrayList<>();
        BigDecimal total = BigDecimal.ZERO;

        for (CartItem cartItem : cartItems) {
            Book book = cartItem.getBook();
            if (cartItem.getQuantity() > book.getStock()) {
                throw new BadRequestException("Not enough stock for book: " + book.getTitle());
            }

            book.setStock(book.getStock() - cartItem.getQuantity());
            bookRepository.save(book);

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setBook(book);
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setPrice(book.getPrice());
            orderItems.add(orderItem);

            total = total.add(book.getPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity())));
        }

        order.setTotalAmount(total);
        order.setOrderItems(orderItems);

        BookOrder savedOrder = orderRepository.save(order);
        cartService.clearCart(user.getId());
        return mapOrder(savedOrder);
    }

    public List<OrderResponse> getOrdersByUser(String email) {
        User user = cartService.findUserByEmail(email);
        return orderRepository.findByUserIdOrderByOrderDateDesc(user.getId()).stream()
                .map(this::mapOrder)
                .toList();
    }

    private OrderResponse mapOrder(BookOrder order) {
        List<OrderItemResponse> items = order.getOrderItems().stream()
                .map(item -> new OrderItemResponse(
                        item.getBook().getId(),
                        item.getBook().getTitle(),
                        item.getPrice(),
                        item.getQuantity(),
                        item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()))
                ))
                .toList();

        return new OrderResponse(
                order.getId(),
                order.getOrderDate(),
                order.getStatus(),
                order.getTotalAmount(),
                items
        );
    }
}
