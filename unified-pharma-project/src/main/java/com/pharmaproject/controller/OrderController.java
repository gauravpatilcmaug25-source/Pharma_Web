package com.pharmaproject.controller;

import java.security.Principal;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.pharmaproject.dto.OrderDTO;
import com.pharmaproject.entity.Cart;
import com.pharmaproject.entity.CartItem;
import com.pharmaproject.entity.Order;
import com.pharmaproject.entity.User;
import com.pharmaproject.repository.CartItemRepository;
import com.pharmaproject.repository.CartRepository;
import com.pharmaproject.repository.OrderRepository;
import com.pharmaproject.repository.UserRepository;
import com.pharmaproject.service.InvoiceService;
import com.pharmaproject.service.OrderService;

import jakarta.transaction.Transactional;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private OrderService orderService;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private InvoiceService invoiceService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CartRepository cartRepository;

    @GetMapping("/test")
    public ResponseEntity<String> test() {
        return ResponseEntity.ok("Orders API is working!");
    }

    //
    @PostMapping("/place")

    @Transactional
    public ResponseEntity<?> placeOrder(java.security.Principal principal) {

        try {

            User user = userRepository.findByEmail(principal.getName())

                    .orElseThrow(() -> new RuntimeException("User not found"));

            Cart cart = cartRepository.findByUserId(user.getId())

                    .orElseThrow(() -> new RuntimeException("Cart not found"));

            List<CartItem> cartItems = cart.getCartItems();

            if (cartItems.isEmpty()) {

                return ResponseEntity.badRequest().body("Cart is empty");

            }
            Order order = orderService.placeOrder(user, cartItems);

            // Clear cart

            cartItemRepository.deleteAll(cartItems);
            cart.getCartItems().clear();
            cartRepository.save(cart);

            return ResponseEntity.ok(order);

        } catch (Exception e) {

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)

                    .body("Error placing order: " + e.getMessage());

        }

    }

    @GetMapping("/all")
    public ResponseEntity<List<OrderDTO>> getAllOrders() {
        List<OrderDTO> orders = orderService.getAllOrders();
        return ResponseEntity.ok(orders);
    }

    @GetMapping("/{orderId}/invoice")
    public ResponseEntity<?> downloadInvoice(@PathVariable Long orderId) {
        try {
            Order order = orderService.getOrderById(orderId);

            if (order == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Order not found");
            }

            byte[] invoicePdf = invoiceService.generateInvoice(order);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            headers.setContentDispositionFormData("filename", "invoice-order-" + orderId + ".pdf");

            return new ResponseEntity<>(invoicePdf, headers, HttpStatus.OK);

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error generating invoice: " + e.getMessage());
        }
    }
}