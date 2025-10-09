package eu.dnetlib.repo.manager.datasource.gateway.web.dto;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.domain.IdLabel;

import java.time.Instant;

public record DatasourceGatewayRequestDto(
        Long id,
        DatasourceGatewayRequest.RequestType requestType,
        DatasourceGatewayRequestRole requestedBy,
        IdLabel datasource,
        IdLabel sourceGateway,
        IdLabel targetGateway,
        DatasourceGatewayRequest.Status status,
        ApprovalDto ownerApproval,
        ApprovalDto sourceGatewayApproval,
        ApprovalDto targetGatewayApproval,
        Instant createdAt,
        String createdBy,
        Instant updatedAt,
        String updatedBy
) {
}
