package klu.exp9klu.exp9.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import klu.exp9klu.exp9.model.product;

public interface ProductRepository extends JpaRepository<product, Long> {
}