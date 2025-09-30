package eu.dnetlib.repo.manager.datasource.gateway.application.command;

import eu.dnetlib.repo.manager.domain.DatasourceDetails;

public class AddDatasourceToCommunity {
    String openaireId;
    String name;
    String officialname;
    boolean enabled;

    public AddDatasourceToCommunity() {}

    public AddDatasourceToCommunity(String openaireId, String name, String officialname, boolean enabled) {
        this.openaireId = openaireId;
        this.name = name;
        this.officialname = officialname;
        this.enabled = enabled;
    }

    public static AddDatasourceToCommunity of(DatasourceDetails ds) {
        return new AddDatasourceToCommunity(ds.getOpenaireId(), ds.getEnglishname(), ds.getOfficialname(), true);
    }

    public String getOpenaireId() {
        return openaireId;
    }

    public void setOpenaireId(String openaireId) {
        this.openaireId = openaireId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getOfficialname() {
        return officialname;
    }

    public void setOfficialname(String officialname) {
        this.officialname = officialname;
    }

    public boolean isEnabled() {
        return enabled;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }
}
