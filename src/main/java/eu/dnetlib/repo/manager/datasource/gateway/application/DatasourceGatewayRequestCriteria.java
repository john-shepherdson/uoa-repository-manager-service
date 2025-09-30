package eu.dnetlib.repo.manager.datasource.gateway.application;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import org.springframework.data.jpa.domain.Specification;

import java.util.List;

import static eu.dnetlib.repo.manager.datasource.gateway.application.SpecificationUtils.*;


public class DatasourceGatewayRequestCriteria {

    String keyword;
    List<String> datasourceIds;
    String sourceGatewayId;
    String targetGatewayId;
    DatasourceGatewayRequest.RequestType requestType;
    DatasourceGatewayRequestRole requestedBy;
    DatasourceGatewayRequest.Status status;

    public DatasourceGatewayRequestCriteria() {
    }

    public DatasourceGatewayRequestCriteria(String keyword, List<String> datasourceIds, String sourceGatewayId, String targetGatewayId, DatasourceGatewayRequest.RequestType requestType, DatasourceGatewayRequestRole requestedBy, DatasourceGatewayRequest.Status status) {
        this.keyword = keyword;
        this.datasourceIds = datasourceIds;
        this.sourceGatewayId = sourceGatewayId;
        this.targetGatewayId = targetGatewayId;
        this.requestType = requestType;
        this.requestedBy = requestedBy;
        this.status = status;
    }

    @SuppressWarnings("unchecked")
    public <T> Specification<T> toSpecification() {
        return (Specification<T>) Specification
                .where(in("datasource.id", datasourceIds))
                .and(eq("sourceGateway.id", sourceGatewayId))
                .and(eq("targetGateway.id", targetGatewayId))
                .and(eq("requestType", requestType))
                .and(eq("requestedBy", requestedBy))
                .and(eq("status", status))
                .and(SpecificationUtils.keyword(keyword, List.of("datasource.id", "datasource.label", "targetGateway.id", "targetGateway.label")));
    }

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
