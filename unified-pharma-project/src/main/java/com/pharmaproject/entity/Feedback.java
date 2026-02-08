package com.pharmaproject.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Entity
@Table(name = "feedback")
@Data
@EqualsAndHashCode(callSuper = true)
public class Feedback extends BaseEntity {

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String message;
}