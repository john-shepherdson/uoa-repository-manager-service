package eu.dnetlib.repo.manager.datasource.gateway.domain;

import javax.persistence.Column;
import javax.persistence.Embeddable;
import javax.persistence.EnumType;
import javax.persistence.Enumerated;
import java.time.Instant;

@Embeddable
public class Approval {

    @Column(name = "actor_id", length = 100, updatable = false)
    private String actorId;

    @Enumerated(EnumType.STRING)
    @Column(name = "decision", length = 16, nullable = false)
    private Decision decision;

    @Column(name = "decided_at", nullable = false, updatable = false)
    private Instant decidedAt;

    @Column(name = "comment", length = 500)
    private String comment;

    protected Approval() {
        // Required by JPA (must be protected or private)
    }

    private Approval(String actorId, Decision decision, Instant decidedAt, String comment) {
        this.actorId = actorId;
        this.decision = decision;
        this.decidedAt = decidedAt;
        this.comment = comment;
    }

    public boolean isApproved() {
        return decision == Decision.APPROVED;
    }

    public static Approval of(String actorId, Decision decision, String comment) {
        return new Approval(actorId, decision, Instant.now(), comment);
    }

    public static Approval approve(String actorId, String comment) {
        return new Approval(actorId, Decision.APPROVED, Instant.now(), comment);
    }

    public static Approval reject(String actorId, String comment) {
        return new Approval(actorId, Decision.REJECTED, Instant.now(), comment);
    }

    public static Approval pending() {
        return new Approval(null, Decision.PENDING, null, null);
    }

    public String getActorId() {
        return actorId;
    }

    public Decision getDecision() {
        return decision;
    }

    public Instant getDecidedAt() {
        return decidedAt;
    }

    public String getComment() {
        return comment;
    }

    public enum Decision {
        APPROVED,
        PENDING,
        REJECTED
    }
}
