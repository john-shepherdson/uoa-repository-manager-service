package eu.dnetlib.repo.manager.datasource.gateway;

import eu.dnetlib.repo.manager.datasource.gateway.application.command.UpdateGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;

public interface DatasourceGatewayRequestProcessor {

    void process(DatasourceGatewayRequest request, UpdateGatewayRequest updateRequest);

    boolean supports(DatasourceGatewayRequest.RequestType type);

}
