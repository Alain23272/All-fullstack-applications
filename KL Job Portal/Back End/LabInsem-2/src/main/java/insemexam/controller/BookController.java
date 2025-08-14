package insemexam.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import insemexam.model.Book;
import insemexam.model.BookService;
import java.util.List;

@RestController
@RequestMapping("/books")
public class BookController {

    private final BookService BS;

    public BookController(BookService BS) {
        this.BS = BS;
    }

    @PostMapping
    public Book addBook(@RequestBody Book book) {
        return BS.addBook(book);
    }

    @GetMapping("/author")
    public List<Book> getBooksByAuthor(@RequestParam String author) {
        return BS.getBooksByAuthor(author);
    }
}
