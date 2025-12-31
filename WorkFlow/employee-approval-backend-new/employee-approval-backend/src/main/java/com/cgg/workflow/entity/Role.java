package com.cgg.workflow.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "role_master")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Role {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "role_id")
    private Long id;  // role_id (PK)

    @Column(name = "role_name", nullable = false, unique = true, length = 50)
    private String roleName;     // e.g. DG, ADG, HR

    @Column(name = "password", length = 255)
    private String password;     // if you later decide not to use, we can remove

    @Column(name = "is_deleted")
    private Boolean deleted = false;  // easy delete flag

    @Column(name = "created_ip", length = 50)
    private String createdIp;    // IP of admin who created the role

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;  // timestamp of creation

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;  // timestamp of last update
}
