package com.cgg.workflow.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "service_master")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ServiceMaster {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "service_id")
    private Long id;

    @Column(name = "service_name", nullable = false, unique = true, length = 200)
    private String serviceName;

    @Column(name = "service_url", nullable = false, length = 500)
    private String serviceUrl;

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
}
