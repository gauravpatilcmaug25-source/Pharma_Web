package com.pharmaproject.exception;

public class ApiException extends RuntimeException {
    public ApiException(String message) {
        super(message);
    }
}