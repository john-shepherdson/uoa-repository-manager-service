package eu.dnetlib.repo.manager.shared.broker;

import com.google.gwt.user.client.rpc.IsSerializable;

public class Project implements IsSerializable {

    private String code;
    private String acronym;
    private String title;
    private String funder;
    private String fundingProgram;
    private String jurisdiction;

    public Project() {
    }

    public Project(final String code, final String acronym, final String title, final String funder, final String fundingProgram, final String jurisdiction) {
        this.code = code;
        this.acronym = acronym;
        this.title = title;
        this.funder = funder;
        this.fundingProgram = fundingProgram;
        this.jurisdiction = jurisdiction;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getAcronym() {
        return acronym;
    }

    public void setAcronym(String acronym) {
        this.acronym = acronym;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getFunder() {
        return funder;
    }

    public void setFunder(String funder) {
        this.funder = funder;
    }

    public String getFundingProgram() {
        return fundingProgram;
    }

    public void setFundingProgram(String fundingProgram) {
        this.fundingProgram = fundingProgram;
    }

    public String getJurisdiction() {
        return jurisdiction;
    }

    public void setJurisdiction(String jurisdiction) {
        this.jurisdiction = jurisdiction;
    }
}
