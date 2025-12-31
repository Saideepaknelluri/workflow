package com.cgg.workflow.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.OffsetDateTime;
import java.util.List;

@Entity
@Table(name = "normal_users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NormalUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "normal_user_id")
    private Long id;

    @Column(name = "username", nullable = false, unique = true, length = 150)
    private String username;

    @Column(name = "password_hash", nullable = false, length = 255)
    private String passwordHash;

    @Column(name = "email", length = 255)
    private String email;

    @Column(name = "phone", length = 50)
    private String phone;

    @Column(name = "is_active")
    private Boolean active = true;

    // NEW: role mapping (optional, keep for reporting)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "role_id")
    private Role role;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private OffsetDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private OffsetDateTime updatedAt;

    // relationships (one-to-many / one-to-one)
    @OneToOne(mappedBy = "normalUser", cascade = CascadeType.ALL, fetch = FetchType.LAZY, orphanRemoval = true)
    private NormalUserPersonal personal;

    @OneToMany(mappedBy = "normalUser", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<NormalUserAddress> addresses;

    @OneToMany(mappedBy = "normalUser", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<NormalUserBank> banks;
}
