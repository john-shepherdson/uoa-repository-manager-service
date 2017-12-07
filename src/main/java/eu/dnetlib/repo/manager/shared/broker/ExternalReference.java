package eu.dnetlib.repo.manager.shared.broker;

import com.google.gwt.user.client.rpc.IsSerializable;

/**
 * Created by claudio on 22/07/16.
 */
public class ExternalReference implements IsSerializable {

    private String url;

    private String sitename;

    private String type;

    private String refidentifier;

    public ExternalReference() {
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public String getSitename() {
        return sitename;
    }

    public void setSitename(String sitename) {
        this.sitename = sitename;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getRefidentifier() {
        return refidentifier;
    }

    public void setRefidentifier(String refidentifier) {
        this.refidentifier = refidentifier;
    }
}
