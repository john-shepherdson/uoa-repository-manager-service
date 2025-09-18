package eu.dnetlib.repo.manager.datasource.gateway.web;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;

public record DatasourceGatewayRequestCriteriaDto(
        String keyword,
        String datasourceId,
        String sourceGatewayId,
        String targetGatewayId,
        DatasourceGatewayRequest.RequestType requestType,
        DatasourceGatewayRequestRole requestBy,
        DatasourceGatewayRequest.Status status
) {
}
