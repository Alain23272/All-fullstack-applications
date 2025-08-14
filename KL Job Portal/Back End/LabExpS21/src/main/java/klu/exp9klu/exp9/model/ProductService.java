package klu.exp9klu.exp9.model;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import klu.exp9klu.exp9.repository.ProductRepository;

import java.util.List;

@Service
public class ProductService {
    @Autowired
    private ProductRepository repository;

    public List<product> getAllProducts() {
        return repository.findAll();
    }

    public product saveProduct(product product) {
        return repository.save(product);
    }

    public product updateProduct(Long id, product product) {
        product.setId(id);
        return repository.save(product);
    }

    public void deleteProduct(Long id) {
        repository.deleteById(id);
    }
}