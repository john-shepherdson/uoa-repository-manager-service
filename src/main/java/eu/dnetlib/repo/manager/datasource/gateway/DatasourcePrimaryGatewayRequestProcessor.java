package eu.dnetlib.repo.manager.datasource.gateway;

import eu.dnetlib.repo.manager.datasource.gateway.application.command.AddDatasourceToCommunity;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.CreateRequestDecision;
import eu.dnetlib.repo.manager.datasource.gateway.application.port.CommunityClient;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import eu.dnetlib.repo.manager.domain.Repository;
import eu.dnetlib.repo.manager.service.RepositoryServiceImpl;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;

@Component
public class DatasourcePrimaryGatewayRequestProcessor implements DatasourceGatewayRequestProcessor {

    private static final Logger logger = LoggerFactory.getLogger(DatasourcePrimaryGatewayRequestProcessor.class);

    private final CommunityClient communityClient;
    private final DatasourceGatewayRequestMailer mailer;
    private final RepositoryServiceImpl repositoryService;
    private final DatasourceGatewayRequestRepository requestRepository;

    public DatasourcePrimaryGatewayRequestProcessor(CommunityClient communityClient,
                                                    DatasourceGatewayRequestMailer mailer,
                                                    RepositoryServiceImpl repositoryService,
                                                    DatasourceGatewayRequestRepository requestRepository) {
        this.communityClient = communityClient;
        this.mailer = mailer;
        this.repositoryService = repositoryService;
        this.requestRepository = requestRepository;
    }

    @Override
    public void process(DatasourceGatewayRequest request, CreateRequestDecision updateRequest) {
        logger.info("Primary Gateway change request of datasource '{}' has been approved by {}\nComment: {}", request.getDatasource(), updateRequest.getActor(), updateRequest.getComment());

        // register approval
        request.updateDecision(updateRequest.getPerformedBy(), updateRequest.getActor(), updateRequest.getDecision(), updateRequest.getComment());
        mailer.datasourcePrimaryGatewayRequestDecision(null, null);

        // check for request completion
        var approvals = List.of(
                Optional.ofNullable(request.getOwnerApproval()),
                Optional.ofNullable(request.getSourceGatewayApproval()),
                Optional.ofNullable(request.getTargetGatewayApproval())
        );
        if (request.evaluateApproval(approvals)) {
            logger.info("Primary Gateway Change has been approved by all parties. Transferring...");

            // update Datasource
            Repository ds = repositoryService.getRepositoryById(request.getDatasource().getId());
            ds.getAffiliatedProvideGateways().add(ds.getPrimaryProvideGateway());
            ds.setPrimaryProvideGateway(request.getTargetGateway().getId());
            repositoryService.updateRepository(ds, SecurityContextHolder.getContext().getAuthentication());

            // Mark all PENDING PRIMARY requests as SUPERSEDED
            var requests = requestRepository.findAllByDatasourceIdAndStatus(request.getDatasource().getId(), DatasourceGatewayRequest.Status.PENDING);
            for (DatasourceGatewayRequest req : requests) {
                if (req.getId().equals(request.getId())) // skip current request
                    continue;
                req.markSuperseded();
                requestRepository.save(req);
            }

            // update Community
            var req = AddDatasourceToCommunity.of(ds);
            communityClient.addDatasource(request.getTargetGateway().getId(), req);

            // send emails
            mailer.completeDatasourcePrimaryGatewayChange(null, null);

            request.markApproved();
        } else if (request.evaluateBlocked(approvals)) {
            request.markBlocked();
        }

    }

    @Override
    public boolean supports(DatasourceGatewayRequest.RequestType type) {
        return type == DatasourceGatewayRequest.RequestType.PRIMARY;
    }
}
