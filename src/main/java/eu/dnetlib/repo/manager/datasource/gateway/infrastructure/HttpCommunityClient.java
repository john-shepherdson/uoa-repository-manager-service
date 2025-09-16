package eu.dnetlib.repo.manager.datasource.gateway.infrastructure;

import eu.dnetlib.domain.functionality.Community;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.AddDatasourceToCommunity;
import eu.dnetlib.repo.manager.datasource.gateway.application.port.CommunityClient;
import eu.dnetlib.repo.manager.service.RepositoryService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Optional;

@Component
public class HttpCommunityClient implements CommunityClient {

    private static final Logger logger = LoggerFactory.getLogger(HttpCommunityClient.class);
    private final WebClient webClient;

    public HttpCommunityClient(WebClient.Builder builder,
                               RepositoryService repositoryService,
                               @Value("${services.provide.clients.dsm}")
                               String baseAddress) {
        this.webClient = builder.baseUrl(baseAddress).build();
    }

    @Override
    public Optional<Community> getCommunity(String communityId) {
        Community response = webClient.get()
                .uri("/community/{id}", communityId)
                .retrieve()
                .bodyToMono(Community.class)
                .doOnError(throwable -> logger.warn("error retrieving community '{}'", communityId, throwable))
                .onErrorComplete()
                .block();
        return Optional.ofNullable(response);
    }

    @Override
    public void addDatasource(String communityId, AddDatasourceToCommunity body) {
        ResponseEntity<Void> response = webClient.post()
                .uri("/community/{id}/datasources", communityId)
                .bodyValue(body)
                .retrieve()
                .toBodilessEntity()
                .block();
        if (!response.getStatusCode().is2xxSuccessful()) {
            logger.error(response.getStatusCode().getReasonPhrase());
        }
    }

    @Override
    public void deleteDatasource(String communityId, String datasourceId) {
        ResponseEntity<Void> response = webClient.delete()
                .uri(uriBuilder -> uriBuilder
                        .path("/community/{id}/datasources")
                        .queryParam("dsId", datasourceId)
                        .build(communityId)
                )
                .retrieve()
                .toBodilessEntity()
                .block();
        if (!response.getStatusCode().is2xxSuccessful()) {
            logger.error(response.getStatusCode().getReasonPhrase());
        }
    }

}
