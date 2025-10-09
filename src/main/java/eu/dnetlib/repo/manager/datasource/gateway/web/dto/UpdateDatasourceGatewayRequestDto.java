package eu.dnetlib.repo.manager.datasource.gateway.web.dto;

import eu.dnetlib.repo.manager.datasource.gateway.DatasourceGatewayRequestRole;
import eu.dnetlib.repo.manager.datasource.gateway.domain.Approval;

import javax.validation.Valid;
import javax.validation.constraints.NotNull;

@Valid
public record UpdateDatasourceGatewayRequestDto(
        @NotNull
        Long id,
        @NotNull
        Approval.Decision decision,
        @NotNull
        DatasourceGatewayRequestRole performedBy,
        String comment
) {
}
