package com.pharmaproject.service;

import com.pharmaproject.dto.OrderDTO;
import com.pharmaproject.entity.Order;
import com.pharmaproject.entity.User;
import com.pharmaproject.entity.CartItem;
import java.util.List;

public interface OrderService {
    Order placeOrder(User customer, List<CartItem> cartItems);
    List<OrderDTO> getOrderHistory(User customer);
    List<OrderDTO> getAllOrders();
    Order getOrderById(Long orderId);
}