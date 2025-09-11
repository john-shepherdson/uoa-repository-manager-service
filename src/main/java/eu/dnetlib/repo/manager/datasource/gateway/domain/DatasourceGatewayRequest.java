package eu.dnetlib.repo.manager.datasource.gateway.domain;

import com.unboundid.util.NotNull;
import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.domain.DatasourceDetails;
import eu.dnetlib.repo.manager.exception.ResourceConflictException;
import org.hibernate.annotations.Comment;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import javax.persistence.*;
import java.time.Instant;
import java.util.List;
import java.util.Optional;

@Entity
@Table(
        name = "datasource_gateway_request",
        indexes = {
                @Index(name = "idx_dgr_datasource", columnList = "datasource_id"),
                @Index(name = "idx_dgr_source_gateway", columnList = "source_gateway_id"),
                @Index(name = "idx_dgr_target_gateway", columnList = "target_gateway_id"),
                @Index(name = "idx_dgr_status", columnList = "status"),
                @Index(name = "idx_dgr_request_type", columnList = "request_type")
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
    @Column(name = "datasource_id", nullable = false)
    private String datasourceId;

    @Column(name = "source_gateway_id", nullable = true)
    private String sourceGatewayId;

    @NotNull
    @Column(name = "target_gateway_id", nullable = false)
    private String targetGatewayId;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(length = 32, nullable = false)
    private Status status;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "actorId", column = @Column(name = "owner_actor_id")),
            @AttributeOverride(name = "decision", column = @Column(name = "owner_decision")),
            @AttributeOverride(name = "decidedAt", column = @Column(name = "owner_decided_at")),
            @AttributeOverride(name = "comment", column = @Column(name = "owner_comment"))
    })
    private Approval ownerApproval;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "actorId", column = @Column(name = "source_gateway_actor_id")),
            @AttributeOverride(name = "decision", column = @Column(name = "source_gateway_decision")),
            @AttributeOverride(name = "decidedAt", column = @Column(name = "source_gateway_decided_at")),
            @AttributeOverride(name = "comment", column = @Column(name = "source_gateway_comment"))
    })
    private Approval sourceGatewayApproval;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(name = "actorId", column = @Column(name = "target_gateway_actor_id")),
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

    // flag used by the unique constraint to block concurrent active requests
    @Comment("true while the request is PENDING; false otherwise")
    @Column(name = "active_flag", nullable = false)
    private boolean activeFlag = true;

    public enum RequestType {
        PRIMARY,
        AFFILIATED
    }

    public enum Status {
        PENDING,
        APPROVED,
        REJECTED,
        CANCELLED,
        EXPIRED;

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

    public DatasourceGatewayRequest(String datasourceId, String sourceGatewayId, String targetGatewayId, RequestType requestType) {
        this.datasourceId = datasourceId;
        this.sourceGatewayId = sourceGatewayId;
        this.targetGatewayId = targetGatewayId;
        this.status = Status.PENDING;
        this.requestType = requestType;
        syncActiveFlag();
    }

    public DatasourceGatewayRequest(DatasourceDetails datasource, String targetGatewayId, RequestType requestType) {
        this.datasourceId = datasource.getId();
        this.sourceGatewayId = datasource.getPrimaryProvideGateway();
        this.targetGatewayId = targetGatewayId;
        this.status = Status.PENDING;
        this.requestType = requestType;
        syncActiveFlag();
    }

    @PrePersist
    @PreUpdate
    private void syncActiveFlag() {
        this.activeFlag = this.status.isActive();
    }

    public void markCompleted() {
        ensureActive();
        this.status = Status.APPROVED;
        syncActiveFlag();
    }

    public boolean evaluateApproval(List<Optional<Approval>> approvals) {
        return approvals
                .stream()
                .map(a -> a.isPresent() && a.get().isApproved())
                .reduce(true, Boolean::logicalAnd);
    }

    public void updateDecision(DatasourceGatewayRequestRole role, String actorId, Approval.Decision decision, String comment) {
        ensureActive();
        Approval approval = Approval.of(actorId, decision, comment);
        switch (role) {
            case DATASOURCE_ADMIN -> this.ownerApproval = approval;
            case SOURCE_GATEWAY_ADMIN -> this.sourceGatewayApproval = approval;
            case TARGET_GATEWAY_ADMIN -> this.targetGatewayApproval = approval;
            default -> throw new IllegalStateException("unhandled role: " + role);
        }
        if (decision == Approval.Decision.REJECTED) {
            this.status = Status.REJECTED;
        }
        syncActiveFlag();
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

    public String getDatasourceId() {
        return datasourceId;
    }

    public String getSourceGatewayId() {
        return sourceGatewayId;
    }

    public String getTargetGatewayId() {
        return targetGatewayId;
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

    public boolean isActiveFlag() {
        return activeFlag;
    }
}
