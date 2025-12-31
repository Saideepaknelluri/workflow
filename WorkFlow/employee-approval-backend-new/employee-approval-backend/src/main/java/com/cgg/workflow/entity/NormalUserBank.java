    package com.cgg.workflow.entity;

    import jakarta.persistence.*;
    import lombok.*;
    import org.hibernate.annotations.CreationTimestamp;
    import org.hibernate.annotations.UpdateTimestamp;

    import java.time.OffsetDateTime;

    @Entity
    @Table(name = "normal_user_bank")
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public class NormalUserBank {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "normal_user_id", nullable = false)
        private NormalUser normalUser;

        @Column(name = "bank_name", length = 200)
        private String bankName;

        @Column(name = "branch", length = 200)
        private String branch;

        @Column(name = "account_number", length = 50)
        private String accountNumber;

        @Column(name = "ifsc", length = 20)
        private String ifsc;

        @CreationTimestamp
        @Column(name = "created_at", updatable = false)
        private OffsetDateTime createdAt;

        @UpdateTimestamp
        @Column(name = "updated_at")
        private OffsetDateTime updatedAt;
    }
