package eu.dnetlib.repo.manager.datasource.gateway.web.dto;

import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;

import javax.validation.Valid;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

@Valid
public record CreateDatasourceGatewayRequestDto(
        @NotBlank
        String datasourceId,
        @NotBlank
        String gatewayId,
        @NotNull
        DatasourceGatewayRequest.RequestType requestType,
        String comment
) {
}
