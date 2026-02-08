package com.pharmaproject.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.pharmaproject.entity.Product;
import com.pharmaproject.enums.ProductCategory;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategory(ProductCategory category);
    List<Product> findByNameContainingIgnoreCase(String keyword);
}