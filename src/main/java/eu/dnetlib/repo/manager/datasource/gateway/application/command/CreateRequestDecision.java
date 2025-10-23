package eu.dnetlib.repo.manager.datasource.gateway.application.command;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.domain.Approval;
import eu.dnetlib.repo.manager.datasource.gateway.domain.IdLabel;

public class CreateRequestDecision {

    private Long id;
    private IdLabel actor;
    private DatasourceGatewayRequestRole performedBy;
    private Approval.Decision decision;
    private String comment;

    public CreateRequestDecision() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public IdLabel getActor() {
        return actor;
    }

    public void setActorId(IdLabel actor) {
        this.actor = actor;
    }

    public DatasourceGatewayRequestRole getPerformedBy() {
        return performedBy;
    }

    public void setPerformedBy(DatasourceGatewayRequestRole performedBy) {
        this.performedBy = performedBy;
    }

    public Approval.Decision getDecision() {
        return decision;
    }

    public void setDecision(Approval.Decision decision) {
        this.decision = decision;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }
}
