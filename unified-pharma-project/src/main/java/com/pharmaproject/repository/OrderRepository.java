package com.pharmaproject.repository;

import com.pharmaproject.entity.Order;
import com.pharmaproject.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByCustomerOrderByOrderDateDesc(User customer);
}