package eu.dnetlib.repo.manager.shared.broker;

import com.google.gwt.user.client.rpc.IsSerializable;

/**
 * Created by claudio on 22/07/16.
 */
public class Instance implements IsSerializable {

    private String url;

    private String license;

    private String hostedby;

    private String instancetype;

    public Instance() {
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public String getLicense() {
        return license;
    }

    public void setLicense(String license) {
        this.license = license;
    }

    public String getHostedby() {
        return hostedby;
    }

    public void setHostedby(String hostedby) {
        this.hostedby = hostedby;
    }

    public String getInstancetype() {
        return instancetype;
    }

    public void setInstancetype(String instancetype) {
        this.instancetype = instancetype;
    }
}
