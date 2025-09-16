package eu.dnetlib.repo.manager.datasource.gateway.domain;

import javax.persistence.Column;
import javax.persistence.Embeddable;

@Embeddable
public class IdLabel {

    @Column(name = "id", length = 255, updatable = false, nullable = false)
    private String id;
    @Column(name = "label", length = 255)
    private String label;

    public IdLabel() {
    }

    public IdLabel(String id, String label) {
        this.id = id;
        this.label = label;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    @Override
    public String toString() {
        return """
                {"id": "%s", "label": "%s"}
                """.formatted(id, label);
    }
}
