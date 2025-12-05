package eu.dnetlib.repo.manager.datasource.gateway;

import eu.dnetlib.repo.manager.datasource.gateway.application.command.CreateRequestDecision;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.UpdateRequestStatus;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;

public interface DatasourceGatewayRequestProcessor {

    void process(DatasourceGatewayRequest request, CreateRequestDecision updateRequest);

    void process(DatasourceGatewayRequest request, UpdateRequestStatus updateRequest);

    boolean supports(DatasourceGatewayRequest.RequestType type);

}
