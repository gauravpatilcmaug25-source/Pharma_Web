package com.pharmaproject.entity;

import com.pharmaproject.enums.ProductCategory;
import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Entity
@Table(name = "products")
@Data
@EqualsAndHashCode(callSuper = true)
public class Product extends BaseEntity {

    private String name;
    private String description;
    private Double price;
    private String imageUrl;

    @Enumerated(EnumType.STRING)
    @Column(length = 100)
    private ProductCategory category;

    private Integer stock;
}