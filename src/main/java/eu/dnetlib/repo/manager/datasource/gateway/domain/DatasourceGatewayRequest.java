package eu.dnetlib.repo.manager.datasource.gateway.domain;

import com.unboundid.util.NotNull;
import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.exception.ResourceConflictException;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import javax.persistence.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Objects;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Entity
@Table(
        name = "datasource_gateway_request",
        indexes = {
                @Index(name = "idx_dgr_datasource", columnList = "datasource_id"),
                @Index(name = "idx_dgr_source_gateway", columnList = "source_gateway_id"),
                @Index(name = "idx_dgr_target_gateway", columnList = "target_gateway_id"),
                @Index(name = "idx_dgr_status", columnList = "status"),
                @Index(name = "idx_dgr_request_type", columnList = "request_type"),
                @Index(name = "idx_dgr_request_by", columnList = "request_by")
        }
)
@EntityListeners(AuditingEntityListener.class)
public class DatasourceGatewayRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "request_type", nullable = false)
    private RequestType requestType;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "request_by", nullable = false)
    private DatasourceGatewayRequestRole requestedBy;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "id", column = @Column(name = "datasource_id")),
            @AttributeOverride(name = "label", column = @Column(name = "datasource_label"))
    })
    private IdLabel datasource;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "id", column = @Column(name = "source_gateway_id")),
            @AttributeOverride(name = "label", column = @Column(name = "source_gateway_label"))
    })
    private IdLabel sourceGateway;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "id", column = @Column(name = "target_gateway_id")),
            @AttributeOverride(name = "label", column = @Column(name = "target_gateway_label"))
    })
    private IdLabel targetGateway;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(length = 32, nullable = false)
    private Status status;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "decidedBy.id", column = @Column(name = "owner_actor_id")),
            @AttributeOverride(name = "decidedBy.label", column = @Column(name = "owner_actor_label")),
            @AttributeOverride(name = "decision", column = @Column(name = "owner_decision")),
            @AttributeOverride(name = "decidedAt", column = @Column(name = "owner_decided_at")),
            @AttributeOverride(name = "comment", column = @Column(name = "owner_comment"))
    })
    private Approval ownerApproval;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "decidedBy.id", column = @Column(name = "source_gateway_actor_id")),
            @AttributeOverride(name = "decidedBy.label", column = @Column(name = "source_gateway_actor_label")),
            @AttributeOverride(name = "decision", column = @Column(name = "source_gateway_decision")),
            @AttributeOverride(name = "decidedAt", column = @Column(name = "source_gateway_decided_at")),
            @AttributeOverride(name = "comment", column = @Column(name = "source_gateway_comment"))
    })
    private Approval sourceGatewayApproval;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "decidedBy.id", column = @Column(name = "target_gateway_actor_id")),
            @AttributeOverride(name = "decidedBy.label", column = @Column(name = "target_gateway_actor_label")),
            @AttributeOverride(name = "decision", column = @Column(name = "target_gateway_decision")),
            @AttributeOverride(name = "decidedAt", column = @Column(name = "target_gateway_decided_at")),
            @AttributeOverride(name = "comment", column = @Column(name = "target_gateway_comment"))
    })
    private Approval targetGatewayApproval;

    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @CreatedBy
    @Column(name = "created_by", nullable = false, updatable = false)
    private String createdBy;

    @LastModifiedDate
    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @LastModifiedBy
    @Column(name = "updated_by", nullable = false)
    private String updatedBy;

    @Version
    private Long version;

    public enum RequestType {
        PRIMARY,
        AFFILIATED
    }

    public enum Status {
        PENDING,
        APPROVED,
        REJECTED,
        CANCELLED,
        EXPIRED,
        BLOCKED,
        SUPERSEDED;

        public boolean isActive() {
            switch (this) {
                case PENDING:
                    return true;
                default:
                    return false;
            }
        }
    }

    public DatasourceGatewayRequest() {
    }

    public DatasourceGatewayRequest(IdLabel datasource,
                                    IdLabel sourceGateway,
                                    IdLabel targetGateway,
                                    RequestType requestType,
                                    DatasourceGatewayRequestRole requestedBy) {
        this.datasource = datasource;
        this.sourceGateway = sourceGateway;
        this.targetGateway = targetGateway;
        this.status = Status.PENDING;
        this.requestType = requestType;
        this.requestedBy = requestedBy;
    }

    public void updateStatus(Status status) {
        this.status = status;
    }

    public void markApproved() {
        ensureActive();
        this.status = Status.APPROVED;
    }

    public void markRejected() {
        ensureActive();
        this.status = Status.REJECTED;
    }

    public void markSuperseded() {
        ensureActive();
        this.status = Status.SUPERSEDED;
    }

    public void markBlocked() {
        ensureActive();
        this.status = Status.BLOCKED;
    }

    // TODO: complete this method
//    public Status evaluateStatus() {
//        var approvals = Stream.of(
//                        this.getOwnerApproval(),
//                        this.getSourceGatewayApproval(),
//                        this.getTargetGatewayApproval())
//                .filter(Objects::nonNull)
//                .sorted(Comparator.comparing(Approval::getDecidedAt))
//                .collect(Collectors.toCollection(ArrayList::new));
//
//        DatasourceGatewayRequest.Status status = switch (this.requestType) {
//            case PRIMARY -> {
//                if (approvals.size() == 2 && approvals.stream().allMatch(Approval::isApproved)) {
//                    yield Status.APPROVED;
//                } else if (approvals.size() == 2) {
//                    yield Status.BLOCKED;
//                } else {
//                    yield Status.PENDING;
//                }
//            }
//            case AFFILIATED -> {
//                if (!approvals.isEmpty() && approvals.stream().allMatch(Approval::isApproved)) {
//                    yield Status.APPROVED;
//                } else
//                    yield Status.BLOCKED;
//            }
//            default -> Status.PENDING;
//        };
//        return status;
//    }

    public boolean evaluateApproval() {
        var approvals = Stream.of(
                        this.getOwnerApproval(),
                        this.getSourceGatewayApproval(),
                        this.getTargetGatewayApproval())
                .filter(Objects::nonNull)
                .sorted(Comparator.comparing(Approval::getDecidedAt))
                .skip(1) // skip the first approval (Request Approval)
                .toList();

        return switch (this.requestType) {
            case PRIMARY -> approvals.size() == 2 && approvals.stream().allMatch(Approval::isApproved);
            case AFFILIATED -> !approvals.isEmpty() && approvals.stream().allMatch(Approval::isApproved);
        };
    }

    public boolean evaluateBlocked() {
        return Stream.of(
                        this.getOwnerApproval(),
                        this.getSourceGatewayApproval(),
                        this.getTargetGatewayApproval())
                .filter(Objects::nonNull)
                .sorted(Comparator.comparing(Approval::getDecidedAt))
                .skip(1) // skip first approval (Request Approval)
                .map(Approval::getDecision)
                .filter(i -> i.equals(Approval.Decision.APPROVED) || i.equals(Approval.Decision.REJECTED))
                .distinct()
                .count() >= 2;
    }

    public void updateDecision(DatasourceGatewayRequestRole role, IdLabel decidedBy, Approval.Decision decision, String comment) {
        ensureActive();
        Approval approval = Approval.of(decidedBy, decision, comment);
        switch (role) {
            case DATASOURCE_ADMIN -> this.ownerApproval = approval;
            case SOURCE_GATEWAY_ADMIN -> this.sourceGatewayApproval = approval;
            case TARGET_GATEWAY_ADMIN -> this.targetGatewayApproval = approval;
            default -> throw new IllegalStateException("unhandled role: " + role);
        }
    }

    private void ensureActive() {
        if (!this.status.isActive()) {
            throw new ResourceConflictException("Request is not active");
        }
    }

    public Long getId() {
        return id;
    }

    public RequestType getRequestType() {
        return requestType;
    }

    public DatasourceGatewayRequestRole getRequestedBy() {
        return requestedBy;
    }

    public IdLabel getDatasource() {
        return datasource;
    }

    public IdLabel getSourceGateway() {
        return sourceGateway;
    }

    public IdLabel getTargetGateway() {
        return targetGateway;
    }

    public Status getStatus() {
        return status;
    }

    public Approval getOwnerApproval() {
        return ownerApproval;
    }

    public Approval getSourceGatewayApproval() {
        return sourceGatewayApproval;
    }

    public Approval getTargetGatewayApproval() {
        return targetGatewayApproval;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public String getUpdatedBy() {
        return updatedBy;
    }

    public Long getVersion() {
        return version;
    }

}
