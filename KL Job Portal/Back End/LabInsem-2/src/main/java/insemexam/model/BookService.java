package insemexam.model;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import insemexam.repository.BookRepository;
import java.util.List;

@Service
public class BookService {

    private final BookRepository BR;

    @Autowired
    public BookService(BookRepository BR) {
        this.BR = BR;
    }

    // Method to add a book
    public Book addBook(Book book) {
        return BR.save(book);
    }

    // Method to get books by author
    public List<Book> getBooksByAuthor(String author) {
        return BR.findByAuthor(author);
    }

    // Method to get all books
    public List<Book> getAllBooks() {
        return BR.findAll();
    }
}
