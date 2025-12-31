package com.cgg.workflow.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.cgg.workflow.dto.ApplicationRequest;
import com.cgg.workflow.dto.ApplicationResponse;
import com.cgg.workflow.dto.ApplicationResubmitRequest;
import com.cgg.workflow.entity.Application;
import com.cgg.workflow.entity.ApplicationStatusLog;
import com.cgg.workflow.entity.ApplicationTask;
import com.cgg.workflow.entity.RoleHierarchy;
import com.cgg.workflow.entity.ServiceMaster;
import com.cgg.workflow.entity.UserEntity;
import com.cgg.workflow.repository.ApplicationRepository;
import com.cgg.workflow.repository.ApplicationStatusLogRepository;
import com.cgg.workflow.repository.ApplicationTaskRepository;
import com.cgg.workflow.repository.RoleHierarchyRepository;
import com.cgg.workflow.repository.ServiceRepository;
import com.cgg.workflow.repository.UserRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ApplicationService {
   // private final EmailService emailService;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final ServiceRepository serviceRepository;
    private final RoleHierarchyRepository roleHierarchyRepository;
    private final ApplicationTaskRepository taskRepository;
    private final ApplicationStatusLogRepository statusLogRepository;
    private final ObjectMapper objectMapper;

    /* =========================================================
       SUBMIT NEW APPLICATION
       ========================================================= */
    @Transactional
    public ApplicationResponse submitApplication(ApplicationRequest req) {

        // 1️⃣ Validate user
        UserEntity user = userRepository.findById(req.getUserId())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.BAD_REQUEST, "User not found"));

        // 2️⃣ Validate service
        ServiceMaster service = serviceRepository.findById(req.getServiceId())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.BAD_REQUEST, "Service not found"));

        // 3️⃣ Convert data object → JSON
        String dataJson;
        try {
            dataJson = objectMapper.writeValueAsString(req.getData());
        } catch (Exception e) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid JSON data");
        }

        // 4️⃣ Create application
        Application app = Application.builder()
                .user(user)
                .service(service)
                .referenceNo(req.getReferenceNo())
                .dataJson(dataJson)
                .status("SUBMITTED")
                .currentLevel(1)
                .build();

        applicationRepository.save(app);

        // 5️⃣ Status log
        statusLogRepository.save(
                ApplicationStatusLog.builder()
                        .application(app)
                        .action("SUBMITTED")
                        .build()
        );
        // emailService.sendSimpleMail( app.getUser().getEmail(), "Application Status Updated", "Dear User,\n\nYour application status has been changed to: " + "SUBMTTED" + "\n\nRegards,\nWorkflow Team" );
        // 6️⃣ Start workflow
        List<RoleHierarchy> hierarchy =
                roleHierarchyRepository.findByServiceOrderByLevelNoAsc(service);

        if (hierarchy.isEmpty()) {
            // Auto-approve if no hierarchy
            app.setStatus("APPROVED");
            app.setCurrentLevel(null);
            applicationRepository.save(app);

            statusLogRepository.save(
                    ApplicationStatusLog.builder()
                            .application(app)
                            .action("APPLICATION_APPROVED")
                            .comment("No approval hierarchy configured")
                            .build()
            );
           // emailService.sendSimpleMail( app.getUser().getEmail(), "Application Status Updated", "Dear User,\n\nYour application status has been changed to: " + "APPROVED" + "\n\nRegards,\nWorkflow Team" );
    
        } else {
            createTaskForLevel(app, 1);
            app.setStatus("IN_REVIEW");
            applicationRepository.save(app);
        }

        return toDto(app);
    }

    /* =========================================================
       RESUBMIT REJECTED APPLICATION
       ========================================================= */
    @Transactional
    public ApplicationResponse resubmitApplication(
            Long applicationId,
            ApplicationResubmitRequest req) {

        Application app = applicationRepository.findById(applicationId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND, "Application not found"));

        if (!"REJECTED".equalsIgnoreCase(app.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only REJECTED applications can be resubmitted");
        }

        // Update JSON data
        try {
            app.setDataJson(objectMapper.writeValueAsString(req.getData()));
        } catch (Exception e) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid JSON data");
        }

        // Reset workflow
        app.setStatus("IN_REVIEW");
        app.setCurrentLevel(1);
        applicationRepository.save(app);

        // 🔥 Delete old tasks safely
        taskRepository.deleteByApplication_Id(app.getId());

        // Restart workflow from level 1
        createTaskForLevel(app, 1);

        // Status log
        statusLogRepository.save(
                ApplicationStatusLog.builder()
                        .application(app)
                        .action("RESUBMITTED")
                        .build()
        );
//emailService.sendSimpleMail( app.getUser().getEmail(),"Application Status Updated", "Dear User,\n\nYour application status has been changed to: " + "RESUBMITTED" + "\n\nRegards,\nWorkflow Team" );
    
        return toDto(app);
    }

    /* =========================================================
       GET APPLICATIONS BY USER (EMPLOYEE)
       ========================================================= */
    @Transactional(readOnly = true)
    public List<ApplicationResponse> getByUserResponses(Long userId) {
        return applicationRepository.findByUser_Id(userId)
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    /* =========================================================
       GET APPLICATION BY ID
       ========================================================= */
    @Transactional(readOnly = true)
    public ApplicationResponse getByIdResponse(Long applicationId) {

        Application app = applicationRepository.findById(applicationId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Application not found with id: " + applicationId
                        ));

        return toDto(app);
    }

    /* =========================================================
       INTERNAL: CREATE TASK FOR LEVEL
       ========================================================= */
    private void createTaskForLevel(Application app, int level) {
        roleHierarchyRepository
                .findByServiceOrderByLevelNoAsc(app.getService())
                .stream()
                .filter(rh -> rh.getLevelNo() == level)
                .findFirst()
                .ifPresent(rh -> {
                    ApplicationTask task = ApplicationTask.builder()
                            .application(app)
                            .assignedRole(rh.getRole())
                            .levelNo(level)
                            .completed(false)
                            .build();
                    taskRepository.save(task);
                });
    }

    /* =========================================================
       INTERNAL: ENTITY → DTO
       ========================================================= */
    private ApplicationResponse toDto(Application app) {

        Object data = null;
        try {
            if (app.getDataJson() != null) {
                data = objectMapper.readValue(app.getDataJson(), Object.class);
            }
        } catch (Exception ignored) {}

        return ApplicationResponse.builder()
                .applicationId(app.getId())
                .userId(app.getUser().getId())
                .serviceId(app.getService().getId())
                .referenceNo(app.getReferenceNo())
                .status(app.getStatus())
                .currentLevel(app.getCurrentLevel())
                .data(data)
                .build();
    }
}
