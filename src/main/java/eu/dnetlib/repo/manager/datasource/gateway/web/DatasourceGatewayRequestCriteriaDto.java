package eu.dnetlib.repo.manager.datasource.gateway.web;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;

import java.util.List;

public class DatasourceGatewayRequestCriteriaDto {
    String keyword;
    List<String> datasourceIds;
    String sourceGatewayId;
    String targetGatewayId;
    DatasourceGatewayRequest.RequestType requestType;
    DatasourceGatewayRequestRole requestedBy;
    DatasourceGatewayRequest.Status status;

    public DatasourceGatewayRequestCriteriaDto() {}

    public String getKeyword() {
        return keyword;
    }

    public void setKeyword(String keyword) {
        this.keyword = keyword;
    }

    public List<String> getDatasourceIds() {
        return datasourceIds;
    }

    public void setDatasourceIds(List<String> datasourceIds) {
        this.datasourceIds = datasourceIds;
    }

    public String getSourceGatewayId() {
        return sourceGatewayId;
    }

    public void setSourceGatewayId(String sourceGatewayId) {
        this.sourceGatewayId = sourceGatewayId;
    }

    public String getTargetGatewayId() {
        return targetGatewayId;
    }

    public void setTargetGatewayId(String targetGatewayId) {
        this.targetGatewayId = targetGatewayId;
    }

    public DatasourceGatewayRequest.RequestType getRequestType() {
        return requestType;
    }

    public void setRequestType(DatasourceGatewayRequest.RequestType requestType) {
        this.requestType = requestType;
    }

    public DatasourceGatewayRequestRole getRequestedBy() {
        return requestedBy;
    }

    public void setRequestedBy(DatasourceGatewayRequestRole requestedBy) {
        this.requestedBy = requestedBy;
    }

    public DatasourceGatewayRequest.Status getStatus() {
        return status;
    }

    public void setStatus(DatasourceGatewayRequest.Status status) {
        this.status = status;
    }
}
