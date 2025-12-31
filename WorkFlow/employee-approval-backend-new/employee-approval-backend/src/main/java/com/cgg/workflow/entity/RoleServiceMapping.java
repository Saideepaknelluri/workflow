package com.cgg.workflow.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "role_service_mapping",
       uniqueConstraints = @UniqueConstraint(columnNames = {"role_id", "service_id"}))
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RoleServiceMapping {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "mapping_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "role_id", nullable = false)
    private Role role;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "service_id", nullable = false)
    private ServiceMaster service;
}
