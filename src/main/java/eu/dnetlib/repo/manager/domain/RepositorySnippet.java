package eu.dnetlib.repo.manager.domain;


import eu.dnetlib.domain.data.PiwikInfo;
import eu.dnetlib.openaire.exporter.model.dsm.DatasourceSnippetExtended;

public class RepositorySnippet extends DatasourceSnippetExtended {

    private PiwikInfo piwikInfo;

    public RepositorySnippet() {
    }

    public PiwikInfo getPiwikInfo() {
        return piwikInfo;
    }

    public void setPiwikInfo(PiwikInfo piwikInfo) {
        this.piwikInfo = piwikInfo;
    }
}
