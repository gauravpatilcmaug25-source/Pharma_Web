package com.pharmaproject.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.pharmaproject.entity.CartItem;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    CartItem findByCartIdAndProductId(Long cartId, Long productId);
    void deleteByCartId(Long cartId);
}