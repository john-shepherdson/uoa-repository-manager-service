package eu.dnetlib.repo.manager.datasource.gateway.web.dto;

import eu.dnetlib.repo.manager.datasource.gateway.domain.Approval;
import eu.dnetlib.repo.manager.datasource.gateway.domain.IdLabel;

import java.time.Instant;

public class ApprovalDto {

    IdLabel decidedBy;
    Approval.Decision decision;
    Instant decidedAt;
    String comment;

    public ApprovalDto() {}

    public ApprovalDto(IdLabel decidedBy, Approval.Decision decision, Instant decidedAt, String comment) {
        this.decidedBy = decidedBy;
        this.decision = decision;
        this.decidedAt = decidedAt;
        this.comment = comment;
    }

    public IdLabel getDecidedBy() {
        return decidedBy;
    }

    public void setDecidedBy(IdLabel decidedBy) {
        this.decidedBy = decidedBy;
    }

    public Approval.Decision getDecision() {
        return decision;
    }

    public void setDecision(Approval.Decision decision) {
        this.decision = decision;
    }

    public Instant getDecidedAt() {
        return decidedAt;
    }

    public void setDecidedAt(Instant decidedAt) {
        this.decidedAt = decidedAt;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }
}
