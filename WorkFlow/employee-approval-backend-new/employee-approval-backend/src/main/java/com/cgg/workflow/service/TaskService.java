package com.cgg.workflow.service;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.cgg.workflow.dto.TaskResponse;
import com.cgg.workflow.entity.Application;
import com.cgg.workflow.entity.ApplicationStatusLog;
import com.cgg.workflow.entity.ApplicationTask;
import com.cgg.workflow.entity.Role;
import com.cgg.workflow.entity.RoleHierarchy;
import com.cgg.workflow.entity.ServiceMaster;
import com.cgg.workflow.repository.ApplicationRepository;
import com.cgg.workflow.repository.ApplicationStatusLogRepository;
import com.cgg.workflow.repository.ApplicationTaskRepository;
import com.cgg.workflow.repository.RoleHierarchyRepository;
import com.cgg.workflow.repository.RoleRepository;
import com.cgg.workflow.repository.UserRepository;
//import com.cgg.workflow.service.EmailService;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TaskService {
   // private final EmailService emailService;
    private final ApplicationTaskRepository taskRepository;
    private final ApplicationRepository applicationRepository;
    private final ApplicationStatusLogRepository statusLogRepository;
    private final RoleHierarchyRepository roleHierarchyRepository;
    private final RoleRepository roleRepository;
    private final UserRepository userRepository;

    /**
     * Return pending (incomplete) tasks assigned to the given role id.
     * This returns DTOs (TaskResponse) to avoid serializing entities.
     */
    @Transactional(readOnly = true)
    public List<TaskResponse> getPendingTasksForRoleResponses(Long roleId) {
        // verify role exists
        roleRepository.findById(roleId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Role not found: " + roleId));

        // fetch tasks by role id (uses repository convenience method)
        List<ApplicationTask> tasks = taskRepository.findByAssignedRole_IdAndCompletedFalse(roleId);

        return tasks.stream().map(this::toDto).collect(Collectors.toList());
    }

    /**
     * Return all tasks for an application as DTOs.
     */
    @Transactional(readOnly = true)
    public List<TaskResponse> getTasksForApplicationResponses(Long applicationId) {
        // verify application exists
        applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Application not found: " + applicationId));

        List<ApplicationTask> tasks = taskRepository.findByApplication_Id(applicationId);
        return tasks.stream().map(this::toDto).collect(Collectors.toList());
    }

    /**
     * Perform an action on a task: APPROVED / REJECTED (case-insensitive).
     * See comments in original for business rules.
     */
    @Transactional
    public void performTaskAction(Long taskId, String action, Long performedByUserId, String comment) {
        ApplicationTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new RuntimeException("Task not found: " + taskId));

        if (Boolean.TRUE.equals(task.getCompleted())) {
            throw new RuntimeException("Task already completed: " + taskId);
        }

        // optionally set assigned user
        if (performedByUserId != null && task.getAssignedUser() == null) {
            userRepository.findById(performedByUserId).ifPresent(task::setAssignedUser);
        }

        // mark task completed
        task.setCompleted(true);
        task.setAction(action);
        task.setCompletedAt(OffsetDateTime.now());
        taskRepository.save(task);

        // log this action
        ApplicationStatusLog log = ApplicationStatusLog.builder()
                .application(task.getApplication())
                .actorUser(task.getAssignedUser() != null ? task.getAssignedUser() :
                           (performedByUserId == null ? null : userRepository.findById(performedByUserId).orElse(null)))
                .actorRole(task.getAssignedRole())
                .action(action)
                .comment(comment)
                .build();
        statusLogRepository.save(log);
//emailService.sendSimpleMail( task.getApplication().getUser().getEmail(),"Application Status Updated", "Dear User,\n\nYour application status has been changed to: " + action + "\n\nRegards,\nWorkflow Team" );
   
        // core workflow handling (unchanged)
        Application app = task.getApplication();
        ServiceMaster service = app.getService();
        int currentLevel = task.getLevelNo() == null ? (app.getCurrentLevel() == null ? 1 : app.getCurrentLevel()) : task.getLevelNo();

        if ("REJECTED".equalsIgnoreCase(action)) {
            // mark app rejected and mark other pending tasks at this level as skipped
            app.setStatus("REJECTED");
            app.setCurrentLevel(null);
            applicationRepository.save(app);

            List<ApplicationTask> otherTasks = taskRepository.findByApplication_Id(app.getId());
            otherTasks.stream()
                    .filter(t -> !Boolean.TRUE.equals(t.getCompleted()) && t.getLevelNo() != null && t.getLevelNo().equals(currentLevel))
                    .forEach(t -> {
                        t.setCompleted(true);
                        t.setAction("SKIPPED");
                        t.setCompletedAt(OffsetDateTime.now());
                        taskRepository.save(t);
                    });

            // final rejection log
            ApplicationStatusLog finalLog = ApplicationStatusLog.builder()
                    .application(app)
                    .actorUser(task.getAssignedUser() != null ? task.getAssignedUser() : null)
                    .actorRole(task.getAssignedRole())
                    .action("APPLICATION_REJECTED")
                    .comment("Application rejected at level " + currentLevel + (comment != null ? (": " + comment) : ""))
                    .build();
            statusLogRepository.save(finalLog);
         //   emailService.sendSimpleMail( app.getUser().getEmail(),"Application Status Updated", "Dear User,\n\nYour application status has been changed to: " + "Application rejected at level " + currentLevel+ "\n\nRegards,\nWorkflow Team" );
   
            return;
        }

        if ("APPROVED".equalsIgnoreCase(action)) {
            // Check all tasks at this level are approved
            List<ApplicationTask> allTasksForApp = taskRepository.findByApplication_Id(app.getId());
            boolean allCompletedForLevel = allTasksForApp.stream()
                    .filter(t -> t.getLevelNo() != null && t.getLevelNo().equals(currentLevel))
                    .allMatch(t -> Boolean.TRUE.equals(t.getCompleted()) && "APPROVED".equalsIgnoreCase(t.getAction()));

            if (!allCompletedForLevel) {
                // Wait for other approvers at same level
                return;
            }

            // find hierarchy for the service
            List<RoleHierarchy> hierarchy = roleHierarchyRepository.findByServiceOrderByLevelNoAsc(service);
            if (hierarchy == null || hierarchy.isEmpty()) {
                // no hierarchy -> auto final approval
                app.setStatus("APPROVED");
                app.setCurrentLevel(null);
                applicationRepository.save(app);

                ApplicationStatusLog doneLog = ApplicationStatusLog.builder()
                        .application(app)
                        .actorUser(null)
                        .actorRole(null)
                        .action("APPLICATION_APPROVED")
                        .comment("No hierarchy configured — auto-approved")
                        .build();
                statusLogRepository.save(doneLog);
              //  emailService.sendSimpleMail( app.getUser().getEmail(),"Application Status Updated", "Dear User,\n\nYour application status has been changed to: " + "APPROVED" + "\n\nRegards,\nWorkflow Team" );
                return;
            }

            int maxLevel = hierarchy.stream().mapToInt(RoleHierarchy::getLevelNo).max().orElse(currentLevel);

            if (currentLevel >= maxLevel) {
                // final approve
                app.setStatus("APPROVED");
                app.setCurrentLevel(null);
                applicationRepository.save(app);

                ApplicationStatusLog finalApprove = ApplicationStatusLog.builder()
                        .application(app)
                        .actorUser(null)
                        .actorRole(null)
                        .action("APPLICATION_APPROVED")
                        .comment("Final level approved")
                        .build();
                statusLogRepository.save(finalApprove);
                 // emailService.sendSimpleMail( app.getUser().getEmail(),"Application Status Updated", "Dear User,\n\nYour application status has been changed to: " + "Final level approved "+"\n\nRegards,\nWorkflow Team" );
   
                return;
            } else {
                // promote to next level
                int nextLevel = currentLevel + 1;
                app.setCurrentLevel(nextLevel);
                app.setStatus("IN_REVIEW");
                applicationRepository.save(app);

                // create task(s) for next level
                createTaskForLevel(app, nextLevel);

                ApplicationStatusLog assignLog = ApplicationStatusLog.builder()
                        .application(app)
                        .actorUser(null)
                        .actorRole(null)
                        .action("ASSIGNED_TO_LEVEL")
                        .comment("Assigned to level " + nextLevel)
                        .build();
                statusLogRepository.save(assignLog);
                //   emailService.sendSimpleMail( app.getUser().getEmail(),
                //   "Application Status Updated", "Dear User,\n\nYour application status has been changed to: " + "Assigned to level " + nextLevel + "\n\nRegards,\nWorkflow Team" );

            }
            return;
        }

        // unsupported action — record it
        ApplicationStatusLog unknown = ApplicationStatusLog.builder()
                .application(app)
                .actorUser(task.getAssignedUser() != null ? task.getAssignedUser() : null)
                .actorRole(task.getAssignedRole())
                .action(action)
                .comment("Custom action performed: " + comment)
                .build();
        statusLogRepository.save(unknown);
        // emailService.sendSimpleMail( app.getUser().getEmail(),
              //     "Application Status Updated",
               //     "Dear User,\n\nYour application status has been changed to: " + action + "\n\nRegards,\nWorkflow Team" );

    }

    @Transactional
    protected void createTaskForLevel(Application app, int levelNo) {
        ServiceMaster service = app.getService();
        List<RoleHierarchy> hierarchy = roleHierarchyRepository.findByServiceOrderByLevelNoAsc(service);

        Optional<RoleHierarchy> target = hierarchy.stream()
                .filter(rh -> rh.getLevelNo() != null && rh.getLevelNo().equals(levelNo))
                .findFirst();

        if (target.isEmpty()) {
            // nothing to assign (possible misconfiguration)
            return;
        }

        RoleHierarchy rh = target.get();
        Role role = rh.getRole();

        ApplicationTask t = ApplicationTask.builder()
                .application(app)
                .assignedRole(role)
                .levelNo(levelNo)
                .completed(false)
                .build();

        taskRepository.save(t);
    }

    /**
     * Convert ApplicationTask entity to TaskResponse DTO (safe).
     */
    private TaskResponse toDto(ApplicationTask t) {
        return TaskResponse.builder()
                .taskId(t.getId())
                .applicationId(t.getApplication() != null ? t.getApplication().getId() : null)
                .assignedRoleId(t.getAssignedRole() != null ? t.getAssignedRole().getId() : null)
                .levelNo(t.getLevelNo())
                .completed(t.getCompleted())
                .build();
    }
}
