package com.pharmaproject.dto;

import com.pharmaproject.enums.OrderStatus;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class OrderDTO {
    private Long id;
    private LocalDateTime orderDate;
    private OrderStatus status;
    private Double totalAmount;
    
    public OrderDTO() {}
    
    public OrderDTO(Long id, LocalDateTime orderDate, OrderStatus status, Double totalAmount) {
        this.id = id;
        this.orderDate = orderDate;
        this.status = status;
        this.totalAmount = totalAmount;
    }
}