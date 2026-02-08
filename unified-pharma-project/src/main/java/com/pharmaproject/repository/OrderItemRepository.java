package com.pharmaproject.repository;

import com.pharmaproject.entity.OrderItem;
import com.pharmaproject.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    List<OrderItem> findByProduct(Product product);
    
    @Modifying
    @Query("UPDATE OrderItem oi SET oi.product = null, oi.productName = :name, oi.productDescription = :desc WHERE oi.product.id = :productId")
    void nullifyProductReference(@Param("productId") Long productId, @Param("name") String name, @Param("desc") String description);
}