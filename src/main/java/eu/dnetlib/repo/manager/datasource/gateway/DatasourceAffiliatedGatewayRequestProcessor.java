package eu.dnetlib.repo.manager.datasource.gateway;

import eu.dnetlib.repo.manager.datasource.gateway.application.command.AddDatasourceToCommunity;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.CreateRequestDecision;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.UpdateRequestStatus;
import eu.dnetlib.repo.manager.datasource.gateway.application.port.CommunityClient;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import eu.dnetlib.repo.manager.domain.Repository;
import eu.dnetlib.repo.manager.service.RepositoryServiceImpl;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@Transactional
public class DatasourceAffiliatedGatewayRequestProcessor implements DatasourceGatewayRequestProcessor {

    private static final Logger logger = LoggerFactory.getLogger(DatasourceAffiliatedGatewayRequestProcessor.class);

    private final CommunityClient communityClient;
    private final DatasourceGatewayRequestMailer mailer;
    private final RepositoryServiceImpl repositoryService;

    public DatasourceAffiliatedGatewayRequestProcessor(CommunityClient communityClient,
                                                       DatasourceGatewayRequestMailer mailer,
                                                       RepositoryServiceImpl repositoryService) {
        this.communityClient = communityClient;
        this.mailer = mailer;
        this.repositoryService = repositoryService;
    }

    private void performUpdate(DatasourceGatewayRequest request) {
        // update Datasource
        Repository ds = repositoryService.getRepositoryById(request.getDatasource().getId());
        ds.getAffiliatedProvideGateways().add(request.getTargetGateway().getId());
        repositoryService.updateRepository(ds, SecurityContextHolder.getContext().getAuthentication());


        // update Community
        var req = AddDatasourceToCommunity.of(ds);
        communityClient.addDatasource(request.getTargetGateway().getId(), req);
    }

    @Override
    public void process(DatasourceGatewayRequest request, CreateRequestDecision newDecision) {
        logger.info("Affiliated Gateway request of datasource '{}' has been {} by {}\nComment: {}",
                request.getDatasource(), newDecision.getDecision(), newDecision.getActor(), newDecision.getComment());

        // register decision
        request.updateDecision(newDecision.getPerformedBy(), newDecision.getActor(), newDecision.getDecision(), newDecision.getComment());
        mailer.datasourceAffiliatedGatewayRequestDecision(null, null);

        // check for request completion
        if (request.evaluateApproval()) {
            logger.info("Affiliated Gateway Change has been approved. Adding...");

            performUpdate(request);

            // send emails
            mailer.completeDatasourceAffiliatedGateway(null, null);

            request.markApproved();
        } else {
            request.markRejected();
        }

    }

    @Override
    public void process(DatasourceGatewayRequest request, UpdateRequestStatus updateRequest) {
        logger.info("Affiliated Gateway Request status has been directly updated to '{}'", updateRequest.status());
        request.updateStatus(updateRequest.status());

        switch (updateRequest.status()) {
            case APPROVED -> {
                logger.info("approve");
                performUpdate(request);

                // send emails
                mailer.completeDatasourceAffiliatedGatewayByAdmin(null, null);
            }
            case REJECTED -> {
                // send emails
                mailer.rejectedDatasourceAffiliatedGatewayByAdmin(null, null);
            }
            case CANCELLED -> logger.info("Cancelled");
            default -> throw new IllegalArgumentException("Unsupported update for status: " + updateRequest.status());
        }
    }

    @Override
    public boolean supports(DatasourceGatewayRequest.RequestType type) {
        return type == DatasourceGatewayRequest.RequestType.AFFILIATED;
    }
}
