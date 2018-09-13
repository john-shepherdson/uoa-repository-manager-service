package eu.dnetlib.repo.manager.service.domain;

import com.google.gwt.user.client.rpc.IsSerializable;

public class RepositorySnippet implements IsSerializable {

    private String id;
    private String officialname;
    private String englishname;
    private String websiteurl;
    private String registeredby;


    public RepositorySnippet() {}

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getOfficialname() {
        return officialname;
    }

    public void setOfficialname(String officialname) {
        this.officialname = officialname;
    }

    public String getEnglishname() {
        return englishname;
    }

    public void setEnglishname(String englishname) {
        this.englishname = englishname;
    }

    public String getWebsiteurl() {
        return websiteurl;
    }

    public void setWebsiteurl(String websiteurl) {
        this.websiteurl = websiteurl;
    }

    public String getRegisteredby() {
        return registeredby;
    }

    public void setRegisteredby(String registeredby) {
        this.registeredby = registeredby;
    }
}
