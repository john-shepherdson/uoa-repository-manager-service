package eu.dnetlib.repo.manager.datasource.gateway;

import eu.dnetlib.domain.functionality.Community;
import eu.dnetlib.repo.manager.datasource.gateway.application.DatasourceGatewayRequestCriteria;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.CreateGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.UpdateGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.application.port.CommunityClient;
import eu.dnetlib.repo.manager.datasource.gateway.domain.Approval;
import eu.dnetlib.repo.manager.datasource.gateway.domain.DatasourceGatewayRequest;
import eu.dnetlib.repo.manager.datasource.gateway.domain.IdLabel;
import eu.dnetlib.repo.manager.domain.DatasourceDetails;
import eu.dnetlib.repo.manager.exception.ResourceConflictException;
import eu.dnetlib.repo.manager.exception.ResourceNotFoundException;
import eu.dnetlib.repo.manager.service.RepositoryService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class DatasourceGatewayRequestService {

    private static final Logger logger = LoggerFactory.getLogger(DatasourceGatewayRequestService.class);

    private final DatasourceGatewayRequestRepository requestRepository;
    private final List<DatasourceGatewayRequestProcessor> strategies;
    private final RepositoryService repositoryService;
    private final CommunityClient communityClient;
    private final DatasourceGatewayRequestMailer mailer;


    public DatasourceGatewayRequestService(DatasourceGatewayRequestRepository requestRepository,
                                           List<DatasourceGatewayRequestProcessor> strategies,
                                           RepositoryService repositoryService,
                                           CommunityClient communityClient,
                                           DatasourceGatewayRequestMailer mailer) {
        this.requestRepository = requestRepository;
        this.strategies = strategies;
        this.repositoryService = repositoryService;
        this.communityClient = communityClient;
        this.mailer = mailer;
    }

    public DatasourceGatewayRequest create(CreateGatewayRequest reqCommand) {
        try {
            checkRequestEligibility(reqCommand);
            DatasourceDetails datasourceDetails = repositoryService.getRepositoryById(reqCommand.getDatasourceId());

            String primaryCommunityName = communityClient.getCommunity(datasourceDetails.getPrimaryProvideGateway())
                    .map(Community::getName)
                    .orElse(datasourceDetails.getPrimaryProvideGateway());
            String targetGatewayName = communityClient.getCommunity(reqCommand.getGatewayId())
                    .map(Community::getName)
                    .orElse(reqCommand.getGatewayId());

            DatasourceGatewayRequest request = new DatasourceGatewayRequest(
                    new IdLabel(datasourceDetails.getId(), datasourceDetails.getEnglishname()),
                    new IdLabel(datasourceDetails.getPrimaryProvideGateway(), primaryCommunityName),
                    new IdLabel(reqCommand.getGatewayId(), targetGatewayName),
                    reqCommand.getRequestType(),
                    reqCommand.getRole()
            );
            request.updateDecision(reqCommand.getRole(), reqCommand.getActor(), Approval.Decision.APPROVED, reqCommand.getComment());

            DatasourceGatewayRequest req = requestRepository.save(request);
            mailer.datasourceGatewayRequest(req);
            return req;
        } catch (ResourceNotFoundException e) {
            throw new RuntimeException(e);
        }
    }

    @Transactional
    public DatasourceGatewayRequest update(UpdateGatewayRequest updateRequest) {
        DatasourceGatewayRequest request = this.requestRepository
                .findById(updateRequest.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Request not found."));

        var strategy = strategies.stream()
                .filter(s -> s.supports(request.getRequestType()))
                .findFirst().orElseThrow();
        strategy.process(request, updateRequest);
        return request;
    }

    public Page<DatasourceGatewayRequest> getAll(DatasourceGatewayRequestCriteria criteria, Pageable pageable) {
        return requestRepository.findAll(criteria.toSpecification(), pageable);
    }

    public Page<DatasourceGatewayRequest> getGatewayRequests(String gatewayId,
                                                             DatasourceGatewayRequest.RequestType requestType,
                                                             DatasourceGatewayRequest.Status status,
                                                             String keyword,
                                                             Pageable pageable) {
        return requestRepository.finaAllGatewayRequests(gatewayId, requestType, status, keyword, pageable);
    }

    public Page<DatasourceGatewayRequest> getGatewayActions(String gatewayId,
                                                            DatasourceGatewayRequest.RequestType requestType,
                                                            DatasourceGatewayRequest.Status status,
                                                            String keyword,
                                                            Pageable pageable) {
        return requestRepository.finaAllGatewayActions(gatewayId, requestType, status, keyword, pageable);
    }

    private void checkRequestEligibility(CreateGatewayRequest reqCommand) {
        if (reqCommand.getRequestType() == DatasourceGatewayRequest.RequestType.PRIMARY) {
            boolean exists = requestRepository.existsByDatasourceIdAndRequestTypeAndStatus(
                    reqCommand.getDatasourceId(),
                    DatasourceGatewayRequest.RequestType.PRIMARY,
                    DatasourceGatewayRequest.Status.PENDING
            );
            if (exists) {
                throw new ResourceConflictException("Another Primary Gateway Request for this datasource already exists...");
            }
        }
    }
}
