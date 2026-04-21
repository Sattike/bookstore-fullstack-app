package com.bookstore.bookstore.config;

import com.bookstore.bookstore.entity.Book;
import com.bookstore.bookstore.entity.Role;
import com.bookstore.bookstore.entity.User;
import com.bookstore.bookstore.repository.BookRepository;
import com.bookstore.bookstore.repository.UserRepository;
import java.math.BigDecimal;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final BookRepository bookRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@bookstore.com")) {
            User admin = new User();
            admin.setName("Admin");
            admin.setEmail("admin@bookstore.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ROLE_ADMIN);
            userRepository.save(admin);
        }

        if (!userRepository.existsByEmail("user@bookstore.com")) {
            User user = new User();
            user.setName("Demo User");
            user.setEmail("user@bookstore.com");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setRole(Role.ROLE_USER);
            userRepository.save(user);
        }

        if (bookRepository.count() == 0) {
            bookRepository.save(createBook(
                    "Clean Code",
                    "Robert C. Martin",
                    "A practical guide to writing clean, maintainable, and readable code.",
                    new BigDecimal("499.00"),
                    15,
                    "Programming",
                    "https://images.unsplash.com/photo-1512820790803-83ca734da794"
            ));
            bookRepository.save(createBook(
                    "Atomic Habits",
                    "James Clear",
                    "A bestselling book about habit building and small improvements that create big results.",
                    new BigDecimal("399.00"),
                    20,
                    "Self Help",
                    "https://images.unsplash.com/photo-1544947950-fa07a98d237f"
            ));
            bookRepository.save(createBook(
                    "The Alchemist",
                    "Paulo Coelho",
                    "A timeless novel about dreams, courage, and following your personal legend.",
                    new BigDecimal("299.00"),
                    12,
                    "Fiction",
                    "https://images.unsplash.com/photo-1516979187457-637abb4f9353"
            ));
        }
    }

    private Book createBook(String title, String author, String description, BigDecimal price,
                            Integer stock, String category, String imageUrl) {
        Book book = new Book();
        book.setTitle(title);
        book.setAuthor(author);
        book.setDescription(description);
        book.setPrice(price);
        book.setStock(stock);
        book.setCategory(category);
        book.setImageUrl(imageUrl);
        return book;
    }
}
