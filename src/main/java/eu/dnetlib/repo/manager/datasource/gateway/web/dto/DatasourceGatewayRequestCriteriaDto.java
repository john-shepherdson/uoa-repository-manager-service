package eu.dnetlib.repo.manager.datasource.gateway.web.dto;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;

import java.util.List;

public record DatasourceGatewayRequestCriteriaDto(
        String keyword,
        List<String> datasourceIds,
        String sourceGatewayId,
        String targetGatewayId,
        DatasourceGatewayRequest.RequestType requestType,
        DatasourceGatewayRequestRole requestedBy,
        DatasourceGatewayRequest.Status status
) {
}
