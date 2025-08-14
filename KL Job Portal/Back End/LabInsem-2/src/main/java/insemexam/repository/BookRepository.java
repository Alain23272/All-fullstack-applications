package insemexam.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import insemexam.model.Book;
import java.util.List;

public interface BookRepository extends JpaRepository<Book, Long> {
    List<Book> findByAuthor(String author);
}
