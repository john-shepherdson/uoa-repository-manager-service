package eu.dnetlib.repo.manager.datasource.gateway.web.dto;

import eu.dnetlib.repo.manager.datasource.gateway.domain.Approval;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;

import java.time.Instant;

public record DatasourceGatewayRequestDto(
        Long id,
        DatasourceGatewayRequest.RequestType requestType,
        String datasourceId,
        String sourceGatewayId,
        String targetGatewayId,
        DatasourceGatewayRequest.Status status,
        Approval ownerApproval,
        Approval sourceGatewayApproval,
        Approval targetGatewayApproval,
        Instant createdAt,
        String createdBy,
        Instant updatedAt,
        String updatedBy
) {
}
