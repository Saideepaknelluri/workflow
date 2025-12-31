package com.cgg.workflow.controller;

import com.cgg.workflow.dto.ServiceRequest;
import com.cgg.workflow.dto.ServiceResponse;
import com.cgg.workflow.service.ServiceMasterService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/services")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ServiceMasterController {

    private final ServiceMasterService serviceMasterService;

    @PostMapping
    public ResponseEntity<ServiceResponse> createService(@RequestBody ServiceRequest request,
                                                         HttpServletRequest httpRequest) {
        ServiceResponse res = serviceMasterService.createService(request, httpRequest);
        return ResponseEntity.ok(res);
    }

    @GetMapping
    public ResponseEntity<List<ServiceResponse>> getAllServices() {
        return ResponseEntity.ok(serviceMasterService.getAllServices());
    }

    @GetMapping("/active")
    public ResponseEntity<List<ServiceResponse>> getActiveServices() {
        return ResponseEntity.ok(serviceMasterService.getActiveServices());
    }

    @PutMapping("/{serviceId}")
    public ResponseEntity<ServiceResponse> updateService(@PathVariable Long serviceId,
                                                         @RequestBody ServiceRequest request,
                                                         HttpServletRequest httpRequest) {
        ServiceResponse res = serviceMasterService.updateService(serviceId, request, httpRequest);
        return ResponseEntity.ok(res);
    }

    @DeleteMapping("/{serviceId}")
    public ResponseEntity<Void> deleteService(@PathVariable Long serviceId) {
        serviceMasterService.deleteService(serviceId);
        return ResponseEntity.noContent().build();
    }
}

