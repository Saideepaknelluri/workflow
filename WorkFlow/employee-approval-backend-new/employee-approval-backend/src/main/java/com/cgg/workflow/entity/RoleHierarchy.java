package com.cgg.workflow.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "role_hierarchy",
       uniqueConstraints = {
           @UniqueConstraint(columnNames = {"service_id", "level_no"}),
           @UniqueConstraint(columnNames = {"service_id", "role_id"})
       })
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RoleHierarchy {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "hierarchy_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "service_id", nullable = false)
    private ServiceMaster service;

    @Column(name = "level_no", nullable = false)
    private Integer levelNo; // 1 = lowest, higher numbers = higher priority

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "role_id", nullable = false)
    private Role role;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
}
