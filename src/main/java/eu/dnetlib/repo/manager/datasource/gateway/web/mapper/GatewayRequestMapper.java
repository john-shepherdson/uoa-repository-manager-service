package eu.dnetlib.repo.manager.datasource.gateway.web.mapper;

import eu.dnetlib.repo.manager.datasource.gateway.application.DatasourceGatewayRequestCriteria;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.CreateGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.CreateRequestDecision;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.UpdateRequestStatus;
import eu.dnetlib.repo.manager.datasource.gateway.domain.Approval;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.web.dto.*;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface GatewayRequestMapper {

    CreateGatewayRequest toCreateRequest(CreateDatasourceGatewayRequestDto dto);
    CreateRequestDecision toCreateRequestDecision(CreateRequestDecisionDto dto);
    UpdateRequestStatus toUpdateRequestStatus(UpdateRequestStatusDto dto);

    DatasourceGatewayRequest toRequest(DatasourceGatewayRequestDto dto);
    DatasourceGatewayRequestDto toRequestDto(DatasourceGatewayRequest request);

    Approval toApproval(ApprovalDto dto);
    ApprovalDto toApprovalDto(Approval approval);

    DatasourceGatewayRequestCriteria toCriteria(DatasourceGatewayRequestCriteriaDto dto);
}
