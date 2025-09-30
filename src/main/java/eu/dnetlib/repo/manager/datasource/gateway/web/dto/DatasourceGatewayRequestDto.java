package eu.dnetlib.repo.manager.datasource.gateway.web.dto;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.domain.IdLabel;

import java.time.Instant;

public class DatasourceGatewayRequestDto {
    Long id;
    DatasourceGatewayRequest.RequestType requestType;
    DatasourceGatewayRequestRole performedBy;
    IdLabel datasource;
    IdLabel sourceGateway;
    IdLabel targetGateway;
    DatasourceGatewayRequest.Status status;
    ApprovalDto ownerApproval;
    ApprovalDto sourceGatewayApproval;
    ApprovalDto targetGatewayApproval;
    Instant createdAt;
    String createdBy;
    Instant updatedAt;
    String updatedBy;

    public DatasourceGatewayRequestDto() {
    }

    public DatasourceGatewayRequestDto(Long id, DatasourceGatewayRequest.RequestType requestType, DatasourceGatewayRequestRole performedBy, IdLabel datasource, IdLabel sourceGateway, IdLabel targetGateway, DatasourceGatewayRequest.Status status, ApprovalDto ownerApproval, ApprovalDto sourceGatewayApproval, ApprovalDto targetGatewayApproval, Instant createdAt, String createdBy, Instant updatedAt, String updatedBy) {
        this.id = id;
        this.requestType = requestType;
        this.performedBy = performedBy;
        this.datasource = datasource;
        this.sourceGateway = sourceGateway;
        this.targetGateway = targetGateway;
        this.status = status;
        this.ownerApproval = ownerApproval;
        this.sourceGatewayApproval = sourceGatewayApproval;
        this.targetGatewayApproval = targetGatewayApproval;
        this.createdAt = createdAt;
        this.createdBy = createdBy;
        this.updatedAt = updatedAt;
        this.updatedBy = updatedBy;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public DatasourceGatewayRequest.RequestType getRequestType() {
        return requestType;
    }

    public void setRequestType(DatasourceGatewayRequest.RequestType requestType) {
        this.requestType = requestType;
    }

    public DatasourceGatewayRequestRole getPerformedBy() {
        return performedBy;
    }

    public void setPerformedBy(DatasourceGatewayRequestRole performedBy) {
        this.performedBy = performedBy;
    }

    public IdLabel getDatasource() {
        return datasource;
    }

    public void setDatasource(IdLabel datasource) {
        this.datasource = datasource;
    }

    public IdLabel getSourceGateway() {
        return sourceGateway;
    }

    public void setSourceGateway(IdLabel sourceGateway) {
        this.sourceGateway = sourceGateway;
    }

    public IdLabel getTargetGateway() {
        return targetGateway;
    }

    public void setTargetGateway(IdLabel targetGateway) {
        this.targetGateway = targetGateway;
    }

    public DatasourceGatewayRequest.Status getStatus() {
        return status;
    }

    public void setStatus(DatasourceGatewayRequest.Status status) {
        this.status = status;
    }

    public ApprovalDto getOwnerApproval() {
        return ownerApproval;
    }

    public void setOwnerApproval(ApprovalDto ownerApproval) {
        this.ownerApproval = ownerApproval;
    }

    public ApprovalDto getSourceGatewayApproval() {
        return sourceGatewayApproval;
    }

    public void setSourceGatewayApproval(ApprovalDto sourceGatewayApproval) {
        this.sourceGatewayApproval = sourceGatewayApproval;
    }

    public ApprovalDto getTargetGatewayApproval() {
        return targetGatewayApproval;
    }

    public void setTargetGatewayApproval(ApprovalDto targetGatewayApproval) {
        this.targetGatewayApproval = targetGatewayApproval;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(String createdBy) {
        this.createdBy = createdBy;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }

    public String getUpdatedBy() {
        return updatedBy;
    }

    public void setUpdatedBy(String updatedBy) {
        this.updatedBy = updatedBy;
    }
}
