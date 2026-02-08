package com.pharmaproject.service;

import java.util.List;
import com.pharmaproject.dto.ProductDto;
import com.pharmaproject.enums.ProductCategory;

public interface ProductService {
    ProductDto createProduct(ProductDto dto);
    ProductDto updateProduct(Long id, ProductDto dto);
    void deleteProduct(Long id);
    ProductDto getProduct(Long id);
    List<ProductDto> getAllProducts();
    List<ProductDto> getProductByCategory(ProductCategory category);
    List<ProductDto> searchProducts(String keyword);
}