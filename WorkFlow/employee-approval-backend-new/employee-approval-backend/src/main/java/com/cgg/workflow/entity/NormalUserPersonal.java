package com.cgg.workflow.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.OffsetDateTime;
import java.time.LocalDate;

@Entity
@Table(name = "normal_user_personal")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NormalUserPersonal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // owning side
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "normal_user_id", nullable = false)
    private NormalUser normalUser;

    @Column(name = "first_name", length = 200)
    private String firstName;

    @Column(name = "last_name", length = 200)
    private String lastName;

    @Column(name = "dob")
    private LocalDate dob;

    @Column(name = "gender", length = 30)
    private String gender;

    @Column(name = "aadhaar", length = 20)
    private String aadhaar;

    @Column(name = "pan", length = 20)
    private String pan;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private OffsetDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private OffsetDateTime updatedAt;
}
