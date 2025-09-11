package eu.dnetlib.repo.manager.datasource.gateway;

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

    public void requestDatasourcePrimaryGatewayChange(Authentication authentication, String datasourceId) {
        logger.debug("requestDatasourcePrimaryGatewayChange");
    }

    public void requestDatasourceAffiliatedGateway(Authentication authentication, String datasourceId) {
        logger.debug("requestDatasourceAffiliatedGateway");
    }

    public void approveDatasourcePrimaryGatewayChange(Authentication authentication, String datasourceId) {
        logger.debug("approveDatasourcePrimaryGatewayChange");
    }

    public void approveDatasourceAffiliatedGateway(Authentication authentication, String datasourceId) {
        logger.debug("approveDatasourceAffiliatedGateway");
    }

    public void completeDatasourcePrimaryGatewayChange(Authentication authentication, String datasourceId) {
        logger.debug("completeDatasourcePrimaryGatewayChange");
    }

    public void completeDatasourceAffiliatedGateway(Authentication authentication, String datasourceId) {
        logger.debug("completeDatasourceAffiliatedGateway");
    }
}
