package com.cgg.workflow.dto;

import lombok.Data;

@Data
public class NormalUserSignupRequest {
    private String username;
    private String password;
    private String email;
    private String phone;
     private Long roleId;

    // NOTE: Frontend must NOT send these fields during signup.
    // These are kept in DTO only for compatibility but WILL NOT be persisted at signup.
    // Personal / Address / Bank MUST be collected later inside the Application form (ApplicationRequest.data).
    private PersonalDto personal;
    private AddressDto address;
    private BankDto bank;

    @Data
    public static class PersonalDto {
        private String firstName;
        private String lastName;
        private String dob; // ISO date
        private String gender;
        private String aadhaar;
        private String pan;
    }

    @Data
    public static class AddressDto {
        private String addressType;
        private String addressLine1;
        private String addressLine2;
        private String city;
        private String state;
        private String postalCode;
        private String country;
    }

    @Data
    public static class BankDto {
        private String bankName;
        private String branch;
        private String accountNumber;
        private String ifsc;
    }
}
