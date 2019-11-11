package eu.dnetlib.repo.manager.shared.broker;

import com.google.gwt.user.client.rpc.IsSerializable;

/**
 * Created by claudio on 11/07/16.
 */
public class OpenAireEventPayload implements IsSerializable {

    private Publication publication;

    private Publication highlight;

    private Provenance provenance;

    private float trust;

    public OpenAireEventPayload() {
    }

    public Publication getPublication() {
        return publication;
    }

    public void setPublication(Publication publication) {
        this.publication = publication;
    }

    public Publication getHighlight() {
        return highlight;
    }

    public void setHighlight(Publication highlight) {
        this.highlight = highlight;
    }

    public Provenance getProvenance() {
        return provenance;
    }

    public void setProvenance(Provenance provenance) {
        this.provenance = provenance;
    }

    public float getTrust() {
        return trust;
    }

    public void setTrust(float trust) {
        this.trust = trust;
    }
}
