package com.pharmaproject.service;

import com.pharmaproject.entity.Order;

public interface InvoiceService {
    byte[] generateInvoice(Order order);
}