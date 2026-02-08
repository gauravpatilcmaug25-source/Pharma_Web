package com.pharmaproject.service;

import com.pharmaproject.entity.Cart;
import com.pharmaproject.entity.CartItem;
import com.pharmaproject.entity.Product;
import com.pharmaproject.entity.User;
import com.pharmaproject.repository.CartItemRepository;
import com.pharmaproject.repository.CartRepository;
import com.pharmaproject.repository.ProductRepository;
import com.pharmaproject.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@Service
public class CartServiceImpl implements CartService {

    @Autowired private UserRepository userRepository;
    @Autowired private CartRepository cartRepository;
    @Autowired private CartItemRepository itemRepository;
    @Autowired private ProductRepository productRepository;

    public static class CartItemResponse {
        public Long itemId;
        public Long productId;
        public String productName;
        public Integer quantity;
        public Double price;

        public CartItemResponse(Long itemId, Long productId, String productName,
                                Integer quantity, Double price) {
            this.itemId = itemId;
            this.productId = productId;
            this.productName = productName;
            this.quantity = quantity;
            this.price = price;
        }
    }

    public static class CartResponse {
        public Long cartId;
        public List<CartItemResponse> items;
        public Double total;

        public CartResponse(Long cartId, List<CartItemResponse> items, Double total) {
            this.cartId = cartId;
            this.items = items;
            this.total = total;
        }
    }

    @Transactional
    @Override
    public Object getCart(Principal principal) {
        User user = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        List<CartItemResponse> items = cart.getCartItems()
                .stream()
                .map(ci -> new CartItemResponse(
                        ci.getId(),
                        ci.getProduct().getId(),
                        ci.getProduct().getName(),
                        ci.getQuantity(),
                        ci.getProduct().getPrice()
                ))
                .toList();

        double total = items.stream()
                .mapToDouble(i -> i.quantity * i.price)
                .sum();

        return new CartResponse(cart.getId(), items, total);
    }

    @Transactional
    @Override
    public Object addToCart(Map<String, Object> body, Principal principal) {
        Long productId = Long.valueOf(body.get("productId").toString());
        Integer qty = Integer.valueOf(body.get("quantity").toString());

        User user = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Cart missing"));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Invalid product"));

        CartItem existing = itemRepository.findByCartIdAndProductId(cart.getId(), productId);

        if (existing != null) {
            existing.setQuantity(existing.getQuantity() + qty);
            itemRepository.save(existing);
        } else {
            CartItem item = new CartItem();
            item.setCart(cart);
            item.setProduct(product);
            item.setQuantity(qty);
            cart.getCartItems().add(item);
        }

        return getCart(principal);
    }

    @Transactional
    @Override
    public Object updateQuantity(Long itemId, Integer qty) {
        CartItem item = itemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        item.setQuantity(qty);
        itemRepository.save(item);
        return "Quantity updated";
    }

    @Transactional
    @Override
    public String deleteItem(Long itemId) {
        itemRepository.deleteById(itemId);
        return "Item removed";
    }

    @Transactional
    @Override
    public String clearCart(Principal principal) {
        User user = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        // Delete all cart items
        itemRepository.deleteByCartId(cart.getId());
        
        return "Cart cleared";
    }
}