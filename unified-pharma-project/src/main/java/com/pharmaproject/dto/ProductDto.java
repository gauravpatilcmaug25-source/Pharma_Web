package com.pharmaproject.dto;

import com.pharmaproject.enums.ProductCategory;
import lombok.Data;

@Data
public class ProductDto {
    private Long id;
    private String name;
    private String description;
    private Double price;
    private String imageUrl;
    private ProductCategory category;
    private Integer stock;
}