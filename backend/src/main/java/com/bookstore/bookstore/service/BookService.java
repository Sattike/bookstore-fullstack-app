package com.bookstore.bookstore.service;

import com.bookstore.bookstore.dto.BookRequest;
import com.bookstore.bookstore.dto.BookResponse;
import com.bookstore.bookstore.entity.Book;
import com.bookstore.bookstore.exception.ResourceNotFoundException;
import com.bookstore.bookstore.repository.BookRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class BookService {

    private final BookRepository bookRepository;

    public List<BookResponse> getAllBooks(String keyword) {
        List<Book> books;
        if (keyword == null || keyword.isBlank()) {
            books = bookRepository.findAll();
        } else {
            books = bookRepository.findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCaseOrCategoryContainingIgnoreCase(
                    keyword, keyword, keyword);
        }
        return books.stream().map(this::mapToResponse).toList();
    }

    public BookResponse getBookById(Long id) {
        Book book = findBook(id);
        return mapToResponse(book);
    }

    public BookResponse createBook(BookRequest request) {
        Book book = new Book();
        updateBookFields(book, request);
        return mapToResponse(bookRepository.save(book));
    }

    public BookResponse updateBook(Long id, BookRequest request) {
        Book book = findBook(id);
        updateBookFields(book, request);
        return mapToResponse(bookRepository.save(book));
    }

    public void deleteBook(Long id) {
        Book book = findBook(id);
        bookRepository.delete(book);
    }

    public Book findBook(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found with id: " + id));
    }

    private void updateBookFields(Book book, BookRequest request) {
        book.setTitle(request.getTitle());
        book.setAuthor(request.getAuthor());
        book.setDescription(request.getDescription());
        book.setPrice(request.getPrice());
        book.setStock(request.getStock());
        book.setCategory(request.getCategory());
        book.setImageUrl(request.getImageUrl());
    }

    public BookResponse mapToResponse(Book book) {
        return new BookResponse(
                book.getId(),
                book.getTitle(),
                book.getAuthor(),
                book.getDescription(),
                book.getPrice(),
                book.getStock(),
                book.getCategory(),
                book.getImageUrl()
        );
    }
}
