package eu.dnetlib.repo.manager.datasource.gateway.domain;

import javax.persistence.*;
import java.time.Instant;

@Embeddable
public class Approval {

    @Embedded
    private IdLabel decidedBy;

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

    public Approval(IdLabel decidedBy, Decision decision, Instant decidedAt, String comment) {
        this.decidedBy = decidedBy;
        this.decision = decision;
        this.decidedAt = decidedAt;
        this.comment = comment;
    }

    public boolean isApproved() {
        return decision == Decision.APPROVED;
    }

    public static Approval of(IdLabel decidedBy, Decision decision, String comment) {
        return new Approval(decidedBy, decision, Instant.now(), comment);
    }

    public static Approval approve(IdLabel decidedBy, String comment) {
        return new Approval(decidedBy, Decision.APPROVED, Instant.now(), comment);
    }

    public static Approval reject(IdLabel decidedBy, String comment) {
        return new Approval(decidedBy, Decision.REJECTED, Instant.now(), comment);
    }

    public static Approval pending() {
        return new Approval(null, Decision.PENDING, null, null);
    }

    public IdLabel getDecidedBy() {
        return decidedBy;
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
