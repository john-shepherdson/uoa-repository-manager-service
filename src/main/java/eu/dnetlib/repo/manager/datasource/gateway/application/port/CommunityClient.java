package eu.dnetlib.repo.manager.datasource.gateway.application.port;

import eu.dnetlib.repo.manager.datasource.gateway.application.command.AddDatasourceToCommunity;

public interface CommunityClient {

    void addDatasource(String communityId, AddDatasourceToCommunity body);
    void deleteDatasource(String communityId, String datasourceId);
}
