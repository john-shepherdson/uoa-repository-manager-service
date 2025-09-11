package eu.dnetlib.repo.manager.datasource.gateway.application.command;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.domain.Approval;

public class UpdateGatewayRequest {

    private Long id;
    private String actorId;
    private DatasourceGatewayRequestRole role;
    private Approval.Decision decision;
    private String comment;

    public UpdateGatewayRequest() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getActorId() {
        return actorId;
    }

    public void setActorId(String actorId) {
        this.actorId = actorId;
    }

    public DatasourceGatewayRequestRole getRole() {
        return role;
    }

    public void setRole(DatasourceGatewayRequestRole role) {
        this.role = role;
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
