package eu.dnetlib.repo.manager.datasource.gateway.application.command;

import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;

public record UpdateRequestStatus(
        Long id,
        DatasourceGatewayRequest.Status status
) {
}
