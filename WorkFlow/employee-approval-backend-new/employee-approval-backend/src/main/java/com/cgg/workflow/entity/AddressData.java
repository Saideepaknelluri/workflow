package com.cgg.workflow.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "address_data")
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
public class AddressData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String village;
    private String block;
    private String district;
    private String pinCode;
}