package eu.dnetlib.repo.manager.datasource.gateway.application.command;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;

public class CreateGatewayRequest {

    private String datasourceId;
    private String gatewayId;
    private DatasourceGatewayRequest.RequestType requestType;
    private String actorId;
    private DatasourceGatewayRequestRole role;
    private String comment;

    public CreateGatewayRequest() {
    }

    public String getDatasourceId() {
        return datasourceId;
    }

    public void setDatasourceId(String datasourceId) {
        this.datasourceId = datasourceId;
    }

    public String getGatewayId() {
        return gatewayId;
    }

    public void setGatewayId(String gatewayId) {
        this.gatewayId = gatewayId;
    }

    public DatasourceGatewayRequest.RequestType getRequestType() {
        return requestType;
    }

    public void setRequestType(DatasourceGatewayRequest.RequestType requestType) {
        this.requestType = requestType;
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

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }
}
