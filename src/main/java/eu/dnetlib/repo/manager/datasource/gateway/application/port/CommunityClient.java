package eu.dnetlib.repo.manager.datasource.gateway.application.port;

import eu.dnetlib.domain.functionality.Community;
import eu.dnetlib.repo.manager.datasource.gateway.application.command.AddDatasourceToCommunity;

import java.util.Optional;

public interface CommunityClient {

    Optional<Community> getCommunity(String communityId);
    void addDatasource(String communityId, AddDatasourceToCommunity body);
    void deleteDatasource(String communityId, String datasourceId);
}
