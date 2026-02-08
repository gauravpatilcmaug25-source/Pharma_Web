package com.pharmaproject.service;

import java.util.Map;

public interface PaymentService {
    Map<String, Object> createOrder(Integer amount) throws Exception;
    boolean verifyPayment(String orderId, String paymentId, String signature) throws Exception;
}