package eu.dnetlib.repo.manager.datasource.gateway.web.dto;

import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;

import javax.validation.constraints.NotNull;

public record UpdateRequestStatusDto(
        @NotNull
        Long id,
        @NotNull
        DatasourceGatewayRequest.Status status
) {
}
