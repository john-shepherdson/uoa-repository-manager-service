package eu.dnetlib.repo.manager.datasource.gateway;

import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import eu.dnetlib.utils.MailLibrary;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

@Component
public class DatasourceGatewayRequestMailer {

    private static final Logger logger = LoggerFactory.getLogger(DatasourceGatewayRequestMailer.class);
    private final MailLibrary mailLibrary;

    public DatasourceGatewayRequestMailer(MailLibrary mailLibrary) {
        this.mailLibrary = mailLibrary;
    }

    public void datasourcePrimaryGatewayRequestDecision(Authentication authentication, String datasourceId) {
        logger.debug("datasourcePrimaryGatewayRequestDecision");
    }

    public void datasourceAffiliatedGatewayRequestDecision(Authentication authentication, String datasourceId) {
        logger.debug("datasourceAffiliatedGatewayRequestDecision");
    }

    public void completeDatasourcePrimaryGatewayChange(Authentication authentication, String datasourceId) {
        logger.debug("completeDatasourcePrimaryGatewayChange");
    }

    public void completeDatasourcePrimaryGatewayChangeByAdmin(Authentication authentication, String datasourceId) {
        logger.debug("completeDatasourcePrimaryGatewayChangeByAdmin");
    }

    public void rejectedDatasourcePrimaryGatewayByAdmin(Authentication authentication, String datasourceId) {
        logger.debug("rejectedDatasourcePrimaryGatewayByAdmin");
    }

    public void completeDatasourceAffiliatedGateway(Authentication authentication, String datasourceId) {
        logger.debug("completeDatasourceAffiliatedGateway");
    }

    public void completeDatasourceAffiliatedGatewayByAdmin(Authentication authentication, String datasourceId) {
        logger.debug("completeDatasourceAffiliatedGatewayByAdmin");
    }

    public void rejectedDatasourceAffiliatedGatewayByAdmin(Authentication authentication, String datasourceId) {
        logger.debug("rejectedDatasourceAffiliatedGatewayByAdmin");
    }

    public void datasourceGatewayRequest(DatasourceGatewayRequest req) {
        logger.debug("New '{}' DatasourceGatewayRequest for datasource with id: {}", req.getRequestType(), req.getId());
    }
}
