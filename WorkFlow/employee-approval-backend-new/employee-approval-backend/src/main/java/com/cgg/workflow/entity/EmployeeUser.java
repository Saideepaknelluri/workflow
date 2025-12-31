package com.cgg.workflow.entity;
import lombok.*;
import jakarta.persistence.*;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EmployeeUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

   
    @Column(name = "user_id", nullable = false)
    private Long userId;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "bank_id")
    private BankData bankData;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "address_id")
    private AddressData addressData;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "personal_id")
    private PersonalData personalData;

    // ===== WORKFLOW FIELDS =====

 
       // PENDING_HR, PENDING_ADMIN, APPROVED, REJECTED_HR, REJECTED_ADMIN
     

   
   
}