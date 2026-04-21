package com.bookstore.bookstore.repository;

import com.bookstore.bookstore.entity.BookOrder;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<BookOrder, Long> {

    List<BookOrder> findByUserIdOrderByOrderDateDesc(Long userId);
}
