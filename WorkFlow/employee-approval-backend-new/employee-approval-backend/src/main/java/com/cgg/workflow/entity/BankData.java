package com.cgg.workflow.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "bank_data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
/*
 * @Data
 * 
 * @NoArgsConstructor
 * 
 * @AllArgsConstructor
 */
public class BankData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String bankName;
    private String accountNumber;
    private String branch;
    private String ifscCode;
}