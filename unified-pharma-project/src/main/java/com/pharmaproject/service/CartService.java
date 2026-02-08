package com.pharmaproject.service;

import java.security.Principal;
import java.util.Map;

public interface CartService {
    Object getCart(Principal principal);
    Object addToCart(Map<String, Object> body, Principal principal);
    Object updateQuantity(Long itemId, Integer qty);
    String deleteItem(Long itemId);
    String clearCart(Principal principal);
}