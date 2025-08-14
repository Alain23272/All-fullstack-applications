package klu.exp9klu.exp9.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import klu.exp9klu.exp9.model.ProductService;
import klu.exp9klu.exp9.model.product;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5173") // Adjust the port if necessary
public class ProductController {
    @Autowired
    private ProductService service;

    @GetMapping
    public List<product> getAllProducts() {
        return service.getAllProducts();
    }

    @PostMapping
    public product addProduct(@RequestBody product product) {
        return service.saveProduct(product);
    }

    @PutMapping("/{id}")
    public product updateProduct(@PathVariable Long id, @RequestBody product product) {
        return service.updateProduct(id, product);
    }

    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id) {
        service.deleteProduct(id);
    }
}