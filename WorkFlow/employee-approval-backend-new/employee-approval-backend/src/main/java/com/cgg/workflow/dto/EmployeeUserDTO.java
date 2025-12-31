package com.cgg.workflow.dto;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeUserDTO {

    private Long id;

    private BankDataDTO bankData;

    private AddressDataDTO addressData;

    private PersonalDataDTO personalData;

    private Long userId;

    // ===== workflow fields for frontend =====
    // e.g. "PENDING_HR"
   
}