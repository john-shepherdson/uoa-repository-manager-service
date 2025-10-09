package eu.dnetlib.repo.manager.datasource.gateway.web.mapper;

import eu.dnetlib.repo.manager.datasource.gateway.application.DatasourceGatewayRequestCriteria;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.CreateGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.UpdateGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.domain.Approval;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.web.dto.DatasourceGatewayRequestCriteriaDto;
import eu.dnetlib.repo.manager.datasource.gateway.web.dto.ApprovalDto;
import eu.dnetlib.repo.manager.datasource.gateway.web.dto.CreateDatasourceGatewayRequestDto;
import eu.dnetlib.repo.manager.datasource.gateway.web.dto.DatasourceGatewayRequestDto;
import eu.dnetlib.repo.manager.datasource.gateway.web.dto.UpdateDatasourceGatewayRequestDto;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface GatewayRequestMapper {

    CreateGatewayRequest toCreateRequest(CreateDatasourceGatewayRequestDto dto);
    UpdateGatewayRequest toUpdateRequest(UpdateDatasourceGatewayRequestDto dto);

    DatasourceGatewayRequest toRequest(DatasourceGatewayRequestDto dto);
    DatasourceGatewayRequestDto toRequestDto(DatasourceGatewayRequest request);

    Approval toApproval(ApprovalDto dto);
    ApprovalDto toApprovalDto(Approval approval);

    DatasourceGatewayRequestCriteria toCriteria(DatasourceGatewayRequestCriteriaDto dto);
}
