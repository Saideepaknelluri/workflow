package com.cgg.workflow.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "user_master")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserEntity {
//     @ManyToOne(fetch = FetchType.LAZY)
// @JoinColumn(name = "normal_user_id")
// private NormalUser normalUser;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "user_id")
    private Long id;   // user_id (PK)

    @ManyToOne
    @JoinColumn(name = "role_id", nullable = false)
    private Role role; // FK -> role_master.role_id

    @Column(name = "username", nullable = false, unique = true, length = 100)
    private String username;

    @Column(name = "password", nullable = false, length = 255)
    private String password; // will store encoded password

    @Column(name = "is_active")
    private Boolean active = true;

    @Column(name = "created_ip", length = 50)
    private String createdIp;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
  //  private String email;
}
