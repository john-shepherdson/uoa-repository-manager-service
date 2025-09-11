package eu.dnetlib.repo.manager.datasource.gateway.application.command;

import eu.dnetlib.repo.manager.domain.DatasourceDetails;

public record AddDatasourceToCommunity(
        String openaireId,
        String name,
        String officialname,
        boolean enabled
) {

    public static AddDatasourceToCommunity of(DatasourceDetails ds) {
        return new AddDatasourceToCommunity(ds.getOpenaireId(), ds.getEnglishname(), ds.getOfficialname(), true);
    }

}
