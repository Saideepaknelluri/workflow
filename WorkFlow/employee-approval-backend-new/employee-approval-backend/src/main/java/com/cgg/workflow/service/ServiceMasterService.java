package com.cgg.workflow.service;

import com.cgg.workflow.dto.ServiceRequest;
import com.cgg.workflow.dto.ServiceResponse;
import com.cgg.workflow.entity.ServiceMaster;
import com.cgg.workflow.repository.ServiceRepository;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ServiceMasterService {

    private final ServiceRepository serviceRepository;

    @Transactional
    public ServiceResponse createService(ServiceRequest request, HttpServletRequest httpRequest) {
        // Optional uniqueness check
        serviceRepository.findByServiceNameIgnoreCase(request.getServiceName())
                .ifPresent(s -> { throw new RuntimeException("Service already exists: " + request.getServiceName()); });

        String clientIp = httpRequest.getRemoteAddr();

        ServiceMaster s = ServiceMaster.builder()
                .serviceName(request.getServiceName())
                .serviceUrl(request.getServiceUrl())
                .active(request.getActive() == null ? true : request.getActive())
                .createdIp(clientIp)
                .build();

        ServiceMaster saved = serviceRepository.save(s);

        return toDto(saved);
    }

    public List<ServiceResponse> getActiveServices() {
        return serviceRepository.findByActiveTrue().stream().map(this::toDto).toList();
    }

    public List<ServiceResponse> getAllServices() {
        return serviceRepository.findAll().stream().map(this::toDto).toList();
    }

    @Transactional
    public ServiceResponse updateService(Long id, ServiceRequest request, HttpServletRequest httpRequest) {
        ServiceMaster existing = serviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Service not found with id: " + id));

        if (request.getServiceName() != null) existing.setServiceName(request.getServiceName());
        if (request.getServiceUrl() != null) existing.setServiceUrl(request.getServiceUrl());
        if (request.getActive() != null) existing.setActive(request.getActive());

        existing.setCreatedIp(existing.getCreatedIp()); // keep original createdIp
        // updatedAt handled by @UpdateTimestamp

        ServiceMaster saved = serviceRepository.save(existing);
        return toDto(saved);
    }

    @Transactional
    public void deleteService(Long id) {
        // Soft delete by setting active = false
        ServiceMaster s = serviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Service not found with id: " + id));
        s.setActive(false);
        serviceRepository.save(s);
    }

    private ServiceResponse toDto(ServiceMaster s) {
        return ServiceResponse.builder()
                .serviceId(s.getId())
                .serviceName(s.getServiceName())
                .serviceUrl(s.getServiceUrl())
                .active(s.getActive())
                .createdIp(s.getCreatedIp())
                .createdAt(s.getCreatedAt())
                .updatedAt(s.getUpdatedAt())
                .build();
    }
}
