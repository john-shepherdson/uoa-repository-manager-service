package eu.dnetlib.repo.manager.datasource.gateway.web.dto;

import eu.dnetlib.repo.manager.datasource.gateway.domain.Approval;

import javax.validation.Valid;
import javax.validation.constraints.NotNull;

@Valid
public class UpdateDatasourceGatewayRequestDto {
    @NotNull
    Long id;
    @NotNull
    Approval.Decision decision;
    String comment;

    public UpdateDatasourceGatewayRequestDto() {}

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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
